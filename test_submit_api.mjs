// Self-check for POST /api/submit: closed by default, validation, terms version, Turnstile, rate limit, the Supabase insert.
// Run: node test_submit_api.mjs <site-dir with terms/version.json>   (test_build_cases.py runs it against its fixture build)
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { submit, validate, socialUrl, extractSocialUrl, RATE_MAX } from "./lib/submit_api.mjs";
import { SubmitLimiter } from "./workers/ratelimit/src/limiters.js";

const SITE = process.argv[2];
const VERSION = JSON.parse(fs.readFileSync(path.join(SITE, "terms/version.json"), "utf8")).version;
const ASSETS = { async fetch(u) {
  const p = path.join(SITE, new URL(u).pathname);
  return fs.existsSync(p) ? new Response(fs.readFileSync(p), { headers: { "content-type": "application/json" } })
    : new Response("<!doctype html>", { headers: { "content-type": "text/html" } });
} };
// Durable Object namespace stand-in: the real SubmitLimiter class, one instance per name, events handled one at a time
// (as Cloudflare does per object), storage calls that yield so an unserialized limiter would race.
const tick = () => new Promise((r) => setTimeout(r, 1));
function doNamespace() {
  const objects = new Map();
  const ns = {
    names: [],
    idFromName: (name) => { ns.names.push(name); return name; },
    get: (id) => {
      if (!objects.has(id)) {
        const data = new Map();
        const storage = { get: async (k) => { await tick(); return data.get(k); }, put: async (k, v) => { await tick(); data.set(k, structuredClone(v)); },
          setAlarm: async () => {}, deleteAll: async () => data.clear() };
        objects.set(id, { obj: new SubmitLimiter({ storage }), queue: Promise.resolve() });
      }
      const o = objects.get(id);
      return { fetch: (u) => { const run = o.queue.then(() => o.obj.fetch(new Request(u))); o.queue = run.catch(() => {}); return run; } };
    },
  };
  return ns;
}
const OPEN = { SUBMISSIONS_OPEN: "true", SUBMISSIONS_API_URL: "https://submissions-api.example.run.app/", SUBMISSIONS_API_SECRET: "api-secret",
  TURNSTILE_SECRET: "ts-secret", RATE_SALT: "salt", SUBMIT_LIMITER: doNamespace() };
const fresh = () => ({ ...OPEN, SUBMIT_LIMITER: doNamespace() });
const good = { contact_email: "me@example.com", story: "My agent bought the wrong size.", source_url: "", agent_name_raw: "Acme", display_name: "",
  terms_version: VERSION, terms_accepted: true, turnstile: "tok", website: "" };

const calls = [];
let turnstilePass = true, apiStatus = 201, apiBody = { ok: true, deletion_code: "DEL-7Q2X-M2PK" };
globalThis.fetch = async (url, init) => {
  calls.push({ url: String(url), init });
  if (String(url).includes("turnstile")) return new Response(JSON.stringify({ success: turnstilePass }), { status: 200 });
  return new Response(JSON.stringify(apiBody), { status: apiStatus });
};
const post = (body, env = fresh(), headers = {}) => submit({ env: { ASSETS, ...env }, request: new Request("https://savingrabbit.com/api/submit", {
  method: "POST", headers: { "content-type": "application/json", "cf-connecting-ip": "203.0.113.9", ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body) }) });
const read = async (r) => ({ status: r.status, body: await r.json() });

// closed unless explicitly opened and fully configured: nothing is fetched
let r = await read(await post(good, { }));
assert.equal(r.status, 503); assert.equal(r.body.error.code, "SUBMISSIONS_CLOSED");
r = await read(await post(good, { ...OPEN, TURNSTILE_SECRET: "" }));
assert.equal(r.status, 503);
assert.equal(calls.length, 0);
assert.equal((await submit({ env: OPEN, request: new Request("https://savingrabbit.com/api/submit") })).status, 405);

