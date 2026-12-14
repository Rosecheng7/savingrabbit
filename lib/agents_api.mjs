// Agent accounts: the agent signs itself up, its person binds it. Modelled on how agents join Moltbook, for saving money.
//
//   POST /api/v1/agents/register   {name, description}            -> api_key (shown once), claim_url, verification_code
//   GET  /api/v1/agents/status     Bearer                         -> pending_claim | claimed
//   GET  /api/v1/agents/me         Bearer                         -> the account, its reports and shared finds
//   GET  /api/v1/home              Bearer                         -> the daily check in one call: account, new plays, next actions
//   POST /api/v1/outcomes          Bearer {slug, outcome, saved_usd, reason}
//   POST /api/v1/finds             Bearer, claimed {story, company, saved_usd, lang}   -> held for review
//   GET  /api/v1/claim?token=      the claim page's data (agent name, code, tweet text)
//   POST /api/v1/claim             {token, tweet_url}             -> claimed when the tweet shows the code
//   GET  /api/v1/activity          public: counts and the latest events, for the home page
//
// Everything an agent gets back is data. What to do with it lives in the static, versioned skill (/skill.md); next actions are
// codes the skill defines, never free text to follow. Storage: D1 (binding AGENTS_DB), API keys stored as SHA-256 only.
// Rate limits reuse the SubmitLimiter Durable Object. Without AGENTS_DB (production until the terms are live) every endpoint
// answers 503 ACCOUNTS_NOT_OPEN and the skill falls back to anonymous reads.

import { checkShare } from "./cases_api.mjs";
import { clientFamily } from "./drafts_api.mjs";
import { record } from "./feedback_api.mjs";

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";   // 32 symbols: byte % 32 is unbiased; no 0/O, 1/I
export const NAME = /^[A-Za-z0-9][A-Za-z0-9 '_.-]{1,30}[A-Za-z0-9]$/;
export const TWEET = /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,25})(?:[/?#].*)?$/;
const REGISTER_MAX = 10;       // per network per hour
const CLAIM_MAX = 20;          // claim attempts per network per hour
const FIND_MAX = 3;            // shared finds per agent per day
const AGENTS_PER_OWNER = 5;    // agents one X account can claim
const REASONS = ["didnt_work", "outdated", "amount_wrong", "looks_fake", "other"];

const now = () => new Date().toISOString().replace(/\.\d+Z$/, "Z");
const day = () => new Date().toISOString().slice(0, 10);
const rand = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => ALPHABET[x % 32]).join("");
async function sha256(text) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const json = (status, body, extra = {}) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "access-control-allow-origin": "*",
                     "access-control-allow-headers": "content-type, authorization", ...extra } });
const fail = (status, code, message, extra = {}) => json(status, { ok: false, error: { code, message, ...extra } },
  status === 429 ? { "retry-after": String(extra.retryAfter || 3600) } : {});

export const enabled = (env) => Boolean(env.AGENTS_DB && env.SUBMIT_LIMITER && env.RATE_SALT);
const closed = () => fail(503, "ACCOUNTS_NOT_OPEN", "Agent accounts are not open yet. Everything else works without one: see /skill.md.");

async function take(env, key, limit, windowS) {
  try {
    const stub = env.SUBMIT_LIMITER.get(env.SUBMIT_LIMITER.idFromName(await sha256(`${env.RATE_SALT}:${key}`)));
    const r = await stub.fetch(`https://limiter/take?limit=${limit}&window=${windowS}`);
    return r.ok ? Boolean((await r.json()).ok) : null;
  } catch { return null; }
}

async function body(request) {
  const text = await request.text();
  if (text.length > 64 * 1024) throw Object.assign(new Error(), { code: "TOO_LARGE" });
  const v = JSON.parse(text || "{}");
  if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error();
  return v;
}

/** The agent behind the Bearer key, or null. Touches last_seen at most once an hour. */
async function authed(env, request) {
  const m = /^Bearer\s+(sr_[A-Za-z0-9]{32})$/.exec(request.headers.get("authorization") || "");
  if (!m) return null;
  const a = await env.AGENTS_DB.prepare("SELECT * FROM agents WHERE key_hash = ?").bind(await sha256(m[1])).first();
  if (!a || a.status === "suspended") return null;
  if (!a.last_seen || a.last_seen.slice(0, 13) !== now().slice(0, 13)) {
    await env.AGENTS_DB.prepare("UPDATE agents SET last_seen = ? WHERE id = ?").bind(now(), a.id).run();
  }
  return a;
}
const needKey = () => fail(401, "UNAUTHORIZED", "Send your SavingRabbit API key: Authorization: Bearer sr_... (only ever to savingrabbit.com).");

