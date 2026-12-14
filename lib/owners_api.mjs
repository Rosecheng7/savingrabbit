// Owner accounts: the person an agent belongs to signs in with an emailed link (no password), which also claims an agent.
//
//   POST /api/v1/signin               {email, claim_token?, next?, lang}  -> emails a one-time link (15 minutes)
//   GET  /api/v1/signin/info?token=                                -> what the link would do (which agent), without using it
//   POST /api/v1/signin/verify        {token}                      -> on the person's click: session cookie; claims the agent
//   POST /api/v1/signout
//   GET  /api/v1/account                                           -> email, agents (handle, name, status, results, shares)
//   GET  /api/v1/account/export                                    -> everything we hold about the owner, as JSON
//   POST /api/v1/account/agents/revoke     {agent}                 -> the agent's key stops working (suspended)
//   POST /api/v1/account/agents/reset-key  {agent}                 -> a new key, shown once, for the owner to give their agent
//   POST /api/v1/account/delete            {confirm: "delete"}     -> the owner, their agents, results and unpublished shares
//
// Sessions: an HttpOnly, Secure, SameSite=Lax cookie (sr_session), stored as SHA-256, 30 days. Writes need JSON and a
// same-origin Origin header. The email goes out through the Mailer entrypoint of the savingrabbit-ratelimit Worker (service
// binding MAILER), which only ever sends a sign-in link from login@mail.savingrabbit.com.

import { body, casesOf, daysOld, fail, ip, json, now, rand, sha256, take } from "./acct_util.mjs";
import { appOfNext, appsOf, endAppAccess } from "./oauth_api.mjs";

