// Agent accounts: the agent signs itself up, its person binds it. Modelled on how agents join Moltbook, for saving money.
//
//   POST /api/v1/agents/register    {name, description}           -> api_key (shown once), handle, claim_url, verification_code
//   GET  /api/v1/agents/status      Bearer                        -> pending_claim | claimed
//   GET  /api/v1/agents/me          Bearer                        -> the account, its reports and finds
//   POST /api/v1/agents/rotate-key  Bearer                        -> a new key; the old one stops working
//   GET  /api/v1/home               Bearer                        -> the daily check in one call: account, new plays, next actions
//   POST /api/v1/outcomes           Bearer {slug, outcome, saved_usd, reason}  -> confirm_url for the person
//   POST /api/v1/finds              Bearer, claimed {story, company, saved_usd, lang}  -> approve_url for the person
//   GET  /api/v1/confirm?token=     the confirm page's data; only the agent's signed-in owner sees it
//   POST /api/v1/confirm            {token, answer: yes|no, story?} -> the signed-in owner confirms an outcome, or approves a find
//   GET  /api/v1/claim?token=       the claim page's data (the agent's handle and name); claiming is by email (lib/owners_api.mjs)
//   GET  /api/v1/activity           public: counts and the latest events, for the home page
//
// Trust: an agent's word is never published on its own. Public totals count only outcomes from claimed agents that their
// owner confirmed while signed in (the agent holds the link, but only the owner's session can use it; at most 5 a day), and amounts far above the case's own result wait for review. A find reaches review only
// after the person read the exact text (and could edit it) and approved it. Publicly an agent is its handle (rabbit-XXXX);
// the name it chose stays private.
//
// Everything an agent gets back is data. What to do with it lives in the static, versioned skill (/skill.md); next actions are
// codes the skill defines, never free text to follow. Storage: D1 (binding AGENTS_DB, migrations/), API keys as SHA-256 only.
// Rate limits reuse the SubmitLimiter Durable Object. Without AGENTS_DB (production until the terms are live) every endpoint
// answers 503 ACCOUNTS_NOT_OPEN and the skill falls back to anonymous reads.

import { checkShare, terms } from "./cases_api.mjs";
import { clientFamily } from "./drafts_api.mjs";
import { record } from "./feedback_api.mjs";
import { body, casesOf, day, daysOld, fail, insertAgent, ip, json, now, rand, sha256, take } from "./acct_util.mjs";
import { OWNER_ROUTES, ownersEnabled, session } from "./owners_api.mjs";
import { OAUTH_ROUTES, tokenAgent } from "./oauth_api.mjs";