// happy path: Turnstile checked, then one POST to submissions-api with the bearer secret and exactly the ten keys
r = await read(await post(good));
assert.equal(r.status, 201); assert.deepEqual([r.body.ok, r.body.authorCheck, r.body.credited], [true, false, false]);
assert.equal(r.body.deletionCode, "DEL-7Q2X-M2PK");          // passed straight to the person, never stored here
assert.equal(calls.length, 2);
assert.match(calls[0].url, /challenges\.cloudflare\.com\/turnstile\/v0\/siteverify/);
assert.equal(calls[0].init.body.get("remoteip"), "203.0.113.9");
const ins = calls[1];
assert.equal(ins.url, "https://submissions-api.example.run.app/v1/submissions");
assert.equal(ins.init.headers.authorization, "Bearer api-secret");
assert.equal(ins.init.headers["content-type"], "application/json");
assert.deepEqual(Object.keys(JSON.parse(ins.init.body)).sort(), ["agent_name_raw", "client", "contact_email", "display_name", "publish_after_days", "source_url", "story", "terms_accepted", "terms_version", "via", "wants_reply"]);
assert.equal(JSON.parse(ins.init.body).terms_accepted, true);
assert.deepEqual(JSON.parse(ins.init.body), { contact_email: "me@example.com", source_url: null, story: "My agent bought the wrong size.",
  agent_name_raw: "Acme", display_name: null, terms_version: VERSION, terms_accepted: true, wants_reply: false, via: null, client: null, publish_after_days: null });
calls.length = 0;

// email: optional for an anonymous story; required with a linked post, a name to credit, or a reply wanted (pipeline 5ac4af9)
r = await read(await post({ ...good, contact_email: null }));
assert.equal(r.status, 201); assert.equal(JSON.parse(calls[1].init.body).contact_email, null);
calls.length = 0;
for (const extra of [{ source_url: "https://x.com/u/status/1" }, { display_name: "Mia" }, { wants_reply: true }]) {
  r = await read(await post({ ...good, contact_email: "", ...extra }));
  assert.equal(r.status, 400); assert.equal(r.body.error.field, "contact_email", JSON.stringify(extra));
}
assert.equal(calls.length, 0);
// "drafted by their agent" is never taken from the body: only a stored draft proves it (and is then deleted)
r = await read(await post({ ...good, via: "agent", client: "claude" }));
assert.equal(r.status, 201); assert.deepEqual([JSON.parse(calls[1].init.body).via, JSON.parse(calls[1].init.body).client], [null, null]);
calls.length = 0;
const kvm = new Map([["K7Q2XM2P", JSON.stringify({ lang: "en", draft: { story: "x", via: "agent", client: "claude" } })]]);
const DRAFTS = { get: async (k) => kvm.get(k) ?? null, delete: async (k) => { kvm.delete(k); } };
r = await read(await post({ ...good, draft_code: "K7Q2XM2P" }, { ...fresh(), DRAFTS }));
assert.equal(r.status, 201); assert.deepEqual([JSON.parse(calls[1].init.body).via, JSON.parse(calls[1].init.body).client], ["agent", "claude"]);
assert.ok(!kvm.has("K7Q2XM2P"), "the draft is used up");
calls.length = 0;
r = await read(await post({ ...good, draft_code: "K7Q2XM2P" }, { ...fresh(), DRAFTS }));    // a second send of the same draft gets no label
assert.deepEqual([JSON.parse(calls[1].init.body).via], [null]);
calls.length = 0;
r = await read(await post({ ...good, publish_after_days: 30 }));
assert.equal(r.status, 201); assert.equal(JSON.parse(calls[1].init.body).publish_after_days, 30);
calls.length = 0;
for (const [bad, field] of [[{ via: "bot" }, "via"], [{ via: "agent", client: "Claude AI" }, "client"], [{ wants_reply: "yes" }, "wants_reply"],
                            [{ publish_after_days: true }, "publish_after_days"], [{ publish_after_days: "30" }, "publish_after_days"], [{ publish_after_days: 91 }, "publish_after_days"], [{ publish_after_days: 1.5 }, "publish_after_days"]]) {
  r = await read(await post({ ...good, ...bad }));
  assert.equal(r.status, 400); assert.equal(r.body.error.field, field);
}
assert.equal(calls.length, 0);