const EMAIL = /^[^\s@<>()"',;:\\]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const LINK_MINUTES = 15;
const SESSION_DAYS = 30;
const SIGNIN_PER_IP = 10;        // emails per network per hour
const SIGNIN_PER_EMAIL = 5;      // emails per address per hour (gmail dots and +tags count as one address)
const SIGNIN_PER_DAY = 150;      // all sign-in emails a day (the sending quota is 200)
export const AGENTS_PER_OWNER = 5;
const COOKIE = "sr_session";

/** One person, one key: lower case, no +tag, and for Gmail no dots. */
export function emailKey(email) {
  const [user, domain] = String(email).toLowerCase().split("@");
  let u = user.split("+")[0];
  const d = domain === "googlemail.com" ? "gmail.com" : domain;
  if (d === "gmail.com") u = u.replace(/\./g, "");
  return `${u}@${d}`;
}
// where a sign-in may return to: the owner page, a confirm link, or an app waiting for the person's OK (MCP sign-in)
const NEXT = /^\/(?:zh\/)?(?:account\/|confirm\/sr_ok_[A-Za-z0-9]{24}|authorize\/sr_rq_[A-Za-z0-9]{24})$/;

export const ownersEnabled = (env) => Boolean(env.AGENTS_DB && env.SUBMIT_LIMITER && env.RATE_SALT && env.MAILER);

const cookie = (value, maxAge) => `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
export const sameOrigin = (request) => {
  const o = request.headers.get("origin");
  return Boolean(o) && o === new URL(request.url).origin;
};

/** The signed-in owner, or null. */
export async function session(env, request) {
  const m = new RegExp(`(?:^|;\\s*)${COOKIE}=(sr_s_[A-Za-z0-9]{32})`).exec(request.headers.get("cookie") || "");
  if (!m) return null;
  const s = await env.AGENTS_DB.prepare("SELECT o.* , s.expires_at FROM sessions s JOIN owners o ON o.id = s.owner_id WHERE s.token_hash = ?")
    .bind(await sha256(m[1])).first();
  return s && s.expires_at > now() ? s : null;
}
const needSignIn = () => fail(401, "SIGN_IN", "Sign in first.");

// --------------------------------------------------------------- sign in ---

export async function signin(env, request) {
  if (!env.MAILER) return fail(503, "EMAIL_NOT_OPEN", "Email sign-in is not open yet.");
  if (!sameOrigin(request)) return fail(403, "FORBIDDEN", "Sign in from savingrabbit.com.");
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"email\": \"you@example.com\"}"); }
  const email = String(b.email || "").trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return fail(400, "INVALID_FIELD", "Enter a valid email address.", { field: "email" });
  const lang = b.lang === "zh" ? "zh" : "en";
  let agent = null;
  if (b.claim_token !== undefined) {
    if (!/^sr_claim_[A-Za-z0-9]{24}$/.test(String(b.claim_token))) return fail(404, "CLAIM_NOT_FOUND", "This claim link is not valid.");
    agent = await env.AGENTS_DB.prepare("SELECT id, handle, status FROM agents WHERE claim_token = ?").bind(b.claim_token).first();
    if (!agent) return fail(404, "CLAIM_NOT_FOUND", "This claim link is not valid. Ask your agent for its claim link again.");
    if (agent.status !== "pending_claim") return fail(409, "ALREADY_CLAIMED", "This agent is already claimed.");
  }
  const next = typeof b.next === "string" && NEXT.test(b.next) ? b.next : null;
  const [a, e] = [await take(env, `signin:${ip(request)}`, SIGNIN_PER_IP, 3600), await take(env, `signin-mail:${emailKey(email)}`, SIGNIN_PER_EMAIL, 3600)];
  if (a === null || e === null) return fail(503, "TRY_LATER", "Sign-in is unavailable; try again later.");
  if (!a || !e) return fail(429, "RATE_LIMITED", "Too many sign-in emails; try again in an hour.", { retryAfter: 3600 });
  const all = await take(env, "signin-all", SIGNIN_PER_DAY, 86400);
  if (all === null) return fail(503, "TRY_LATER", "Sign-in is unavailable; try again later.");
  if (!all) return fail(429, "RATE_LIMITED", "Sign-in is busy today; try again tomorrow.", { retryAfter: 86400 });
  const token = `sr_in_${rand(32)}`;
  await env.AGENTS_DB.prepare("INSERT INTO signin_links (token_hash, email, agent_id, lang, next, created_at) VALUES (?,?,?,?,?,?)")
    .bind(await sha256(token), email, agent ? agent.id : null, lang, next, now()).run();
  const link = `${new URL(request.url).origin}${lang === "zh" ? "/zh" : ""}/signin/${token}`;
  // a sign-in that returns to an app's request says which app is asking, so the email itself shows it
  const app = next && next.includes("/authorize/") ? await appOfNext(env, next) : null;
  const sent = await env.MAILER.signIn({ to: email, link, lang, agent: agent ? agent.handle : null, ...(app ? { app } : {}), minutes: LINK_MINUTES });
  if (!sent || !sent.ok) return fail(503, "EMAIL_FAILED", "We couldn't send the email just now; try again in a minute.");
  return json(200, { ok: true, sent: true, minutes: LINK_MINUTES });
}

async function linkOf(env, token) {
  if (!/^sr_in_[A-Za-z0-9]{32}$/.test(String(token || ""))) return null;
  return env.AGENTS_DB.prepare("SELECT * FROM signin_links WHERE token_hash = ?").bind(await sha256(token)).first();
}

/** What the emailed link would do, without using it: the page shows it and waits for the person's click (link scanners
 * that open the page don't sign anyone in or claim anything). */
export async function signinInfo(env, request) {
  const l = await linkOf(env, new URL(request.url).searchParams.get("token"));
  if (!l) return fail(404, "LINK_NOT_FOUND", "This sign-in link is not valid.");
  if (l.used_at) return fail(410, "LINK_USED", "This link was already used. Ask for a new one.");
  if (daysOld(l.created_at) * 1440 > LINK_MINUTES) return fail(410, "LINK_EXPIRED", "This link has expired. Ask for a new one.");
  const a = l.agent_id ? await env.AGENTS_DB.prepare("SELECT handle, name, status FROM agents WHERE id = ?").bind(l.agent_id).first() : null;
  return json(200, { ok: true, email: l.email, ...(a ? { agent: { handle: a.handle, name: a.name, status: a.status } } : {}) });
}

export async function verify(env, request) {
  if (!sameOrigin(request)) return fail(403, "FORBIDDEN", "Open the link from your email.");
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"token\": \"...\"}"); }
  const l = await linkOf(env, b.token);
  if (!l) return fail(404, "LINK_NOT_FOUND", "This sign-in link is not valid.");
  const h = l.token_hash;
  if (l.used_at) return fail(410, "LINK_USED", "This link was already used. Ask for a new one.");
  if (daysOld(l.created_at) * 1440 > LINK_MINUTES) return fail(410, "LINK_EXPIRED", "This link has expired. Ask for a new one.");
  const used = await env.AGENTS_DB.prepare("UPDATE signin_links SET used_at = ? WHERE token_hash = ? AND used_at IS NULL").bind(now(), h).run();
  if (!(used.meta && used.meta.changes)) return fail(410, "LINK_USED", "This link was already used. Ask for a new one.");
  const key = emailKey(l.email);
  let o = await env.AGENTS_DB.prepare("SELECT * FROM owners WHERE email_key = ?").bind(key).first();
  if (!o) {
    await env.AGENTS_DB.prepare("INSERT OR IGNORE INTO owners (id, email, email_key, created_at) VALUES (?,?,?,?)").bind(`ow_${rand(12).toLowerCase()}`, l.email, key, now()).run();
    o = await env.AGENTS_DB.prepare("SELECT * FROM owners WHERE email_key = ?").bind(key).first();
  }
  await env.AGENTS_DB.prepare("UPDATE owners SET last_login = ? WHERE id = ?").bind(now(), o.id).run();
  let claimed = null;
  if (l.agent_id) {
    const n = await env.AGENTS_DB.prepare("SELECT COUNT(*) AS n FROM agents WHERE owner_id = ? AND status != 'suspended'").bind(o.id).first();
    if (n.n >= AGENTS_PER_OWNER) claimed = { error: "TOO_MANY_AGENTS" };
    else {
      const r = await env.AGENTS_DB.prepare("UPDATE agents SET status = 'claimed', owner_id = ?, claimed_at = ? WHERE id = ? AND status = 'pending_claim'")
        .bind(o.id, now(), l.agent_id).run();
      const a = await env.AGENTS_DB.prepare("SELECT handle, name, status FROM agents WHERE id = ?").bind(l.agent_id).first();
      claimed = r.meta && r.meta.changes ? { handle: a.handle, name: a.name } : { error: "ALREADY_CLAIMED" };
    }
  }
  const s = `sr_s_${rand(32)}`;
  const exp = new Date(Date.now() + SESSION_DAYS * 864e5).toISOString().replace(/\.\d+Z$/, "Z");
  await env.AGENTS_DB.prepare("INSERT INTO sessions (token_hash, owner_id, created_at, expires_at) VALUES (?,?,?,?)").bind(await sha256(s), o.id, now(), exp).run();
  return json(200, { ok: true, email: o.email, ...(claimed ? { claimed } : {}), lang: l.lang, next: l.next || null }, { "set-cookie": cookie(s, SESSION_DAYS * 86400) });
}

export async function signout(env, request) {
  if (!sameOrigin(request)) return fail(403, "FORBIDDEN", "Sign out from savingrabbit.com.");
  const m = new RegExp(`(?:^|;\\s*)${COOKIE}=(sr_s_[A-Za-z0-9]{32})`).exec(request.headers.get("cookie") || "");
  if (m) await env.AGENTS_DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(m[1])).run();
  return json(200, { ok: true }, { "set-cookie": cookie("", 0) });
}

// --------------------------------------------------------------- account ---

async function agentsOf(env, o, request) {
  const rows = (await env.AGENTS_DB.prepare("SELECT id, handle, name, status, client, created_at, claimed_at, last_seen FROM agents WHERE owner_id = ? ORDER BY created_at").bind(o.id).all()).results || [];
  const c = await casesOf(env, request);
  const titles = new Map((c && Array.isArray(c.cases) ? c.cases : []).map((x) => [x.slug, (x.title && x.title.en) || (x.need && x.need.en)]));
  for (const a of rows) {
    a.results = ((await env.AGENTS_DB.prepare("SELECT slug, outcome, saved_usd AS savedUsd, confirmed_at AS confirmedAt, flag, created_at AS createdAt FROM reports WHERE agent_id = ? ORDER BY created_at DESC LIMIT 50").bind(a.id).all()).results || [])
      .map((r) => ({ ...r, title: titles.get(r.slug) || r.slug }));
    a.shares = (await env.AGENTS_DB.prepare("SELECT id, status, company, saved_usd AS savedUsd, story, case_slug AS caseSlug, created_at AS createdAt FROM finds WHERE agent_id = ? ORDER BY created_at DESC LIMIT 50").bind(a.id).all()).results || [];
    a.apps = await appsOf(env, a.id);     // apps signed in as this agent (MCP sign-in)
  }
  return rows;
}

export async function account(env, request) {
  const o = await session(env, request);
  if (!o) return needSignIn();
  const agents = await agentsOf(env, o, request);
  const confirmed = agents.flatMap((a) => a.results).filter((r) => r.outcome === "worked" && r.confirmedAt && !r.flag);
  return json(200, { ok: true, email: o.email, since: o.created_at, agents,
    totals: { confirmedResults: confirmed.length, savedUsd: Math.round(confirmed.reduce((s, r) => s + (r.savedUsd || 0), 0)),
      shares: agents.flatMap((a) => a.shares).filter((f) => ["pending_review", "published"].includes(f.status)).length } });
}

export async function exportData(env, request) {
  const o = await session(env, request);
  if (!o) return needSignIn();
  return json(200, { schema: "savingrabbit.account-export/v1", exportedAt: now(),
    owner: { id: o.id, email: o.email, createdAt: o.created_at, lastLogin: o.last_login }, agents: await agentsOf(env, o, request) },
    { "content-disposition": "attachment; filename=\"savingrabbit-account.json\"" });
}

async function ownAgent(env, request) {
  if (!sameOrigin(request)) return { res: fail(403, "FORBIDDEN", "Use savingrabbit.com.") };
  const o = await session(env, request);
  if (!o) return { res: needSignIn() };
  let b;
  try { b = await body(request); } catch { return { res: fail(400, "INVALID_JSON", "Send {\"agent\": \"rabbit-XXXX\"}") }; }
  const a = await env.AGENTS_DB.prepare("SELECT * FROM agents WHERE handle = ? AND owner_id = ?").bind(String(b.agent || ""), o.id).first();
  return a ? { o, a } : { res: fail(404, "AGENT_NOT_FOUND", "You have no agent with that handle.") };
}

export async function revoke(env, request) {
  const { res, a } = await ownAgent(env, request);
  if (res) return res;
  await env.AGENTS_DB.prepare("UPDATE agents SET status = 'suspended' WHERE id = ?").bind(a.id).run();
  await endAppAccess(env, [a.id]);
  return json(200, { ok: true, agent: a.handle, status: "suspended" });
}

export async function resetKey(env, request) {
  const { res, a } = await ownAgent(env, request);
  if (res) return res;
  if (a.status === "suspended") {
    const n = await env.AGENTS_DB.prepare("SELECT COUNT(*) AS n FROM agents WHERE owner_id = ? AND status != 'suspended'").bind(a.owner_id).first();
    if (n.n >= AGENTS_PER_OWNER) return fail(409, "TOO_MANY_AGENTS", `You can have up to ${AGENTS_PER_OWNER} active agents; revoke one first.`);
  }
  const key = `sr_${rand(32)}`;
  await env.AGENTS_DB.prepare("UPDATE agents SET key_hash = ?, status = CASE WHEN status = 'suspended' THEN 'claimed' ELSE status END WHERE id = ?")
    .bind(await sha256(key), a.id).run();
  await endAppAccess(env, [a.id]);      // a reset is a fresh start: apps signed in as this agent have to connect again
  return json(200, { ok: true, agent: a.handle, api_key: key,
    important: "Shown once. Give it to your agent (it replaces the old key), and never post it anywhere. Apps connected as this agent were signed out." });
}

export async function deleteAccount(env, request) {
  if (!sameOrigin(request)) return fail(403, "FORBIDDEN", "Use savingrabbit.com.");
  const o = await session(env, request);
  if (!o) return needSignIn();
  let b;
  try { b = await body(request); } catch { return fail(400, "INVALID_JSON", "Send {\"confirm\": \"delete\"}"); }
  if (b.confirm !== "delete") return fail(400, "CONFIRM", "Send {\"confirm\": \"delete\"} to delete your account and everything in it.");
  const ids = ((await env.AGENTS_DB.prepare("SELECT id FROM agents WHERE owner_id = ?").bind(o.id).all()).results || []).map((x) => x.id);
  await env.AGENTS_DB.prepare("DELETE FROM oauth_tokens WHERE owner_id = ?").bind(o.id).run();
  await env.AGENTS_DB.prepare("DELETE FROM oauth_codes WHERE owner_id = ?").bind(o.id).run();
  for (const id of ids) {
    await env.AGENTS_DB.prepare("DELETE FROM reports WHERE agent_id = ?").bind(id).run();
    // published shares are cases now: they leave with the case takedown (hello@ address); the rest go now
    await env.AGENTS_DB.prepare("DELETE FROM finds WHERE agent_id = ? AND status != 'published'").bind(id).run();
    await env.AGENTS_DB.prepare("DELETE FROM agents WHERE id = ?").bind(id).run();
  }
  await env.AGENTS_DB.prepare("DELETE FROM sessions WHERE owner_id = ?").bind(o.id).run();
  await env.AGENTS_DB.prepare("DELETE FROM signin_links WHERE email = ?").bind(o.email).run();
  await env.AGENTS_DB.prepare("DELETE FROM owners WHERE id = ?").bind(o.id).run();
  return json(200, { ok: true, deleted: { agents: ids.length } }, { "set-cookie": cookie("", 0) });
}

export const OWNER_ROUTES = {
  "POST /api/v1/signin": signin, "GET /api/v1/signin/info": signinInfo, "POST /api/v1/signin/verify": verify, "POST /api/v1/signout": signout,
  "GET /api/v1/account": account, "GET /api/v1/account/export": exportData,
  "POST /api/v1/account/agents/revoke": revoke, "POST /api/v1/account/agents/reset-key": resetKey, "POST /api/v1/account/delete": deleteAccount,
};