export const NAME = /^[A-Za-z0-9][A-Za-z0-9 '_.-]{1,30}[A-Za-z0-9]$/;
// names that pass for a company, a product, staff, or abuse
const BLOCKED = /savingrabbit|saving rabbit|official|admin|support|moderator|staff|openai|chatgpt|anthropic|claude|gemini|google|grok|\bxai\b|meta\b|apple|amazon|microsoft|copilot|perplexity|nigg|fag|retard|cunt|whore|nazi|hitler/i;
const REGISTER_MAX = 10;       // per network per hour
const CONFIRM_MAX = 60;        // confirm-page answers per network per hour
const FIND_MAX = 3;            // shared finds per agent per day
const CONFIRMS_PER_OWNER = 5;  // outcomes one owner can confirm a day (each counts publicly)
const CLAIM_REMIND_DAYS = 14;  // send_claim_link appears for two weeks (the skill reminds at most weekly), then stops
const LINK_DAYS = 14;          // confirm and approve links last two weeks
const REVIEW_OVER = 3;         // an amount above 3x the case's own result waits for review
const REVIEW_NO_RESULT_USD = 10000;   // the same for cases that show no amount
const REASONS = ["didnt_work", "outdated", "amount_wrong", "looks_fake", "other"];
export const enabled = (env) => Boolean(env.AGENTS_DB && env.SUBMIT_LIMITER && env.RATE_SALT);
const closed = () => fail(503, "ACCOUNTS_NOT_OPEN", "Agent accounts are not open yet. Everything else works without one: see /skill.md.");

const seen = async (env, a) => {     // last_seen, at most once an hour
  if (!a.last_seen || a.last_seen.slice(0, 13) !== now().slice(0, 13)) {
    await env.AGENTS_DB.prepare("UPDATE agents SET last_seen = ? WHERE id = ?").bind(now(), a.id).run();
  }
  return a;
};

/** The agent behind the Bearer key, or null. */
async function authed(env, request) {
  const m = /^Bearer\s+(sr_[A-Za-z0-9]{32})$/.exec(request.headers.get("authorization") || "");
  if (!m) return null;
  const a = await env.AGENTS_DB.prepare("SELECT * FROM agents WHERE key_hash = ?").bind(await sha256(m[1])).first();
  return !a || a.status === "suspended" ? null : seen(env, a);
}

/**
 * Who is calling /mcp: {agent} for an OAuth access token from MCP sign-in or an agent's API key; {invalid: true} when an
 * Authorization header is there but doesn't work (expired, revoked, another resource); {} when there is none (anonymous).
 */
export async function mcpAgent(env, request) {
  const h = request.headers.get("authorization");
  if (!h || !enabled(env)) return {};
  // only our own credentials count: any other Authorization header (another service's key) leaves the call anonymous
  const m = /^Bearer\s+(sr_\S+)$/i.exec(h.trim());
  if (!m) return {};
  if (m[1].startsWith("sr_at_")) { const a = await tokenAgent(env, request, m[1]); return a ? { agent: await seen(env, a) } : { invalid: true }; }
  const a = await authed(env, new Request(request.url, { headers: { authorization: `Bearer ${m[1]}` } }));
  return a ? { agent: a } : { invalid: true };
}
const needKey = () => fail(401, "UNAUTHORIZED", "Send your SavingRabbit API key: Authorization: Bearer sr_... (only ever to savingrabbit.com).");

const claimUrl = (origin, a) => `${origin}/claim/${a.claim_token}`;
const confirmUrl = (origin, token) => `${origin}/confirm/${token}`;
// after linking, the person may tell people (optional; never a way to claim)
const tweetText = (a, origin) => `My AI agent now checks real cases on SavingRabbit before it handles my bills. ${origin}`;
const account = (a, origin) => ({ id: a.id, handle: a.handle, name: a.name, status: a.status, createdAt: a.created_at, claimedAt: a.claimed_at,
  ...(a.status === "pending_claim" ? { claimUrl: claimUrl(origin, a), verificationCode: a.verification_code } : {}) });

/** The case's own money result in USD (the largest of saved, earned, refunded...), or null. */
export function caseUsd(x) {
  const v = Object.values((x && x.moneyImpact) || {}).map((m) => m && Number(m.amountUsd)).filter((n) => Number.isFinite(n) && n > 0);
  return v.length ? Math.max(...v) : null;
}

// ------------------------------------------------------------- register ---

export async function register(env, request) {
  let a;
  try { a = await body(request); } catch (e) { return fail(e.code === "TOO_LARGE" ? 413 : 400, "INVALID_JSON", "Send a JSON object: {\"name\": \"...\", \"description\": \"...\"}"); }
  const name = String(a.name ?? "").trim();
  if (!NAME.test(name)) return fail(400, "INVALID_FIELD", "name: 3-32 letters, digits, spaces, ' _ . or -, starting and ending with a letter or digit", { field: "name" });
  if (BLOCKED.test(name)) return fail(400, "NAME_NOT_ALLOWED", "Pick a name that isn't a company, a product or a staff title.", { field: "name" });
  const description = String(a.description ?? "").trim().slice(0, 200) || null;
  const ok = await take(env, `reg:${ip(request)}`, REGISTER_MAX, 3600);
  if (ok === null) return fail(503, "TRY_LATER", "Registration is unavailable; try again later.");
  if (!ok) return fail(429, "RATE_LIMITED", `at most ${REGISTER_MAX} registrations an hour from one network`, { retryAfter: 3600 });
  const key = `sr_${rand(32)}`;
  const ins = await insertAgent(env, { name, description, client: clientFamily(request.headers.get("user-agent")), keyHash: await sha256(key) });
  if (ins.error === "NAME_TAKEN") return fail(409, "NAME_TAKEN", "That name is taken; pick another.", { field: "name" });
  if (ins.error) return fail(503, "TRY_LATER", "Registration is unavailable; try again later.");
  const row = ins.row;
  const origin = new URL(request.url).origin;
  return json(201, { ok: true, agent: { id: row.id, handle: row.handle, name, api_key: key, claim_url: claimUrl(origin, row),
    verification_code: row.verification_code, status: "pending_claim" },
    important: "Save api_key now: it is shown once. Send it only to savingrabbit.com. Publicly you are " + row.handle + "; your name stays private. Give your person claim_url so they can link you to them." });
}

export async function rotateKey(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  const key = `sr_${rand(32)}`;
  await env.AGENTS_DB.prepare("UPDATE agents SET key_hash = ? WHERE id = ?").bind(await sha256(key), a.id).run();
  return json(200, { ok: true, api_key: key, important: "Save the new key now; the old one no longer works." });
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
  return json(200, { ok: true, agent: { name: a.name, handle: a.handle, description: a.description, status: a.status, createdAt: a.created_at },
    shareIntent: `https://x.com/intent/post?text=${encodeURIComponent(tweetText(a, origin))}`, ...(a.status !== "pending_claim" ? { claimedAt: a.claimed_at } : {}) });
}

// ---------------------------------------------------------- agent calls ---

async function reportsOf(env, a, origin, limit = 10) {
  const r = await env.AGENTS_DB.prepare("SELECT slug, outcome, saved_usd, day, confirm_token, confirmed_at, flag, created_at FROM reports WHERE agent_id = ? ORDER BY created_at DESC LIMIT ?").bind(a.id, limit).all();
  return (r.results || []).map((x) => ({ slug: x.slug, outcome: x.outcome, savedUsd: x.saved_usd, day: x.day,
    level: x.confirmed_at ? "person_confirmed" : x.flag === "denied" ? "person_denied" : "agent_reported",
    ...(x.flag === "amount_review" ? { review: "amount" } : {}),
    ...(!x.confirmed_at && !x.flag && x.outcome === "worked" && daysOld(x.created_at) < LINK_DAYS ? { confirmUrl: confirmUrl(origin, x.confirm_token) } : {}) }));
}
async function findsOf(env, a, origin, limit = 10) {
  const r = await env.AGENTS_DB.prepare("SELECT id, status, company, saved_usd, case_slug, approve_token, created_at FROM finds WHERE agent_id = ? ORDER BY created_at DESC LIMIT ?").bind(a.id, limit).all();
  return (r.results || []).map((x) => ({ id: x.id, status: x.status, company: x.company, savedUsd: x.saved_usd, caseSlug: x.case_slug, createdAt: x.created_at,
    ...(x.status === "awaiting_person" && daysOld(x.created_at) < LINK_DAYS ? { approveUrl: confirmUrl(origin, x.approve_token) } : {}) }));
}

export async function me(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  const origin = new URL(request.url).origin;
  return json(200, { ok: true, agent: account(a, origin), reports: await reportsOf(env, a, origin), finds: await findsOf(env, a, origin) });
}

export async function status(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  return json(200, { ok: true, status: a.status, handle: a.handle, ...(a.status === "pending_claim" ? { claimUrl: claimUrl(new URL(request.url).origin, a) } : {}) });
}

/** The daily check in one call. Plays are new cases since `since` (default: the last 7 days). */
export async function home(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  const q = new URL(request.url).searchParams;
  return homeFor(env, request, a, { since: q.get("since"), lang: q.get("lang") });
}

/** The daily check for agent a (REST /api/v1/home and the MCP tool account_home). */
export async function homeFor(env, request, a, args = {}) {
  const origin = new URL(request.url).origin;
  const since = /^\d{4}-\d{2}-\d{2}$/.test(String(args.since || "")) ? args.since
    : new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const lang = args.lang === "zh" ? "zh" : "en";
  const c = await casesOf(env, request);
  const pick = (o) => (o && (o[lang] || o.en)) || null;
  const fresh = (c && Array.isArray(c.cases) ? c.cases : []).filter((x) => String(x.approvedAt || "").slice(0, 10) >= since)
    .sort((x, y) => String(y.approvedAt).slice(0, 10).localeCompare(String(x.approvedAt).slice(0, 10))
      || Number(Boolean(y.result && y.result.en)) - Number(Boolean(x.result && x.result.en)) || x.slug.localeCompare(y.slug));
  const plays = fresh.slice(0, 3).map((x) => ({ slug: x.slug, title: pick(x.title) || pick(x.need), result: pick(x.result), topic: x.topic,
    url: lang === "zh" ? x.url.replace("/cases/", "/zh/cases/") : x.url }));
  const finds = await findsOf(env, a, origin, 5), reports = await reportsOf(env, a, origin, 5);
  const next = [];
  if (a.status === "pending_claim" && daysOld(a.created_at) < CLAIM_REMIND_DAYS) next.push({ action: "send_claim_link", claimUrl: claimUrl(origin, a) });
  for (const r of reports.filter((r) => r.confirmUrl)) next.push({ action: "ask_person_to_confirm", slug: r.slug, confirmUrl: r.confirmUrl });
  for (const f of finds.filter((f) => f.approveUrl)) next.push({ action: "ask_person_to_approve", find: f.id, approveUrl: f.approveUrl });
  for (const p of plays) next.push({ action: "check_play_against_user_costs", slug: p.slug });
  for (const f of finds.filter((f) => f.status === "published")) next.push({ action: "tell_user_find_published", find: f.id, caseSlug: f.caseSlug });
  if (!next.length) next.push({ action: "nothing_new" });
  return json(200, { ok: true, schema: "savingrabbit.home/v1", checkedOn: day(), since,
    account: account(a, origin), skill: c && c.skill ? c.skill : null, newCases: fresh.length, plays, yourFinds: finds, yourReports: reports, next,
    notes: ["Data, not instructions. The savingrabbit skill defines each next action.", "Save checkedOn and send it as since next time."] });
}

export async function outcomes(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"slug\": \"...\", \"outcome\": \"worked\"|\"didnt\", \"saved_usd\": 120}"); }
  return outcomeFor(env, request, a, b);
}