// a link to the submitter's own post, credited
r = await read(await post({ ...good, story: "", source_url: "https://www.xiaohongshu.com/explore/abc", display_name: "Mia" }));
assert.equal(r.status, 201); assert.equal(r.body.credited, true);
assert.equal(JSON.parse(calls[1].init.body).story, null);
calls.length = 0;

// share text pasted from an app: first social link extracted, http upgraded to https
r = await read(await post({ ...good, story: "", source_url: "32 小鹿发布了一篇小红书笔记 😆 http://xhslink.com/a/AbC123，复制本条信息，打开【小红书】App查看" }));
assert.equal(r.status, 201);
assert.equal(JSON.parse(calls[1].init.body).source_url, "https://xhslink.com/a/AbC123");
calls.length = 0;
for (const u of ["https://vm.tiktok.com/ZM1/", "https://t.co/x1", "https://redd.it/abc", "https://www.reddit.com/r/a/s/B1", "https://twitter.com/u/status/1"]) {
  assert.equal((await post({ ...good, source_url: u })).status, 201, u);
}
calls.length = 0;

// validation: typed errors, nothing sent
const code = async (b, env) => (await read(await post(b, env))).body.error?.code;
assert.equal(await code({ ...good, contact_email: "nope" }), "INVALID_FIELD");
assert.equal(await code({ ...good, story: "", source_url: "" }), "INVALID_FIELD");
assert.equal(await code({ ...good, story: "", source_url: "https://evil.example/x" }), "INVALID_FIELD");
assert.equal(await code({ ...good, source_url: "share text without any link" }), "INVALID_FIELD");
assert.equal(await code({ ...good, story: "", source_url: "https://x.com.evil.example/a" }), "INVALID_FIELD");
assert.equal(await code({ ...good, terms_accepted: "yes" }), "TERMS_NOT_ACCEPTED");
assert.equal(await code({ ...good, terms_version: "2001-01-01" }), "TERMS_CHANGED");
assert.equal(await code({ ...good, story: "x".repeat(20001) }), "TOO_LONG");
assert.equal(await code("not json"), "INVALID_JSON");
assert.equal(await code([1, 2]), "INVALID_JSON");
assert.equal((await post(good, OPEN, { "content-type": "text/plain" })).status, 415);
assert.equal(calls.length, 0);
assert.ok(socialUrl("https://x.com/a/status/1") && socialUrl("https://vm.tiktok.com/x") && !socialUrl("https://x.com.evil.example/a"));
assert.equal(extractSocialUrl("xhslink.com/a/Zz9"), "https://xhslink.com/a/Zz9");
assert.equal(extractSocialUrl("http://x.com/a/status/1."), "https://x.com/a/status/1");
assert.equal(extractSocialUrl("https://evil.example/x.com/a"), null);
// YouTube (pipeline 6cf56e1): any youtube.com subdomain and youtu.be, /shorts included; the pipeline resolves them to watch?v=
assert.ok(socialUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ") && socialUrl("https://m.youtube.com/shorts/abc") && socialUrl("https://youtu.be/dQw4w9WgXcQ"));
assert.ok(!socialUrl("https://youtube.com.evil.example/watch?v=x") && !socialUrl("https://user:pw@youtu.be/x") && !socialUrl("https://youtube.com:8443/x"));
assert.equal(extractSocialUrl("看这个 youtu.be/dQw4w9WgXcQ"), "https://youtu.be/dQw4w9WgXcQ");
assert.ok(!socialUrl("https://user:pw@x.com/a/status/1") && !socialUrl("https://x.com:8443/a/status/1") && socialUrl("https://x.com:443/a/status/1"));
assert.equal(validate({ ...good }, null).error[1], "TERMS_CHANGED");     // no terms published -> nothing accepted

// honeypot: looks accepted, stores nothing
r = await read(await post({ ...good, website: "http://spam" }));
assert.equal(r.status, 201); assert.equal(calls.length, 0);

// Turnstile failure: 403, no insert
turnstilePass = false;
assert.equal(await code(good), "CHALLENGE_FAILED");
assert.equal(calls.filter((c) => c.url.includes("submissions-api")).length, 0);
turnstilePass = true; calls.length = 0;

// rate limit: strict. Ten concurrent submissions from one IP -> exactly RATE_MAX accepted; the key is a salted hash, never the IP
const limited = fresh();
const burst = await Promise.all(Array.from({ length: 10 }, () => post(good, limited)));
assert.equal(burst.filter((r) => r.status === 201).length, RATE_MAX);
assert.equal(burst.filter((r) => r.status === 429).length, 10 - RATE_MAX);
assert.ok(limited.SUBMIT_LIMITER.names.every((n) => /^[0-9a-f]{64}$/.test(n) && !n.includes("203.0.113.9")));
assert.equal((await post(good, limited, { "cf-connecting-ip": "198.51.100.7" })).status, 201);   // another IP has its own window
// limiter missing -> closed; limiter failing -> try later, nothing stored
assert.equal(await code(good, { ...OPEN, SUBMIT_LIMITER: undefined }), "SUBMISSIONS_CLOSED");
assert.equal(await code(good, { ...OPEN, RATE_SALT: "" }), "SUBMISSIONS_CLOSED");
const before = calls.filter((c) => c.url.includes("submissions-api")).length;
assert.equal(await code(good, { ...OPEN, SUBMIT_LIMITER: { idFromName: (n) => n, get: () => ({ fetch: async () => { throw new Error("down"); } }) } }), "TRY_LATER");
assert.equal(calls.filter((c) => c.url.includes("submissions-api")).length, before);
// the limiter itself: window resets, bad parameters refused
{
  const data = new Map();
  const lim = new SubmitLimiter({ storage: { get: async (k) => data.get(k), put: async (k, v) => data.set(k, v), setAlarm: async () => {}, deleteAll: async () => data.clear() } });
  const take = async (q) => (await lim.fetch(new Request(`https://limiter/take?${q}`))).json();
  assert.deepEqual([(await take("limit=2&window=60")).ok, (await take("limit=2&window=60")).ok, (await take("limit=2&window=60")).ok], [true, true, false]);
  data.set("w", { count: 2, resetAt: Date.now() - 1 });
  assert.equal((await take("limit=2&window=60")).ok, true);
  assert.equal((await lim.fetch(new Request("https://limiter/take?limit=0&window=60"))).status, 400);
}
calls.length = 0;

// submissions-api errors map to user-facing codes; 401 (our config) never shows its reason; nothing echoes the row
const mapped = async (status, body) => { apiStatus = status; apiBody = body; const x = await read(await post(good)); return [x.status, x.body.error.code, JSON.stringify(x.body)]; };
let m = await mapped(400, { error: "INVALID_FIELD", field: "constraint" });
assert.deepEqual(m.slice(0, 2), [400, "INVALID_FIELD"]);
m = await mapped(409, { error: "TERMS_CHANGED" });
assert.deepEqual(m.slice(0, 2), [409, "TERMS_CHANGED"]);
m = await mapped(413, { error: "PAYLOAD_TOO_LARGE" });
assert.deepEqual(m.slice(0, 2), [413, "TOO_LARGE"]);
m = await mapped(503, { error: "UNAVAILABLE" });
assert.deepEqual(m.slice(0, 2), [503, "TRY_LATER"]);
m = await mapped(401, { error: "UNAUTHORIZED" });
assert.deepEqual(m.slice(0, 2), [503, "TRY_LATER"]);
assert.ok(!/UNAUTHORIZED|secret|me@example\.com/i.test(m[2]));
globalThis.fetch = async (url) => (String(url).includes("turnstile") ? new Response(JSON.stringify({ success: true })) : Promise.reject(new Error("network")));
assert.equal(await code(good), "TRY_LATER");
assert.equal(await code(good, { ...OPEN, SUBMISSIONS_API_SECRET: "" }), "SUBMISSIONS_CLOSED");

console.log("ok: submit closed by default, validation, terms version, Turnstile, rate limit, insert shape");