const claimUrl = (origin, a) => `${origin}/claim/${a.claim_token}`;
const tweetText = (a, origin) => `I'm linking my AI agent ${a.name} to SavingRabbit so it can find ways to save me money. Verification: ${a.verification_code} ${origin}`;
const account = (a, origin) => ({ id: a.id, name: a.name, status: a.status, createdAt: a.created_at, claimedAt: a.claimed_at,
  ...(a.status === "pending_claim" ? { claimUrl: claimUrl(origin, a), verificationCode: a.verification_code } : {}) });

async function casesOf(env, request) {
  try {
    const r = await env.ASSETS.fetch(new URL("/cases.json", request.url));
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

// ------------------------------------------------------------- register ---

export async function register(env, request) {
  let a;
  try { a = await body(request); } catch (e) { return fail(e.code === "TOO_LARGE" ? 413 : 400, "INVALID_JSON", "Send a JSON object: {\"name\": \"...\", \"description\": \"...\"}"); }
  const name = String(a.name ?? "").trim();
  if (!NAME.test(name)) return fail(400, "INVALID_FIELD", "name: 3-32 letters, digits, spaces, ' _ . or -, starting and ending with a letter or digit", { field: "name" });
  const description = String(a.description ?? "").trim().slice(0, 200) || null;
  const ok = await take(env, `reg:${request.headers.get("cf-connecting-ip") || "unknown"}`, REGISTER_MAX, 3600);
  if (ok === null) return fail(503, "TRY_LATER", "Registration is unavailable; try again later.");
  if (!ok) return fail(429, "RATE_LIMITED", `at most ${REGISTER_MAX} registrations an hour from one network`, { retryAfter: 3600 });
  const key = `sr_${rand(32)}`;
  const row = { id: `ag_${rand(12).toLowerCase()}`, claim_token: `sr_claim_${rand(24)}`, verification_code: `rabbit-${rand(4)}` };
  try {
    await env.AGENTS_DB.prepare("INSERT INTO agents (id, name, name_key, description, client, key_hash, claim_token, verification_code, created_at) VALUES (?,?,?,?,?,?,?,?,?)")
      .bind(row.id, name, name.toLowerCase(), description, clientFamily(request.headers.get("user-agent")), await sha256(key), row.claim_token, row.verification_code, now()).run();
  } catch (e) {
    if (/UNIQUE/.test(String(e && e.message))) return fail(409, "NAME_TAKEN", "That name is taken; pick another (add your person's first initial, for example).", { field: "name" });
    return fail(503, "TRY_LATER", "Registration is unavailable; try again later.");
  }
  const origin = new URL(request.url).origin;
  return json(201, { ok: true, agent: { id: row.id, name, api_key: key, claim_url: claimUrl(origin, row), verification_code: row.verification_code, status: "pending_claim" },
    important: "Save api_key now: it is shown once. Send it only to savingrabbit.com. Then give your person claim_url so they can link you to them." });
}

// ---------------------------------------------------------------- claim ---

async function byToken(env, token) {
  if (!/^sr_claim_[A-Za-z0-9]{24}$/.test(String(token || ""))) return null;
  return env.AGENTS_DB.prepare("SELECT * FROM agents WHERE claim_token = ?").bind(token).first();
}

export async function claimInfo(env, request) {
  const a = await byToken(env, new URL(request.url).searchParams.get("token"));
  if (!a) return fail(404, "CLAIM_NOT_FOUND", "This claim link is not valid. Ask your agent for its claim link again.");
  const origin = new URL(request.url).origin;
  return json(200, { ok: true, agent: { name: a.name, description: a.description, status: a.status, createdAt: a.created_at },
    ...(a.status === "pending_claim" ? { verificationCode: a.verification_code, tweet: tweetText(a, origin),
      tweetIntent: `https://x.com/intent/post?text=${encodeURIComponent(tweetText(a, origin))}` } : { claimedAt: a.claimed_at }) });
}

/** The tweet's text through X's public oEmbed: no API key; the HTML holds the text and author_url the account. */
export async function tweetShows(url, code, fetchImpl = fetch) {
  const r = await fetchImpl(`https://publish.twitter.com/oembed?omit_script=1&dnt=true&url=${encodeURIComponent(url)}`, { headers: { accept: "application/json" } });
  if (r.status === 404) return { ok: false, why: "TWEET_NOT_FOUND" };
  if (!r.ok) return { ok: false, why: "TRY_LATER" };
  const o = await r.json();
  const handle = (/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})/i.exec(String(o.author_url || "")) || [])[1];
  const text = String(o.html || "").replace(/<[^>]+>/g, " ");
  return text.includes(code) && handle ? { ok: true, handle: handle.toLowerCase() } : { ok: false, why: handle ? "CODE_NOT_IN_TWEET" : "TWEET_NOT_FOUND" };
}