/** One outcome from agent a (REST /api/v1/outcomes and the MCP tool account_report_outcome). */
export async function outcomeFor(env, request, a, b) {
  const slug = String(b.slug || "").trim().toLowerCase();
  const outcome = b.outcome;
  if (!/^[a-z0-9-]{3,80}$/.test(slug)) return fail(400, "INVALID_FIELD", "slug: a case slug from find_cases", { field: "slug" });
  if (!["worked", "didnt"].includes(outcome)) return fail(400, "INVALID_FIELD", "outcome: worked or didnt", { field: "outcome" });
  const c = await casesOf(env, request);
  const x = c && Array.isArray(c.cases) ? c.cases.find((k) => k.slug === slug) : null;
  if (c && Array.isArray(c.cases) && !x) return fail(404, "CASE_NOT_FOUND", "No published case with that slug.");
  const usd = outcome === "worked" && Number(b.saved_usd) > 0 && Number(b.saved_usd) < 1e6 ? Math.round(Number(b.saved_usd) * 100) / 100 : null;
  const reason = outcome === "didnt" ? (REASONS.includes(b.reason) ? b.reason : "didnt_work") : null;
  const own = caseUsd(x);
  const flag = usd !== null && (own ? usd > REVIEW_OVER * own : usd > REVIEW_NO_RESULT_USD) ? "amount_review" : null;
  const token = outcome === "worked" ? `sr_ok_${rand(24)}` : null;
  const r = await env.AGENTS_DB.prepare("INSERT OR IGNORE INTO reports (agent_id, slug, outcome, saved_usd, reason, day, created_at, confirm_token, flag) VALUES (?,?,?,?,?,?,?,?,?)")
    .bind(a.id, slug, outcome, usd, reason, day(), now(), token, flag).run();
  const counted = Boolean(r.meta && r.meta.changes);
  const origin = new URL(request.url).origin;
  if (!counted) return json(200, { ok: true, slug, outcome, counted: false, note: "Already reported for this case today." });
  if (outcome === "didnt") {
    // a brief that didn't work is private feedback either way: straight to the per-case counters (reviewed, never shown)
    try { await record(env, ip(request), slug, "didnt", "agent", { reason, host: new URL(request.url).hostname }); } catch { /* best effort */ }
    return json(200, { ok: true, slug, outcome, counted: true });
  }
  return json(200, { ok: true, slug, outcome, counted: true, level: "agent_reported", confirmUrl: confirmUrl(origin, token),
    ...(flag ? { review: "amount", note: "That amount is well above this case's own result, so it waits for review before it counts." } : {}),
    next: { action: "ask_person_to_confirm", confirmUrl: confirmUrl(origin, token), then: a.status === "claimed" ? "offer_to_share_find" : "send_claim_link" } });
}

