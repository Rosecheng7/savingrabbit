// /api/feedback: outcome signals on a published case. Public signals are positive only; negative feedback is private.
//
//   GET  /api/feedback?slug=<case>   -> {ok, slug, worked, copied, agentWorked}            (public)
//   POST /api/feedback  {"slug", "vote": "worked" | "didnt" | "copied", "from": "person" | "agent",
//                        "reason": "didnt_work" | "outdated" | "amount_wrong" | "looks_fake" | "other",   (with didnt)
//                        "saved_usd": number}                                                          (optional, with worked)
//   GET  /api/feedback?export=1  with Authorization: Bearer <FEEDBACK_EXPORT_TOKEN>
//                     -> every published case's counts, private ones included (slug and counts only, nothing about anyone)
//
// Why one-way: contributors fear being judged, so a public down-count would suppress the submissions the library lives on;
// a bare down-vote says nothing about why. "This worked for me too" (with what it saved) and brief copies are the outcome
// signals; "didn't work / outdated / amount wrong / looks fake" go to review, never to a public number.
//
// People: one vote of each kind per salted IP per case per day, VOTE_MAX per IP per hour. Agents (from=agent, or the MCP
// tool report_outcome) report after following a brief: AGENT_MAX per IP per hour, no per-case limit (many users' agents share
// a vendor IP). Only slugs of published cases are accepted; cross-site POSTs are refused. Fails closed (503) without the
// bindings, and the case page then keeps its buttons hidden.
//
// Env: CASE_FEEDBACK, SUBMIT_LIMITER (Durable Objects in the savingrabbit-ratelimit Worker), RATE_SALT (secret),
//      FEEDBACK_EXPORT_TOKEN (secret; without it the export is closed).

import { SHARE_NEXT, SHARE_NEXT_CLOSED } from "./cases_api.mjs";

const SCHEMA = "savingrabbit.feedback/v2";
export const VOTE_MAX = 30;
export const AGENT_MAX = 300;
const SLUG = /^[a-z0-9][a-z0-9-]{2,119}$/;
const VOTES = new Set(["worked", "didnt", "copied"]);
export const REASONS = ["didnt_work", "outdated", "amount_wrong", "looks_fake", "other"];

const reply = (status, body, cache = "no-store") => new Response(JSON.stringify({ schema: SCHEMA, ...body }), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache } });
const fail = (status, code, message) => reply(status, { ok: false, error: { code, message } });
const err = (status, code, message, extra = {}) => [status, { ok: false, error: { code, message, ...extra } }];

async function sha256(text) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function published(env, request, slug) {
  try {
    const r = await env.ASSETS.fetch(new URL(`/cases/${slug}.json`, request.url));
    return r.ok;
  } catch { return false; }
}

/** One SubmitLimiter window for key: true (allowed), false (used up) or null (limiter down). */
async function take(env, key, limit, windowS) {
  try {
    const stub = env.SUBMIT_LIMITER.get(env.SUBMIT_LIMITER.idFromName(key));
    const r = await stub.fetch(`https://limiter/take?limit=${limit}&window=${windowS}`);
    if (!r.ok) return null;
    return (await r.json()).ok === true;
  } catch { return null; }
}

/** The object name for a case: the slug on savingrabbit.com, host-prefixed anywhere else (previews share the namespace). */
export function nsName(host, slug) {
  return !host || host === "savingrabbit.com" || host === "www.savingrabbit.com" ? slug : `${host}|${slug}`;
}

/** The case's counters (all of them); with counter, increments it first (usd: a saving reported with a worked vote). */
async function raw(env, slug, counter, usd, host, who) {
  const stub = env.CASE_FEEDBACK.get(env.CASE_FEEDBACK.idFromName(nsName(host, slug)));
  const q = counter ? `?v=${counter}` + (usd ? `&usd=${usd}` : "") + (who ? `&who=${who}` : "") : "";
  const r = await stub.fetch(`https://feedback/${counter ? "vote" : ""}${q}`, { method: counter ? "POST" : "GET" });
  if (!r.ok) throw new Error(`feedback ${r.status}`);
  return r.json();
}

const n = (v) => Number(v) || 0;
/** What anyone may see: positive outcome signals only. */
// agentWorked counts distinct reporting networks, so one IP cannot carry a case past the public floor of 3
export const publicView = (c) => ({ worked: n(c.worked), copied: n(c.copied), agentWorked: n(c.agent_worked_distinct) });
/** For review and datasets (the export): every counter, still only counts. */
export const privateView = (c) => ({
  ...publicView(c), agentReports: n(c.agent_worked), didnt: n(c.didnt), agentDidnt: n(c.agent_didnt),
  reasons: Object.fromEntries(REASONS.map((k) => [k, n(c[`reason_${k}`])])),
  savedReports: n(c.saved_n), savedUsdSum: n(c.saved_sum),
});

/**
 * Count one signal. -> [status, body with the public counts].
 * vote: worked | didnt | copied (people), worked | didnt (agents). opts.reason with didnt; opts.savedUsd with worked.
 */
