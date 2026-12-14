// /api/feedback: "worked for me too" / "didn't work for me" on a published case.
//   GET  /api/feedback?slug=<case>            -> {ok, slug, worked, didnt}
//   POST /api/feedback  {"slug": ..., "vote": "worked" | "didnt", "from": "person" | "agent"}  -> the new counts
//
// People vote on the case page (one vote per salted IP per case per day). Agents report after following a case's brief,
// through this endpoint with from=agent or the MCP tool report_outcome; their reports are counted apart (agentWorked,
// agentDidnt) and limited per IP only, because many users' agents share one vendor IP.
//
// Fails closed: with no CASE_FEEDBACK binding the endpoint answers 503 and the case page keeps the buttons hidden.
// Votes are anonymous counts. One vote per salted IP per case per day, and at most VOTE_MAX per IP per hour, both
// through the same SubmitLimiter Durable Object the submit form uses. Only slugs of published cases are accepted
// (the case's .json must exist in the build). Cross-site POSTs are refused.
//
// Env (Pages project settings):
//   CASE_FEEDBACK   Durable Object binding to CaseFeedback in the savingrabbit-ratelimit Worker (workers/ratelimit)
//   SUBMIT_LIMITER  Durable Object binding to SubmitLimiter (same Worker); required for votes
//   RATE_SALT       salt for the IP hashes; required for votes

const SCHEMA = "savingrabbit.feedback/v1";
export const VOTE_MAX = 30;
export const AGENT_MAX = 300;
const SLUG = /^[a-z0-9][a-z0-9-]{2,119}$/;
const VOTES = new Set(["worked", "didnt"]);

const reply = (status, body, cache = "no-store") => new Response(JSON.stringify({ schema: SCHEMA, ...body }), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache } });
const fail = (status, code, message) => reply(status, { ok: false, error: { code, message } });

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

async function counts(env, slug, vote) {
  const stub = env.CASE_FEEDBACK.get(env.CASE_FEEDBACK.idFromName(slug));
  const r = await stub.fetch(vote ? `https://feedback/vote?v=${vote}` : "https://feedback/", { method: vote ? "POST" : "GET" });
  if (!r.ok) throw new Error(`feedback ${r.status}`);
  const c = await r.json();
  return { worked: Number(c.worked) || 0, didnt: Number(c.didnt) || 0, agentWorked: Number(c.agent_worked) || 0, agentDidnt: Number(c.agent_didnt) || 0 };
}

/**
 * Count one vote. -> [status, body]. from "person": VOTE_MAX per IP per hour and one per IP per case per day (a repeat is
 * answered with the counts and counted: false). from "agent": AGENT_MAX per IP per hour, no per-case limit.
 */
export async function record(env, ip, slug, vote, from = "person") {
  if (!env.CASE_FEEDBACK || !env.SUBMIT_LIMITER || !env.RATE_SALT) return [503, { ok: false, error: { code: "FEEDBACK_CLOSED", message: "Feedback is not open yet." } }];
  const busy = [503, { ok: false, error: { code: "TRY_LATER", message: "Feedback is unavailable; try again later." } }];
  const agent = from === "agent";
  const perIp = await take(env, await sha256(`${env.RATE_SALT}:${agent ? "fba" : "fb"}:${ip || "unknown"}`), agent ? AGENT_MAX : VOTE_MAX, 3600);
  if (perIp === null) return busy;
  if (!perIp) return [429, { ok: false, error: { code: "RATE_LIMITED", message: "Too many votes from this network; try again later.", retryAfter: 3600 } }];
  const once = agent ? true : await take(env, await sha256(`${env.RATE_SALT}:fb:${ip || "unknown"}:${slug}`), 1, 86400);
  if (once === null) return busy;
  try {
    const c = await counts(env, slug, once ? (agent ? `agent_${vote}` : vote) : null);
    return [200, { ok: true, slug, from: agent ? "agent" : "person", counted: once, ...c }];
  } catch { return busy; }
}

function crossSite(request) {
  const origin = request.headers.get("origin");
  if (!origin) return request.headers.get("sec-fetch-site") === "cross-site";
  try { return new URL(origin).host !== new URL(request.url).host; } catch { return true; }
}

export async function feedback(context) {
  const { request, env } = context;
  if (!env.CASE_FEEDBACK) return fail(503, "FEEDBACK_CLOSED", "Feedback is not open yet.");
  const url = new URL(request.url);

  if (request.method === "GET" || request.method === "HEAD") {
    const slug = url.searchParams.get("slug") || "";
    if (!SLUG.test(slug)) return fail(400, "INVALID_FIELD", "slug: a case slug from /cases.json");
    if (!(await published(env, request, slug))) return fail(404, "NOT_FOUND", "No published case with that slug.");
    try {
      return reply(200, { ok: true, slug, ...(await counts(env, slug)) }, "public, max-age=60");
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
  if (!VOTES.has(vote)) return fail(400, "INVALID_FIELD", 'vote: "worked" or "didnt"');
  if (!(await published(env, request, slug))) return fail(404, "NOT_FOUND", "No published case with that slug.");

  const from = body?.from === undefined ? "person" : body.from;
  if (from !== "person" && from !== "agent") return fail(400, "INVALID_FIELD", 'from: "person" (default) or "agent"');
  const [status, out] = await record(env, request.headers.get("cf-connecting-ip") || "unknown", slug, vote, from);
  const r = reply(status, out);
  if (status === 429) r.headers.set("retry-after", "3600");
  return r;
}