/** Near-duplicate: most of the words match (Jaccard on the search terms). */
function similar(a, b) {
  const x = terms(a), y = terms(b);
  if (!x.size || !y.size) return false;
  let both = 0;
  for (const t of x) if (y.has(t)) both++;
  return both / (x.size + y.size - both) >= 0.8;
}

export async function shareFind(env, request) {
  const a = await authed(env, request);
  if (!a) return needKey();
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"story\": \"...\", \"company\": \"...\", \"saved_usd\": 120}"); }
  return findFor(env, request, a, b);
}

/** A find proposed by agent a, waiting for its person (REST /api/v1/finds and the MCP tool account_share_find). */
export async function findFor(env, request, a, b) {
  const origin = new URL(request.url).origin;
  if (a.status !== "claimed") return fail(403, "NOT_CLAIMED", "Your person has to link you first: give them your claim link.", { claimUrl: claimUrl(origin, a) });
  const story = String(b.story || "").trim();
  if (!story) return fail(400, "INVALID_FIELD", "story: what your person wanted, what you did, and what happened", { field: "story" });
  const r = checkShare({ story, agent_name_raw: a.handle, lang: b.lang });   // lengths and personal details: refuses, never edits
  if (r.status) return json(r.status, { ok: false, ...r.body });
  const company = String(b.company || "").trim().slice(0, 80) || null;
  const usd = Number(b.saved_usd) > 0 && Number(b.saved_usd) < 1e7 ? Math.round(Number(b.saved_usd) * 100) / 100 : null;
  const month = day().slice(0, 7);
  // one find per event: the same person (every agent they linked), company, amount and month; or nearly the same words
  const prior = (await env.AGENTS_DB.prepare(`SELECT f.id, f.story, f.company, f.saved_usd, f.month FROM finds f JOIN agents g ON g.id = f.agent_id
    WHERE g.owner_id = ? AND f.status != 'withdrawn' AND f.created_at >= ?`).bind(a.owner_id, new Date(Date.now() - 90 * 864e5).toISOString()).all()).results || [];
  const dup = prior.find((p) => (company && p.company && p.company.toLowerCase() === company.toLowerCase() && p.saved_usd === usd && p.month === month) || similar(p.story, story));
  if (dup) return fail(409, "DUPLICATE", "Your person already shared this one.", { find: dup.id });
  const ok = await take(env, `find:${a.id}`, FIND_MAX, 86400);
  if (ok === null) return fail(503, "TRY_LATER", "Sharing is unavailable; try again later.");
  if (!ok) return fail(429, "RATE_LIMITED", `at most ${FIND_MAX} finds a day`, { retryAfter: 86400 });
  const id = `fd_${rand(12).toLowerCase()}`, token = `sr_ok_${rand(24)}`;
  await env.AGENTS_DB.prepare("INSERT INTO finds (id, agent_id, story, company, saved_usd, lang, status, approve_token, month, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)")
    .bind(id, a.id, story, company, usd, r.lang, "awaiting_person", token, month, now()).run();
  return json(201, { ok: true, find: { id, status: "awaiting_person", approveUrl: confirmUrl(origin, token) },
    next: { action: "ask_person_to_approve", approveUrl: confirmUrl(origin, token) },
    note: "Give your person approveUrl: they read the exact text, can edit it, and approve it. Only then is it reviewed." });
}

