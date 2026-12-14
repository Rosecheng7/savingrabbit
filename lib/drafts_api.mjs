// Short draft links: an agent stores the user's checked draft and hands them savingrabbit.com/s/<code>, a link that survives a
// text message, WhatsApp, an X DM or being read aloud (the long /cases/submit/#draft=... form can run to tens of thousands
// of characters). Who submits does not change: /s/<code> opens the form filled in; the person reads it, agrees to the
// terms and sends it.
//
//   POST /api/v1/drafts  {story, source_url, agent_name_raw, display_name, lang}  (never an email)  -> 201 share answer + url, code
//   GET  /s/<code>       -> 302 /cases/submit/#draft=...   (unknown or expired: /cases/submit/#expired)
//
// Same checks as share_case (lib/cases_api.mjs checkShare: lengths, the user's own post, no personal details). Stored in KV
// (binding DRAFTS) for DRAFT_DAYS; 30 drafts an hour per salted IP through SubmitLimiter (agent platforms share outgoing IPs).
// Without DRAFTS, POST answers 503 and share_case falls back to the long link.

import { checkShare, shareAnswer } from "./cases_api.mjs";

export const DRAFT_DAYS = 7;
const DRAFT_MAX = 30;
// 32 symbols without 0/O and 1/I: byte % 32 is unbiased, and a code read aloud survives
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
export const CODE = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/;
const SITE = "https://savingrabbit.com";

const json = (status, body, extra = {}) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra } });

export function newCode() {
  const b = crypto.getRandomValues(new Uint8Array(8));
  return [...b].map((x) => ALPHABET[x % 32]).join("");
}

async function sha256(text) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** The client family from an MCP or HTTP user agent; only the family is ever stored. */
export function clientFamily(ua) {
  const s = String(ua || "").toLowerCase();
  for (const [k, re] of [["claude", /claude|anthropic/], ["chatgpt", /chatgpt|openai/], ["gemini", /gemini|google/], ["grok", /grok|xai/], ["meta", /meta|muse|whatsapp/]]) {
    if (re.test(s)) return k;
  }
  return "other";
}

/**
 * Check, store and answer. -> {status, body}. env needs DRAFTS (KV), SUBMIT_LIMITER and RATE_SALT; submissionsOpen as known
 * from /cases.json (undefined when unknown). origin: the host to build the short link on (the preview uses its own).
 */
export async function storeDraft(env, args, { ip, ua, origin = SITE, submissionsOpen } = {}) {
  if (!env.DRAFTS || !env.SUBMIT_LIMITER || !env.RATE_SALT) return { status: 503, body: { ok: false, error: { code: "DRAFTS_CLOSED", message: "Short draft links are not available; use share_case's long link." } } };
  const r = checkShare(args);
  if (r.status) return r;
  try {
    const stub = env.SUBMIT_LIMITER.get(env.SUBMIT_LIMITER.idFromName(await sha256(`${env.RATE_SALT}:draft:${ip || "unknown"}`)));
    const lim = await stub.fetch(`https://limiter/take?limit=${DRAFT_MAX}&window=3600`);
    if (!lim.ok) throw new Error("limiter");
    if (!(await lim.json()).ok) return { status: 429, body: { ok: false, error: { code: "RATE_LIMITED", message: `at most ${DRAFT_MAX} drafts an hour; try again later`, retryAfter: 3600 } } };
    let code = newCode();
    for (let i = 0; i < 3 && (await env.DRAFTS.get(code)) !== null; i++) code = newCode();
    const d = { ...r.d, via: "agent", client: clientFamily(ua) };
    await env.DRAFTS.put(code, JSON.stringify({ lang: r.lang, draft: d }), { expirationTtl: DRAFT_DAYS * 86400 });
    return shareAnswer(d, r.lang, submissionsOpen, { url: `${origin}/s/${code}`, code, days: DRAFT_DAYS });
  } catch {
    return { status: 503, body: { ok: false, error: { code: "TRY_LATER", message: "Short draft links are unavailable; use share_case's long link." } } };
  }
}

async function submissionsOpen(env, request) {
  try { return (await (await env.ASSETS.fetch(new URL("/cases.json", request.url))).json()).submissionsOpen; } catch { return undefined; }
}

function b64url(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** POST /api/v1/drafts */
export async function drafts(context) {
  const { request, env } = context;
  if (request.method !== "POST") return json(405, { ok: false, error: { code: "METHOD_NOT_ALLOWED", message: "POST JSON" } }, { allow: "POST" });
  let args;
  try {
    const text = await request.text();
    if (text.length > 64 * 1024) return json(413, { ok: false, error: { code: "TOO_LARGE", message: "Too large." } });
    args = JSON.parse(text);
    if (!args || typeof args !== "object" || Array.isArray(args)) throw new Error();
  } catch { return json(400, { ok: false, error: { code: "INVALID_JSON", message: "Send a JSON object." } }); }
  const r = await storeDraft(env, args, { ip: request.headers.get("cf-connecting-ip"), ua: request.headers.get("user-agent"),
                                         origin: new URL(request.url).origin, submissionsOpen: await submissionsOpen(env, request) });
  return json(r.status, r.body, r.status === 429 ? { "retry-after": "3600" } : {});
}

/** GET /s/<code>: to the filled-in form; unknown or expired codes to the form with a note. */
export async function shortLink(context) {
  const { request, env, params } = context;
  const code = String((params && params.code) || "").toUpperCase();
  const to = (path) => new Response(null, { status: 302, headers: { location: path, "referrer-policy": "no-referrer", "cache-control": "no-store" } });
  if (!env.DRAFTS || !CODE.test(code)) return to("/cases/submit/#expired");
  let v = null;
  try { v = JSON.parse((await env.DRAFTS.get(code)) || "null"); } catch { v = null; }
  if (!v || !v.draft) return to("/cases/submit/#expired");
  // the code rides along so the submission can prove it came from this draft (via/client are read back here, not trusted)
  return to(`${v.lang === "zh" ? "/zh" : ""}/cases/submit/#draft=${b64url(JSON.stringify({ ...v.draft, code }))}`);
}