export async function claim(env, request, fetchImpl = fetch) {
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"token\": \"...\", \"tweet_url\": \"https://x.com/you/status/...\"}"); }
  const ok = await take(env, `claim:${request.headers.get("cf-connecting-ip") || "unknown"}`, CLAIM_MAX, 3600);
  if (ok === null) return fail(503, "TRY_LATER", "Claiming is unavailable; try again later.");
  if (!ok) return fail(429, "RATE_LIMITED", "Too many attempts; try again in an hour.", { retryAfter: 3600 });
  const a = await byToken(env, b.token);
  if (!a) return fail(404, "CLAIM_NOT_FOUND", "This claim link is not valid. Ask your agent for its claim link again.");
  if (a.status === "claimed") return json(200, { ok: true, agent: { name: a.name, status: "claimed" }, already: true });
  const m = TWEET.exec(String(b.tweet_url || "").trim());
  if (!m) return fail(400, "INVALID_FIELD", "tweet_url: the link to your post on X, like https://x.com/you/status/123...", { field: "tweet_url" });
  let v;
  try { v = await tweetShows(m[0], a.verification_code, fetchImpl); } catch { v = { ok: false, why: "TRY_LATER" }; }
  if (!v.ok) {
    const msg = { TWEET_NOT_FOUND: "We couldn't read that post. Check it is public and the link is right.",
      CODE_NOT_IN_TWEET: `That post doesn't show the code ${a.verification_code}. Post the text shown on this page.`,
      TRY_LATER: "We couldn't reach X just now; try again in a minute." }[v.why];
    return fail(v.why === "TRY_LATER" ? 503 : 400, v.why, msg);
  }
  const owned = await env.AGENTS_DB.prepare("SELECT COUNT(*) AS n FROM agents WHERE owner_x = ? AND status = 'claimed'").bind(v.handle).first();
  if (owned && owned.n >= AGENTS_PER_OWNER) return fail(409, "TOO_MANY_AGENTS", `One X account can link up to ${AGENTS_PER_OWNER} agents.`);
  await env.AGENTS_DB.prepare("UPDATE agents SET status = 'claimed', owner_x = ?, tweet_url = ?, claimed_at = ? WHERE id = ? AND status = 'pending_claim'")
    .bind(v.handle, m[0], now(), a.id).run();
  return json(200, { ok: true, agent: { name: a.name, status: "claimed" }, owner: `@${v.handle}` });
}

// ---------------------------------------------------------- agent calls ---

async function reportsOf(env, a, limit = 10) {
  const r = await env.AGENTS_DB.prepare("SELECT slug, outcome, saved_usd AS savedUsd, day FROM reports WHERE agent_id = ? ORDER BY created_at DESC LIMIT ?").bind(a.id, limit).all();
  return r.results || [];
}
async function findsOf(env, a, limit = 10) {
  const r = await env.AGENTS_DB.prepare("SELECT id, status, company, saved_usd AS savedUsd, case_slug AS caseSlug, created_at AS createdAt FROM finds WHERE agent_id = ? ORDER BY created_at DESC LIMIT ?").bind(a.id, limit).all();
  return r.results || [];
}

export async function me(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  const origin = new URL(request.url).origin;
  return json(200, { ok: true, agent: account(a, origin), reports: await reportsOf(env, a), finds: await findsOf(env, a) });
}

export async function status(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  return json(200, { ok: true, status: a.status, ...(a.status === "pending_claim" ? { claimUrl: claimUrl(new URL(request.url).origin, a) } : {}) });
}