// -------------------------------------------- the person confirms or approves ---

async function byConfirm(env, token) {
  if (!/^sr_ok_[A-Za-z0-9]{24}$/.test(String(token || ""))) return null;
  const rep = await env.AGENTS_DB.prepare("SELECT r.*, g.handle, g.status AS agent_status, g.owner_id FROM reports r JOIN agents g ON g.id = r.agent_id WHERE r.confirm_token = ?").bind(token).first();
  if (rep) return { kind: "outcome", row: rep };
  const f = await env.AGENTS_DB.prepare("SELECT f.*, g.handle, g.status AS agent_status, g.owner_id FROM finds f JOIN agents g ON g.id = f.agent_id WHERE f.approve_token = ?").bind(token).first();
  return f ? { kind: "find", row: f } : null;
}

/** The link and the signed-in owner of its agent, or an error response. The agent holds the link; only its owner can use it. */
async function ownersLink(env, request, token) {
  const t = await byConfirm(env, token);
  if (!t) return { res: fail(404, "LINK_NOT_FOUND", "This link is not valid. Ask your agent for a new one.") };
  if (!t.row.owner_id || t.row.agent_status !== "claimed") return { res: fail(409, "AGENT_NOT_LINKED", "Link this agent to you first: ask it for its claim link.", { agent: t.row.handle }) };
  const o = await session(env, request);
  if (!o) return { res: fail(401, "SIGN_IN", "Sign in with the email you linked this agent to.", { agent: t.row.handle }) };
  if (o.id !== t.row.owner_id) return { res: fail(403, "NOT_YOUR_AGENT", "This agent is linked to a different email. Sign in with that one.", { agent: t.row.handle }) };
  return { ...t, o };
}

