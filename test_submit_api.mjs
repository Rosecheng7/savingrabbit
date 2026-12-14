// Self-check for POST /api/submit: closed by default, validation, terms version, Turnstile, rate limit, the Supabase insert.
// Run: node test_submit_api.mjs <site-dir with terms/version.json>   (test_build_cases.py runs it against its fixture build)
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { submit, validate, socialUrl, extractSocialUrl, RATE_MAX } from "./lib/submit_api.mjs";

const SITE = process.argv[2];
const VERSION = JSON.parse(fs.readFileSync(path.join(SITE, "terms/version.json"), "utf8")).version;
const ASSETS = { async fetch(u) {
  const p = path.join(SITE, new URL(u).pathname);
  return fs.existsSync(p) ? new Response(fs.readFileSync(p), { headers: { "content-type": "application/json" } })
    : new Response("<!doctype html>", { headers: { "content-type": "text/html" } });
} };
const kv = () => { const m = new Map(); return { get: async (k) => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); }, m }; };
const OPEN = { SUBMISSIONS_OPEN: "true", SUBMISSIONS_API_URL: "https://submissions-api.example.run.app/", SUBMISSIONS_API_SECRET: "api-secret", TURNSTILE_SECRET: "ts-secret", RATE_SALT: "salt" };
const good = { contact_email: "me@example.com", story: "My agent bought the wrong size.", source_url: "", agent_name_raw: "Acme", display_name: "",
  terms_version: VERSION, terms_accepted: true, turnstile: "tok", website: "" };

const calls = [];
let turnstilePass = true, apiStatus = 201, apiBody = { ok: true };
globalThis.fetch = async (url, init) => {
  calls.push({ url: String(url), init });
  if (String(url).includes("turnstile")) return new Response(JSON.stringify({ success: turnstilePass }), { status: 200 });
  return new Response(JSON.stringify(apiBody), { status: apiStatus });
};
const post = (body, env = OPEN, headers = {}) => submit({ env: { ASSETS, ...env }, request: new Request("https://savingrabbit.com/api/submit", {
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

// happy path: Turnstile checked, then one POST to submissions-api with the bearer secret and exactly six keys
r = await read(await post(good));
assert.equal(r.status, 201); assert.deepEqual([r.body.ok, r.body.authorCheck, r.body.credited], [true, false, false]);
assert.equal(calls.length, 2);
assert.match(calls[0].url, /challenges\.cloudflare\.com\/turnstile\/v0\/siteverify/);
assert.equal(calls[0].init.body.get("remoteip"), "203.0.113.9");
const ins = calls[1];
assert.equal(ins.url, "https://submissions-api.example.run.app/v1/submissions");
assert.equal(ins.init.headers.authorization, "Bearer api-secret");
assert.equal(ins.init.headers["content-type"], "application/json");
assert.deepEqual(Object.keys(JSON.parse(ins.init.body)).sort(), ["agent_name_raw", "contact_email", "display_name", "source_url", "story", "terms_version"]);
assert.deepEqual(JSON.parse(ins.init.body), { contact_email: "me@example.com", source_url: null, story: "My agent bought the wrong size.",
  agent_name_raw: "Acme", display_name: null, terms_version: VERSION });
calls.length = 0;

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
assert.equal(validate({ ...good }, null).error[1], "TERMS_CHANGED");     // no terms published -> nothing accepted

// honeypot: looks accepted, stores nothing
r = await read(await post({ ...good, website: "http://spam" }));
assert.equal(r.status, 201); assert.equal(calls.length, 0);

// Turnstile failure: 403, no insert
turnstilePass = false;
assert.equal(await code(good), "CHALLENGE_FAILED");
assert.equal(calls.filter((c) => c.url.includes("submissions-api")).length, 0);
turnstilePass = true; calls.length = 0;

// rate limit: RATE_MAX per hour per IP, IP stored only as a salted hash
const rate = kv();
for (let i = 0; i < RATE_MAX; i++) assert.equal((await post(good, { ...OPEN, SUBMIT_RATE: rate })).status, 201);
assert.equal(await code(good, { ...OPEN, SUBMIT_RATE: rate }), "RATE_LIMITED");
assert.ok([...rate.m.keys()].every((k) => !k.includes("203.0.113.9") && /^submit:[0-9a-f]{64}:\d+$/.test(k)));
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