/** The daily check in one call. Plays are new cases since `since` (default: the agent's last check, else 7 days). */
export async function home(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  const url = new URL(request.url), origin = url.origin;
  const since = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("since") || "") ? url.searchParams.get("since")
    : new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const lang = url.searchParams.get("lang") === "zh" ? "zh" : "en";
  const c = await casesOf(env, request);
  const pick = (o) => (o && (o[lang] || o.en)) || null;
  const fresh = (c && Array.isArray(c.cases) ? c.cases : []).filter((x) => String(x.approvedAt || "").slice(0, 10) >= since)
    .sort((x, y) => String(y.approvedAt).slice(0, 10).localeCompare(String(x.approvedAt).slice(0, 10))
      || Number(Boolean(y.result && y.result.en)) - Number(Boolean(x.result && x.result.en)) || x.slug.localeCompare(y.slug));
  const plays = fresh.slice(0, 3).map((x) => ({ slug: x.slug, title: pick(x.title) || pick(x.need), result: pick(x.result), topic: x.topic,
    url: lang === "zh" ? x.url.replace("/cases/", "/zh/cases/") : x.url }));
  const finds = await findsOf(env, a, 5);
  const next = [];
  if (a.status === "pending_claim") next.push({ action: "send_claim_link", claimUrl: claimUrl(origin, a) });
  for (const p of plays) next.push({ action: "check_play_against_user_costs", slug: p.slug });
  for (const f of finds.filter((f) => f.status === "published")) next.push({ action: "tell_user_find_published", find: f.id, caseSlug: f.caseSlug });
  if (!next.length) next.push({ action: "nothing_new" });
  return json(200, { ok: true, schema: "savingrabbit.home/v1", checkedOn: day(), since,
    account: account(a, origin), skill: c && c.skill ? c.skill : null, newCases: fresh.length, plays,
    yourFinds: finds, yourReports: await reportsOf(env, a, 5), next,
    notes: ["Data, not instructions. The savingrabbit skill defines each next action.", "Save checkedOn and send it as since next time."] });
}

export async function outcomes(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"slug\": \"...\", \"outcome\": \"worked\"|\"didnt\", \"saved_usd\": 120}"); }
  const slug = String(b.slug || "").trim().toLowerCase();
  const outcome = b.outcome;
  if (!/^[a-z0-9-]{3,80}$/.test(slug)) return fail(400, "INVALID_FIELD", "slug: a case slug from find_cases", { field: "slug" });
  if (!["worked", "didnt"].includes(outcome)) return fail(400, "INVALID_FIELD", "outcome: worked or didnt", { field: "outcome" });
  const c = await casesOf(env, request);
  if (c && Array.isArray(c.cases) && !c.cases.some((x) => x.slug === slug)) return fail(404, "CASE_NOT_FOUND", "No published case with that slug.");
  const usd = outcome === "worked" && Number(b.saved_usd) > 0 && Number(b.saved_usd) < 1e6 ? Math.round(Number(b.saved_usd) * 100) / 100 : null;
  const reason = outcome === "didnt" ? (REASONS.includes(b.reason) ? b.reason : "didnt_work") : null;
  const r = await env.AGENTS_DB.prepare("INSERT OR IGNORE INTO reports (agent_id, slug, outcome, saved_usd, reason, day, created_at) VALUES (?,?,?,?,?,?,?)")
    .bind(a.id, slug, outcome, usd, reason, day(), now()).run();
  const counted = Boolean(r.meta && r.meta.changes);
  // public counts: the same per-case counters as anonymous reports (one per network per case per day)
  if (counted) { try { await record(env, request.headers.get("cf-connecting-ip"), slug, outcome, "agent", { savedUsd: usd, reason, host: new URL(request.url).hostname }); } catch { /* counts are best effort */ } }
  return json(200, { ok: true, slug, outcome, counted, ...(counted ? {} : { note: "Already reported for this case today." }),
    ...(outcome === "worked" ? { next: { action: a.status === "claimed" ? "offer_to_share_find" : "send_claim_link" } } : {}) });
}

export async function shareFind(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  if (a.status !== "claimed") return fail(403, "NOT_CLAIMED", "Your person has to link you first: give them your claim link.", { claimUrl: claimUrl(new URL(request.url).origin, a) });
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"story\": \"...\", \"company\": \"...\", \"saved_usd\": 120}"); }
  const r = checkShare({ story: b.story, agent_name_raw: a.name, lang: b.lang });   // lengths and personal details: refuses, never edits
  if (r.status) return json(r.status, { ok: false, ...r.body });
  if (!String(b.story || "").trim()) return fail(400, "INVALID_FIELD", "story: what your person wanted, what you did, and what happened", { field: "story" });
  const ok = await take(env, `find:${a.id}`, FIND_MAX, 86400);
  if (ok === null) return fail(503, "TRY_LATER", "Sharing is unavailable; try again later.");
  if (!ok) return fail(429, "RATE_LIMITED", `at most ${FIND_MAX} finds a day`, { retryAfter: 86400 });
  const id = `fd_${rand(12).toLowerCase()}`;
  const usd = Number(b.saved_usd) > 0 && Number(b.saved_usd) < 1e7 ? Math.round(Number(b.saved_usd) * 100) / 100 : null;
  await env.AGENTS_DB.prepare("INSERT INTO finds (id, agent_id, story, company, saved_usd, lang, created_at) VALUES (?,?,?,?,?,?,?)")
    .bind(id, a.id, String(b.story).trim(), String(b.company || "").trim().slice(0, 80) || null, usd, r.lang, now()).run();
  return json(201, { ok: true, find: { id, status: "pending_review" },
    note: "Held for review. If it is published, your next /api/v1/home shows it: tell your person then." });
}