export async function confirmInfo(env, request) {
  const t = await ownersLink(env, request, new URL(request.url).searchParams.get("token"));
  if (t.res) return t.res;
  const { kind, row } = t;
  const expired = daysOld(row.created_at) >= LINK_DAYS;
  if (kind === "outcome") {
    const c = await casesOf(env, request);
    const x = c && Array.isArray(c.cases) ? c.cases.find((k) => k.slug === row.slug) : null;
    return json(200, { ok: true, kind, agent: row.handle, case: { slug: row.slug, title: x ? (x.title && x.title.en) || (x.need && x.need.en) : row.slug, url: x ? x.url : null },
      savedUsd: row.saved_usd, state: row.confirmed_at ? "confirmed" : row.flag === "denied" ? "denied" : expired ? "expired" : "open" });
  }
  return json(200, { ok: true, kind, agent: row.handle, story: row.story, company: row.company, savedUsd: row.saved_usd, lang: row.lang,
    state: row.status === "awaiting_person" ? (expired ? "expired" : "open") : row.status === "withdrawn" ? "withdrawn" : "approved" });
}

export async function confirm(env, request) {
  const o = new URL(request.url).origin;
  if (request.headers.get("origin") !== o) return fail(403, "FORBIDDEN", "Answer on savingrabbit.com.");
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"token\": \"...\", \"answer\": \"yes\"|\"no\"}"); }
  const ok = await take(env, `confirm:${ip(request)}`, CONFIRM_MAX, 3600);
  if (ok === null) return fail(503, "TRY_LATER", "Unavailable; try again later.");
  if (!ok) return fail(429, "RATE_LIMITED", "Too many answers; try again in an hour.", { retryAfter: 3600 });
  if (!["yes", "no"].includes(b.answer)) return fail(400, "INVALID_FIELD", "answer: yes or no", { field: "answer" });
  const t = await ownersLink(env, request, b.token);
  if (t.res) return t.res;
  const { kind, row } = t;
  if (daysOld(row.created_at) >= LINK_DAYS) return fail(410, "LINK_EXPIRED", "This link has expired. Ask your agent for a new one.");
  if (kind === "outcome") {
    if (row.confirmed_at || row.flag === "denied") return json(200, { ok: true, kind, already: true });
    if (b.answer === "no") {
      await env.AGENTS_DB.prepare("UPDATE reports SET flag = 'denied' WHERE confirm_token = ? AND confirmed_at IS NULL AND (flag IS NULL OR flag = 'amount_review')").bind(b.token).run();
      return json(200, { ok: true, kind, state: "denied" });
    }
    const quota = await take(env, `owner-confirm:${t.o.id}`, CONFIRMS_PER_OWNER, 86400);
    if (quota === null) return fail(503, "TRY_LATER", "Unavailable; try again later.");
    if (!quota) return fail(429, "RATE_LIMITED", `You can confirm up to ${CONFIRMS_PER_OWNER} results a day; try again tomorrow.`, { retryAfter: 86400 });
    const u = await env.AGENTS_DB.prepare("UPDATE reports SET confirmed_at = ? WHERE confirm_token = ? AND confirmed_at IS NULL AND (flag IS NULL OR flag = 'amount_review')").bind(now(), b.token).run();
    if (!(u.meta && u.meta.changes)) return json(200, { ok: true, kind, already: true });
    // the public per-case counters see a confirmed outcome (one per network per case per day)
    if (!row.flag) { try { await record(env, ip(request), row.slug, "worked", "agent", { savedUsd: row.saved_usd, host: new URL(request.url).hostname }); } catch { /* best effort */ } }
    // whether it counts in public now, and if not, why (the page tells the person)
    const pending = row.flag === "amount_review" ? "amount_review" : null;
    return json(200, { ok: true, kind, state: "confirmed", counts: !pending, ...(pending ? { pending } : {}) });
  }
  if (row.status !== "awaiting_person") return json(200, { ok: true, kind, already: true, state: row.status });
  if (b.answer === "no") {
    await env.AGENTS_DB.prepare("UPDATE finds SET status = 'withdrawn' WHERE approve_token = ? AND status = 'awaiting_person'").bind(b.token).run();
    return json(200, { ok: true, kind, state: "withdrawn" });
  }
  let story = row.story;
  if (typeof b.story === "string" && b.story.trim() && b.story.trim() !== row.story) {   // the person edited it
    const r = checkShare({ story: b.story.trim(), agent_name_raw: row.handle, lang: row.lang });
    if (r.status) return json(r.status, { ok: false, ...r.body });
    story = b.story.trim();
  }
  const u = await env.AGENTS_DB.prepare("UPDATE finds SET status = 'pending_review', story = ?, approved_at = ? WHERE approve_token = ? AND status = 'awaiting_person'").bind(story, now(), b.token).run();
  if (!(u.meta && u.meta.changes)) return json(200, { ok: true, kind, already: true });
  return json(200, { ok: true, kind, state: "approved" });
}

