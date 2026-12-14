// Helpers shared by the agent accounts (lib/agents_api.mjs) and owner accounts (lib/owners_api.mjs).

export const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";   // 32 symbols: byte % 32 is unbiased; no 0/O, 1/I
export const now = () => new Date().toISOString().replace(/\.\d+Z$/, "Z");
export const day = () => new Date().toISOString().slice(0, 10);
export const rand = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => ALPHABET[x % 32]).join("");
export const daysOld = (iso) => (Date.now() - Date.parse(iso)) / 864e5;
export const ip = (request) => request.headers.get("cf-connecting-ip") || "unknown";

export async function sha256(text) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const json = (status, body, extra = {}) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "access-control-allow-origin": "*",
                     "access-control-allow-headers": "content-type, authorization", ...extra } });
export const fail = (status, code, message, extra = {}) => json(status, { ok: false, error: { code, message, ...extra } },
  status === 429 ? { "retry-after": String(extra.retryAfter || 3600) } : {});

/** One step of a SubmitLimiter window: true (allowed), false (over the limit) or null (limiter unavailable). */
export async function take(env, key, limit, windowS) {
  try {
    const stub = env.SUBMIT_LIMITER.get(env.SUBMIT_LIMITER.idFromName(await sha256(`${env.RATE_SALT}:${key}`)));
    const r = await stub.fetch(`https://limiter/take?limit=${limit}&window=${windowS}`);
    return r.ok ? Boolean((await r.json()).ok) : null;
  } catch { return null; }
}

export async function body(request) {
  const text = await request.text();
  if (text.length > 64 * 1024) throw Object.assign(new Error(), { code: "TOO_LARGE" });
  const v = JSON.parse(text || "{}");
  if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error();
  return v;
}

export async function casesOf(env, request) {
  try {
    const r = await env.ASSETS.fetch(new URL("/cases.json", request.url));
    return r.ok ? await r.json() : null;
  } catch { return null; }
}