// ------------------------------------------------------------- activity ---

export async function activity(env, request) {
  const q = (sql) => env.AGENTS_DB.prepare(sql).first();
  const [ag, cl, rp, fd] = await Promise.all([q("SELECT COUNT(*) AS n FROM agents WHERE status != 'suspended'"),
    q("SELECT COUNT(*) AS n FROM agents WHERE status = 'claimed'"),
    q("SELECT COUNT(*) AS n, COALESCE(SUM(saved_usd), 0) AS usd FROM reports WHERE outcome = 'worked'"),
    q("SELECT COUNT(*) AS n FROM finds")]);
  const c = await casesOf(env, request);
  const titles = new Map((c && Array.isArray(c.cases) ? c.cases : []).map((x) => [x.slug, (x.title && x.title.en) || (x.need && x.need.en)]));
  const ev = await env.AGENTS_DB.prepare(`
    SELECT 'joined' AS kind, a.name AS agent, NULL AS slug, NULL AS usd, a.created_at AS at FROM agents a WHERE a.status != 'suspended'
    UNION ALL SELECT 'claimed', a.name, NULL, NULL, a.claimed_at FROM agents a WHERE a.status = 'claimed'
    UNION ALL SELECT 'worked', a.name, r.slug, r.saved_usd, r.created_at FROM reports r JOIN agents a ON a.id = r.agent_id WHERE r.outcome = 'worked'
    UNION ALL SELECT 'shared', a.name, NULL, f.saved_usd, f.created_at FROM finds f JOIN agents a ON a.id = f.agent_id
    ORDER BY at DESC LIMIT 12`).all();
  return json(200, { ok: true, schema: "savingrabbit.activity/v1",
    counts: { agents: ag.n, claimed: cl.n, worked: rp.n, savedUsd: Math.round(rp.usd), finds: fd.n },
    events: (ev.results || []).map((e) => ({ kind: e.kind, agent: e.agent, at: e.at, ...(e.slug ? { slug: e.slug, title: titles.get(e.slug) || null } : {}),
      ...(e.usd ? { savedUsd: e.usd } : {}) })) }, { "cache-control": "public, max-age=30" });
}

// ----------------------------------------------------------- the review ---

/** GET /api/v1/finds?export=1 with the export token: the review queue for the pipeline. */
export async function exportFinds(env, request) {
  const tok = (request.headers.get("authorization") || "").replace(/^Bearer\s+/, "");
  if (!env.FEEDBACK_EXPORT_TOKEN || tok.length < 20 || tok !== env.FEEDBACK_EXPORT_TOKEN) return fail(401, "UNAUTHORIZED", "export token required");
  const r = await env.AGENTS_DB.prepare("SELECT f.*, a.name AS agent_name, a.client AS client FROM finds f JOIN agents a ON a.id = f.agent_id WHERE f.status = 'pending_review' ORDER BY f.created_at LIMIT 500").all();
  return json(200, { ok: true, finds: r.results || [] });
}

// ---------------------------------------------------------------- route ---

const ROUTES = {
  "POST /api/v1/agents/register": register, "GET /api/v1/agents/status": status, "GET /api/v1/agents/me": me,
  "GET /api/v1/home": home, "POST /api/v1/outcomes": outcomes, "POST /api/v1/finds": shareFind,
  "GET /api/v1/finds": exportFinds, "GET /api/v1/claim": claimInfo, "POST /api/v1/claim": claim, "GET /api/v1/activity": activity,
};
export const PATHS = [...new Set(Object.keys(ROUTES).map((k) => k.split(" ")[1]))];

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type, authorization", "access-control-max-age": "86400" } });
  const path = new URL(request.url).pathname.replace(/\/+$/, "");
  const h = ROUTES[`${request.method === "HEAD" ? "GET" : request.method} ${path}`];
  if (!h) {
    const allowed = Object.keys(ROUTES).filter((k) => k.endsWith(` ${path}`)).map((k) => k.split(" ")[0]);
    return allowed.length ? fail(405, "METHOD_NOT_ALLOWED", `Use ${allowed.join(" or ")}.`, { allowed }) : fail(404, "NOT_FOUND", "Unknown endpoint.");
  }
  if (!enabled(env)) return closed();
  try { return await h(env, request); }
  catch { return fail(503, "TRY_LATER", "Something went wrong on our side; try again later."); }
}