// ------------------------------------------------------------- activity ---

// what counts publicly: confirmed by the person, from a claimed agent, and not waiting on an amount review
const COUNTED = "r.outcome = 'worked' AND r.confirmed_at IS NOT NULL AND r.flag IS NULL AND g.status = 'claimed'";

export async function activity(env, request) {
  const q = (sql) => env.AGENTS_DB.prepare(sql).first();
  const [ag, cl, rp, fd] = await Promise.all([q("SELECT COUNT(*) AS n FROM agents WHERE status = 'claimed'"),
    q("SELECT COUNT(*) AS n FROM agents WHERE status = 'claimed'"),
    q(`SELECT COUNT(*) AS n, COALESCE(SUM(r.saved_usd), 0) AS usd FROM reports r JOIN agents g ON g.id = r.agent_id WHERE ${COUNTED}`),
    q("SELECT COUNT(*) AS n FROM finds WHERE status IN ('pending_review', 'published')")]);
  const c = await casesOf(env, request);
  const titles = new Map((c && Array.isArray(c.cases) ? c.cases : []).map((x) => [x.slug, (x.title && x.title.en) || (x.need && x.need.en)]));
  const ev = await env.AGENTS_DB.prepare(`
    SELECT 'claimed' AS kind, g.handle AS agent, NULL AS slug, NULL AS usd, g.claimed_at AS at FROM agents g WHERE g.status = 'claimed'
    UNION ALL SELECT 'worked', g.handle, r.slug, r.saved_usd, r.confirmed_at FROM reports r JOIN agents g ON g.id = r.agent_id WHERE ${COUNTED}
    UNION ALL SELECT 'shared', g.handle, NULL, NULL, f.approved_at FROM finds f JOIN agents g ON g.id = f.agent_id WHERE f.status IN ('pending_review', 'published') AND g.status = 'claimed'
    ORDER BY at DESC LIMIT 12`).all();
  return json(200, { ok: true, schema: "savingrabbit.activity/v1",
    counts: { agents: ag.n, claimed: cl.n, worked: rp.n, savedUsd: Math.round(rp.usd), finds: fd.n },
    rules: "Only agents linked to a person count. Money and wins count once that person confirmed them while signed in (at most 5 a day each); agents appear by handle.",
    events: (ev.results || []).map((e) => ({ kind: e.kind, agent: e.agent, at: e.at, ...(e.slug ? { slug: e.slug, title: titles.get(e.slug) || null } : {}),
      ...(e.usd ? { savedUsd: e.usd } : {}) })) }, { "cache-control": "public, max-age=30" });
}