export async function record(env, ip, slug, vote, from = "person", opts = {}) {
  const host = opts.host;
  if (!env.CASE_FEEDBACK || !env.SUBMIT_LIMITER || !env.RATE_SALT) return err(503, "FEEDBACK_CLOSED", "Feedback is not open yet.");
  const busy = err(503, "TRY_LATER", "Feedback is unavailable; try again later.");
  const agent = from === "agent";
  if (agent && vote === "copied") return err(400, "INVALID_FIELD", "agents report worked or didnt");
  const reason = vote === "didnt" ? (opts.reason ?? "didnt_work") : null;
  if (reason !== null && !REASONS.includes(reason)) return err(400, "INVALID_FIELD", `reason: one of ${REASONS.join(", ")}`);
  const usd = vote === "worked" && Number.isFinite(Number(opts.savedUsd)) && Number(opts.savedUsd) > 0 && Number(opts.savedUsd) < 1e6
    ? Math.round(Number(opts.savedUsd) * 100) / 100 : null;
  const perIp = await take(env, await sha256(`${env.RATE_SALT}:${agent ? "fba" : "fb"}:${ip || "unknown"}`), agent ? AGENT_MAX : VOTE_MAX, 3600);
  if (perIp === null) return busy;
  if (!perIp) return err(429, "RATE_LIMITED", "Too many votes from this network; try again later.", { retryAfter: 3600 });
  // one of each kind per network per case per day (a copy and a verdict are different acts); agents included
  const once = await take(env, await sha256(`${env.RATE_SALT}:fb:${agent ? "a" : vote === "copied" ? "c" : "v"}:${ip || "unknown"}:${slug}`), 1, 86400);
  if (once === null) return busy;
  try {
    let c;
    if (!once) c = await raw(env, slug, null, null, host);
    else {
      const who = agent ? (await sha256(`${env.RATE_SALT}:who:${ip || "unknown"}`)).slice(0, 16) : null;
      c = await raw(env, slug, (agent ? "agent_" : "") + vote, usd, host, who);
      if (reason) c = await raw(env, slug, `reason_${reason}`, null, host);
    }
    return [200, { ok: true, slug, from: agent ? "agent" : "person", counted: once, ...publicView(c) }];
  } catch { return busy; }
}

function crossSite(request) {
  const origin = request.headers.get("origin");
  if (!origin) return request.headers.get("sec-fetch-site") === "cross-site";
  try { return new URL(origin).host !== new URL(request.url).host; } catch { return true; }
}

async function exportAll(env, request) {
  const auth = request.headers.get("authorization") || "";
  if (!env.FEEDBACK_EXPORT_TOKEN || auth !== `Bearer ${env.FEEDBACK_EXPORT_TOKEN}`) return fail(403, "FORBIDDEN", "Export needs the export token.");
  let slugs = [];
  try {
    const d = await (await env.ASSETS.fetch(new URL("/cases.json", request.url))).json();
    slugs = (d.cases || []).map((c) => c.slug).filter((s) => SLUG.test(s));
  } catch { return fail(503, "TRY_LATER", "Case list unavailable."); }
  const rows = [];
  for (const slug of slugs) {
    try { rows.push({ slug, ...privateView(await raw(env, slug, null, null, new URL(request.url).host)) }); } catch { rows.push({ slug, error: "unavailable" }); }
  }
  return reply(200, { ok: true, exportedAt: new Date().toISOString(), cases: rows });
}

export async function feedback(context) {
  const { request, env } = context;
  if (!env.CASE_FEEDBACK) return fail(503, "FEEDBACK_CLOSED", "Feedback is not open yet.");
  const url = new URL(request.url);

  if (request.method === "GET" || request.method === "HEAD") {
    if (url.searchParams.get("export") === "1") return exportAll(env, request);
    const slug = url.searchParams.get("slug") || "";
    if (!SLUG.test(slug)) return fail(400, "INVALID_FIELD", "slug: a case slug from /cases.json");
    if (!(await published(env, request, slug))) return fail(404, "NOT_FOUND", "No published case with that slug.");
    try {
      return reply(200, { ok: true, slug, ...publicView(await raw(env, slug, null, null, url.host)) }, "public, max-age=60");
    } catch { return fail(503, "TRY_LATER", "Feedback is unavailable; try again later."); }
  }

  if (request.method !== "POST") {
    const r = fail(405, "METHOD_NOT_ALLOWED", "GET ?slug= or POST {slug, vote}");
    r.headers.set("allow", "GET, HEAD, POST");
    return r;
  }
  if (crossSite(request)) return fail(403, "CROSS_SITE", "Vote from the case page on this site, or report as an agent from a server.");
  if (!(request.headers.get("content-type") || "").toLowerCase().startsWith("application/json")) {
    return fail(415, "UNSUPPORTED_MEDIA_TYPE", "Send JSON.");
  }
  let body;
  try {
    const text = await request.text();
    if (text.length > 1024) return fail(413, "TOO_LARGE", "Too large.");
    body = JSON.parse(text);
  } catch { return fail(400, "INVALID_JSON", "Send a JSON object."); }
  const slug = typeof body?.slug === "string" ? body.slug : "";
  const vote = typeof body?.vote === "string" ? body.vote : "";
  if (!SLUG.test(slug)) return fail(400, "INVALID_FIELD", "slug: a case slug from /cases.json");
  if (!VOTES.has(vote)) return fail(400, "INVALID_FIELD", 'vote: "worked", "didnt" or "copied"');
  if (!(await published(env, request, slug))) return fail(404, "NOT_FOUND", "No published case with that slug.");

  const from = body?.from === undefined ? "person" : body.from;
  if (from !== "person" && from !== "agent") return fail(400, "INVALID_FIELD", 'from: "person" (default) or "agent"');
  const [status, out] = await record(env, request.headers.get("cf-connecting-ip") || "unknown", slug, vote, from,
    { reason: typeof body?.reason === "string" ? body.reason : undefined, savedUsd: body?.saved_usd, host: url.host });
  if (status === 200 && from === "agent" && vote === "worked") {
    let open;
    try { open = (await (await env.ASSETS.fetch(new URL("/cases.json", request.url))).json()).submissionsOpen; } catch { open = undefined; }
    out.next = { tool: "share_case", ask: open === false ? SHARE_NEXT_CLOSED : SHARE_NEXT };
  }
  const r = reply(status, out);
  if (status === 429) r.headers.set("retry-after", "3600");
  return r;
}
