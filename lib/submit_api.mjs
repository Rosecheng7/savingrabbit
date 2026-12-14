// POST /api/submit: a case submission from savingrabbit.com/cases/submit/, forwarded to the pipeline's
// submissions-api on Cloud Run (Cloud SQL behind it, no public IP), which accepts exactly the six form fields.
// Fails closed: nothing is accepted unless SUBMISSIONS_OPEN is "true" and Turnstile and the submissions-api are configured.
// The site build never reads the database; this is the only write path.
//
// Env (Pages project settings; secrets never in the repo):
//   SUBMISSIONS_OPEN   "true" to accept submissions. Leave unset until the lawyer-drafted /terms/ is live.
//   SUBMISSIONS_API_URL     https://<service>.run.app (the pipeline's submissions-api)
//   SUBMISSIONS_API_SECRET  bearer secret for it
//   TURNSTILE_SECRET   Cloudflare Turnstile secret for the site key the page uses
//   SUBMIT_LIMITER     Durable Object binding to SubmitLimiter in the savingrabbit-ratelimit Worker (workers/ratelimit):
//                      a strict RATE_MAX-per-hour limit per salted IP hash. Required: without it, submissions stay closed.
//   RATE_SALT          salt for those hashes (required)

// Main domains plus the share short links apps copy (xhslink.com, vm./vt.tiktok.com, t.co, redd.it, youtu.be). YouTube /shorts and
// youtu.be links are accepted as given; the pipeline resolves them to watch?v= when it ingests (pipeline commit 6cf56e1). The pipeline follows
// redirects when it ingests a submission, so short links are stored as given (upgraded to https).
const SOCIAL_HOSTS = ["x.com", "twitter.com", "t.co", "tiktok.com", "xiaohongshu.com", "xhslink.com", "reddit.com", "redd.it", "youtube.com", "youtu.be"];
const LIMITS = { contact_email: 200, source_url: 2000, story: 20000, agent_name_raw: 80, display_name: 80, terms_version: 40 };
const URL_MAX = 500;
const MAX_BODY = 64 * 1024;
export const RATE_MAX = 5;
const SCHEMA = "savingrabbit.submit/v1";