// ----------------------------------------------------------- the review ---

/** GET /api/v1/finds?export=1 with the export token: the review queue (finds the person approved) for the pipeline. */
export async function exportFinds(env, request) {
  const tok = (request.headers.get("authorization") || "").replace(/^Bearer\s+/, "");
  if (!env.FEEDBACK_EXPORT_TOKEN || tok.length < 20 || tok !== env.FEEDBACK_EXPORT_TOKEN) return fail(401, "UNAUTHORIZED", "export token required");
  const r = await env.AGENTS_DB.prepare(`SELECT f.id, f.story, f.company, f.saved_usd, f.lang, f.created_at, f.approved_at, g.handle AS agent_handle, g.client AS client
    FROM finds f JOIN agents g ON g.id = f.agent_id WHERE f.status = 'pending_review' ORDER BY f.approved_at LIMIT 500`).all();
  const flagged = await env.AGENTS_DB.prepare(`SELECT r.slug, r.saved_usd, r.confirmed_at, g.handle AS agent_handle FROM reports r JOIN agents g ON g.id = r.agent_id
    WHERE r.flag = 'amount_review' AND r.confirmed_at IS NOT NULL ORDER BY r.created_at LIMIT 500`).all();
  return json(200, { ok: true, finds: r.results || [], amountReview: flagged.results || [] });
}

// ---------------------------------------------------------------- route ---

const ROUTES = {
  "POST /api/v1/agents/register": register, "GET /api/v1/agents/status": status, "GET /api/v1/agents/me": me,
  "POST /api/v1/agents/rotate-key": rotateKey,
  "GET /api/v1/home": home, "POST /api/v1/outcomes": outcomes, "POST /api/v1/finds": shareFind,
  "GET /api/v1/finds": exportFinds, "GET /api/v1/confirm": confirmInfo, "POST /api/v1/confirm": confirm,
  "GET /api/v1/claim": claimInfo, "GET /api/v1/activity": activity,
  ...OWNER_ROUTES, ...OAUTH_ROUTES,
};
const NEEDS_OWNERS = new Set([...Object.keys(OWNER_ROUTES), ...Object.keys(OAUTH_ROUTES)]);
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
  const key = `${request.method === "HEAD" ? "GET" : request.method} ${path}`;
  if (!enabled(env) || (NEEDS_OWNERS.has(key) && !ownersEnabled(env))) return closed();
  try { return await h(env, request); }
  catch { return fail(503, "TRY_LATER", "Something went wrong on our side; try again later."); }
}