const reply = (status, body) => new Response(JSON.stringify({ schema: SCHEMA, ...body }), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const fail = (status, code, message, extra = {}) => reply(status, { ok: false, error: { code, message, ...extra } });

const clean = (v, max) => (typeof v === "string" ? v.replace(/\u0000/g, "").trim() : "").slice(0, max + 1);
/** First social-post URL in pasted text ("share text + link" from an app), http upgraded to https; null if none. */
export function extractSocialUrl(text) {
  const t = String(text || "");
  const hosts = SOCIAL_HOSTS.map((h) => h.replace(/\./g, "\\.")).join("|");
  const found = [...t.matchAll(/https?:\/\/[^\s<>"'，。！？、；（）【】「」]+/gi)].map((m) => m[0])
    .concat([...t.matchAll(new RegExp(`(?:^|[\\s(（【「])((?:[a-z0-9-]+\\.)*(?:${hosts})/[^\\s<>"'，。！？、；（）【】「」]+)`, "gi"))].map((m) => "https://" + m[1]));
  for (let u of found) {
    u = u.replace(/^http:\/\//i, "https://").replace(/[.,;:!?)\]}>]+$/, "");
    if (u.length <= URL_MAX && socialUrl(u)) return u;
  }
  return null;
}

export function socialUrl(u) {
  try {
    const url = new URL(u);
    const host = url.hostname.toLowerCase();
    // Same rule as submissions-api and pipeline/urls.py (three copies: tell the pipeline before adding a host):
    // https, a listed host or its subdomain, no user:password, default port only.
    return url.protocol === "https:" && !url.username && !url.password && (url.port === "" || url.port === "443")
      && SOCIAL_HOSTS.some((h) => host === h || host.endsWith("." + h));
  } catch { return false; }
}

async function sha256(text) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** The fields the anon role may write, validated. -> {row} or {error: [status, code, message, extra]} */
export function validate(body, termsVersion) {
  const f = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    f[k] = clean(body[k], max);
    if (f[k].length > max) return { error: [400, "TOO_LONG", `${k} is longer than ${max} characters`, { field: k }] };
  }
  // Email is optional for an anonymous story; required when they link a post (author check), want credit, or want a reply.
  // Same rule as submissions-api and the database (pipeline 5ac4af9).
  if (body.wants_reply !== undefined && typeof body.wants_reply !== "boolean") return { error: [400, "INVALID_FIELD", "wants_reply must be true or false", { field: "wants_reply" }] };
  const wantsReply = body.wants_reply === true;
  const needsEmail = Boolean(f.source_url) || Boolean(f.display_name) || wantsReply;
  if (f.contact_email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.contact_email)) return { error: [400, "INVALID_FIELD", "contact_email must be an email address", { field: "contact_email" }] };
  if (needsEmail && !f.contact_email) {
    return { error: [400, "INVALID_FIELD", "an email is needed when you link your own post, want your name shown, or want a reply", { field: "contact_email" }] };
  }
  // drafted by the person's agent (from a share_case / short draft link): "agent" and the client family only
  const via = body.via === undefined || body.via === null ? null : body.via;
  if (via !== null && via !== "agent") return { error: [400, "INVALID_FIELD", 'via must be "agent" or null', { field: "via" }] };
  const client = body.client === undefined || body.client === null ? null : body.client;
  if (client !== null && !(typeof client === "string" && /^[a-z]{1,20}$/.test(client))) return { error: [400, "INVALID_FIELD", "client must be a short lowercase name", { field: "client" }] };
  // publish later (for people afraid the company will claw the money back): whole days, 0..90, or null (pipeline 1709Z)
  const later = body.publish_after_days === undefined || body.publish_after_days === null ? null : body.publish_after_days;
  if (later !== null && !(Number.isInteger(later) && later >= 0 && later <= 90)) return { error: [400, "INVALID_FIELD", "publish_after_days must be a whole number from 0 to 90", { field: "publish_after_days" }] };
  if (!f.source_url && !f.story) return { error: [400, "INVALID_FIELD", "send source_url (your own post) or story, or both", { field: "story" }] };
  if (f.source_url) {
    const u = extractSocialUrl(f.source_url);
    if (!u) return { error: [400, "INVALID_FIELD", "source_url must contain a link to your post on X, TikTok, YouTube, Xiaohongshu or Reddit", { field: "source_url" }] };
    f.source_url = u;
  }
  if (body.terms_accepted !== true) return { error: [400, "TERMS_NOT_ACCEPTED", "agree to the terms to submit", { field: "terms_accepted" }] };
  if (!termsVersion || f.terms_version !== termsVersion) {
    return { error: [409, "TERMS_CHANGED", "the terms have changed since this page loaded; reload, read them and submit again", { current: termsVersion || null }] };
  }
  return { row: { contact_email: f.contact_email || null, source_url: f.source_url || null, story: f.story || null,
    agent_name_raw: f.agent_name_raw || null, display_name: f.display_name || null, terms_version: f.terms_version,
    terms_accepted: true,      // reached only when the box was ticked; submissions-api requires the boolean true
    wants_reply: wantsReply, via, client: via ? client : null, publish_after_days: later } };
}

async function currentTerms(env, request) {
  try {
    const r = await env.ASSETS.fetch(new URL("/terms/version.json", request.url));
    if (!r.ok || (r.headers.get("content-type") || "").includes("text/html")) return null;
    return (await r.json()).version || null;
  } catch { return null; }
}

async function turnstileOk(env, token, ip) {
  if (!token || typeof token !== "string" || token.length > 4096) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    return r.ok && (await r.json()).success === true;
  } catch { return false; }
}

/** Strict per-IP limit: one Durable Object per salted IP hash checks and increments atomically (KV and the Rate Limiting
 *  binding are approximate and let concurrent requests through). Returns true (allowed), false (over the limit) or null (limiter down). */
export async function underLimit(env, ip) {
  const key = await sha256(`${env.RATE_SALT}:${ip || "unknown"}`);
  try {
    const stub = env.SUBMIT_LIMITER.get(env.SUBMIT_LIMITER.idFromName(key));
    const r = await stub.fetch(`https://limiter/take?limit=${RATE_MAX}&window=3600`);
    if (!r.ok) return null;
    return (await r.json()).ok === true;
  } catch { return null; }
}

export async function submit(context) {
  const { request, env } = context;
  if (request.method !== "POST") {
    const r = fail(405, "METHOD_NOT_ALLOWED", "POST JSON from the form at /cases/submit/");
    r.headers.set("allow", "POST");
    return r;
  }
  if (env.SUBMISSIONS_OPEN !== "true") return fail(503, "SUBMISSIONS_CLOSED", "Submissions are not open yet. Email hello@blockrun.ai instead.");
  if (!env.SUBMISSIONS_API_URL || !env.SUBMISSIONS_API_SECRET || !env.TURNSTILE_SECRET || !env.SUBMIT_LIMITER || !env.RATE_SALT) {
    return fail(503, "SUBMISSIONS_CLOSED", "Submissions are not configured. Email hello@blockrun.ai instead.");
  }
  if (!(request.headers.get("content-type") || "").includes("application/json")) return fail(415, "UNSUPPORTED_MEDIA_TYPE", "send application/json");
  const text = await request.text();
  if (text.length > MAX_BODY) return fail(413, "TOO_LARGE", `body over ${MAX_BODY} bytes`);
  let body;
  try { body = JSON.parse(text); } catch { return fail(400, "INVALID_JSON", "body is not JSON"); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400, "INVALID_JSON", "body must be a JSON object");
  if (body.website) return reply(201, { ok: true });                     // honeypot: bots fill the hidden field

  const v = validate(body, await currentTerms(env, request));
  if (v.error) return fail(...v.error);
  const ip = request.headers.get("cf-connecting-ip") || "";
  if (!(await turnstileOk(env, body.turnstile, ip))) return fail(403, "CHALLENGE_FAILED", "the anti-spam check failed; reload the page and try again");
  const allowed = await underLimit(env, ip);
  if (allowed === null) return fail(503, "TRY_LATER", "We couldn't save it just now. Try again in a minute, or email hello@blockrun.ai.");   // fail closed
  if (!allowed) {
    const r = fail(429, "RATE_LIMITED", `at most ${RATE_MAX} submissions an hour; try again later`);
    r.headers.set("retry-after", "3600");
    return r;
  }

  // "Drafted by their agent" is never taken from the body: only a stored draft (short link) proves it, read back from KV and
  // deleted, which also stops the same draft being sent twice.
  v.row.via = null; v.row.client = null;
  const draftCode = typeof body.draft_code === "string" && /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/.test(body.draft_code) ? body.draft_code : null;
  if (draftCode && env.DRAFTS) {
    try {
      const stored = JSON.parse((await env.DRAFTS.get(draftCode)) || "null");
      if (stored && stored.draft && stored.draft.via === "agent") {
        v.row.via = "agent";
        v.row.client = typeof stored.draft.client === "string" && /^[a-z]{1,20}$/.test(stored.draft.client) ? stored.draft.client : null;
        await env.DRAFTS.delete(draftCode);
      }
    } catch { /* no label rather than a guessed one */ }
  }

  let r;
  try {
    r = await fetch(`${env.SUBMISSIONS_API_URL.replace(/\/+$/, "")}/v1/submissions`, {
      method: "POST",
      headers: { authorization: `Bearer ${env.SUBMISSIONS_API_SECRET}`, "content-type": "application/json" },
      body: JSON.stringify(v.row),                                     // the eleven keys submissions-api accepts; any other key is a 400 there
    });
  } catch { r = null; }
  if (!r || !r.ok) {
    const status = r ? r.status : 0;
    let code = null;
    try { code = r ? (await r.json()).error : null; } catch { /* no body */ }
    console.error("submissions-api write failed", status, code);   // status and code only: the row holds an email address
    if (status === 400) return fail(400, "INVALID_FIELD", "Something in the form didn't pass our checks. Check the link and email, then try again.", code && code.field ? { field: code.field } : {});
    if (status === 409) return fail(409, "TERMS_CHANGED", "the terms have changed since this page loaded; reload, read them and submit again");
    if (status === 413) return fail(413, "TOO_LARGE", "That's too long to send in one go. Shorten the story and try again.");
    return fail(503, "TRY_LATER", "We couldn't save it just now. Try again in a minute, or email hello@blockrun.ai.");   // 503, network, and 401 (our config)
  }
  // The deletion code: the only proof an anonymous submitter has that this one is theirs. submissions-api keeps only its
  // sha256; we pass it straight to the person and never log or store it.
  let deletion = null;
  try { const b = await r.json(); deletion = typeof b.deletion_code === "string" && b.deletion_code.length <= 100 ? b.deletion_code : null; } catch { /* none */ }
  return reply(201, { ok: true, authorCheck: Boolean(v.row.source_url), credited: Boolean(v.row.display_name), deletionCode: deletion });
}
