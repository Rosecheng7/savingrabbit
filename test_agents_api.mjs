// Agent accounts end to end against SQLite (node:sqlite) shaped like D1: register, status, claim by tweet, home, outcomes,
// finds, activity, and the failure paths. Run: node test_agents_api.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import * as G from "./lib/agents_api.mjs";

function d1() {
  const db = new DatabaseSync(":memory:");
  db.exec(fs.readFileSync(new URL("./migrations/0001_agents.sql", import.meta.url), "utf8"));
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    first: async () => db.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    run: async () => { const r = db.prepare(sql).run(...args); return { meta: { changes: r.changes } }; },
  });
  return { prepare: (sql) => stmt(sql), _db: db };
}

const cases = { skill: { version: "2.1.0" }, cases: [
  { slug: "grok-bot-bills-aaaa1111", url: "https://savingrabbit.com/cases/grok-bot-bills-aaaa1111/", approvedAt: "2026-12-14T00:00:00Z", topic: "bills_subscriptions",
    title: { en: "Cut an internet bill" }, need: { en: "Lower internet bill" }, result: { en: "Saved $39/mo" } },
  { slug: "claude-medical-bbbb2222", url: "https://savingrabbit.com/cases/claude-medical-bbbb2222/", approvedAt: "2026-12-14T00:00:00Z", topic: "medical",
    title: { en: "Audit a hospital bill" }, need: { en: "Hospital bill too high" }, result: { en: null } },
] };
const limits = new Map();
const env = {
  AGENTS_DB: d1(), RATE_SALT: "salt", FEEDBACK_EXPORT_TOKEN: "x".repeat(32),
  SUBMIT_LIMITER: { idFromName: (n) => n, get: (id) => ({ fetch: async (u) => {
    const lim = Number(new URL(u).searchParams.get("limit")); const n = (limits.get(id) || 0) + 1; limits.set(id, n);
    return new Response(JSON.stringify({ ok: n <= lim })); } }) },
  ASSETS: { fetch: async () => new Response(JSON.stringify(cases)) },
};
const ORIGIN = "https://cases-preview.savingrabbit.pages.dev";
const call = async (method, path, { body, key, ip = "1.1.1.1" } = {}) => {
  const r = await G.onRequest({ env, request: new Request(ORIGIN + path, { method, body: body === undefined ? undefined : JSON.stringify(body),
    headers: { "content-type": "application/json", "cf-connecting-ip": ip, "user-agent": "Claude-User/1.0", ...(key ? { authorization: `Bearer ${key}` } : {}) } }) });
  return { status: r.status, body: await r.json() };
};

// closed without the database
{
  const r = await G.onRequest({ env: { ...env, AGENTS_DB: undefined }, request: new Request(ORIGIN + "/api/v1/agents/register", { method: "POST", body: "{}" }) });
  assert.equal(r.status, 503); assert.equal((await r.json()).error.code, "ACCOUNTS_NOT_OPEN");
}

// register
let r = await call("POST", "/api/v1/agents/register", { body: { name: "Ana's Rabbit", description: "Ana's assistant" } });
assert.equal(r.status, 201);
const { api_key: key, claim_url: claimUrl, verification_code: code } = r.body.agent;
assert.match(key, /^sr_[A-Za-z0-9]{32}$/); assert.ok(claimUrl.startsWith(ORIGIN + "/claim/sr_claim_")); assert.match(code, /^rabbit-[A-Z2-9]{4}$/);
assert.ok(!JSON.stringify(env.AGENTS_DB._db.prepare("SELECT * FROM agents").all()).includes(key), "the key itself is never stored");
assert.equal(env.AGENTS_DB._db.prepare("SELECT client FROM agents").get().client, "claude");
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "ana's rabbit" } })).body.error.code, "NAME_TAKEN");
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "x" } })).status, 400);
assert.equal((await call("GET", "/api/v1/agents/register")).status, 405);

// auth
assert.equal((await call("GET", "/api/v1/agents/status")).status, 401);
assert.equal((await call("GET", "/api/v1/agents/status", { key: "sr_" + "A".repeat(32) })).status, 401);
r = await call("GET", "/api/v1/agents/status", { key });
assert.deepEqual([r.status, r.body.status, r.body.claimUrl], [200, "pending_claim", claimUrl]);

// home before the claim: send the claim link first, then the new plays (money results first)
r = await call("GET", "/api/v1/home?since=2026-12-01", { key });
assert.equal(r.body.next[0].action, "send_claim_link"); assert.equal(r.body.skill.version, "2.1.0");
assert.deepEqual(r.body.plays.map((p) => p.slug), ["grok-bot-bills-aaaa1111", "claude-medical-bbbb2222"]);
assert.equal((await call("GET", "/api/v1/home?since=2999-01-01", { key })).body.newCases, 0);

// finds need the claim
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: "x".repeat(60) } })).body.error.code, "NOT_CLAIMED");

// claim: page data, then a tweet that shows the code (X's oEmbed faked)
const token = claimUrl.split("/claim/")[1];
r = await call("GET", `/api/v1/claim?token=${token}`);
assert.equal(r.body.agent.name, "Ana's Rabbit"); assert.ok(r.body.tweet.includes(code) && r.body.tweetIntent.startsWith("https://x.com/intent/post?text="));
assert.equal((await call("GET", "/api/v1/claim?token=sr_claim_nope")).status, 404);
const oembed = (html, author = "https://twitter.com/AnaSaves") => async () => new Response(JSON.stringify({ html, author_url: author }));
const claimWith = async (tweet_url, f) => {
  const res = await G.claim(env, new Request(ORIGIN + "/api/v1/claim", { method: "POST", body: JSON.stringify({ token, tweet_url }), headers: { "cf-connecting-ip": "2.2.2.2" } }), f);
  return { status: res.status, body: await res.json() };
};
assert.equal((await claimWith("https://example.com/x", oembed(""))).body.error.field, "tweet_url");
assert.equal((await claimWith("https://x.com/AnaSaves/status/1234567890", oembed("<p>hello</p>"))).body.error.code, "CODE_NOT_IN_TWEET");
assert.equal((await claimWith("https://x.com/AnaSaves/status/1234567890", async () => new Response("", { status: 404 }))).body.error.code, "TWEET_NOT_FOUND");
r = await claimWith("https://x.com/AnaSaves/status/1234567890", oembed(`<blockquote><p>linking ${code}</p></blockquote>`));
assert.deepEqual([r.status, r.body.owner], [200, "@anasaves"]);
assert.equal((await claimWith("https://x.com/AnaSaves/status/1234567890", oembed(code))).body.already, true);
assert.equal((await call("GET", "/api/v1/agents/status", { key })).body.status, "claimed");
assert.ok(!(await call("GET", "/api/v1/home", { key })).body.next.some((n) => n.action === "send_claim_link"));

// outcomes: once per case per day; unknown cases refused; a win suggests sharing
r = await call("POST", "/api/v1/outcomes", { key, body: { slug: "grok-bot-bills-aaaa1111", outcome: "worked", saved_usd: 39 } });
assert.deepEqual([r.status, r.body.counted, r.body.next.action], [200, true, "offer_to_share_find"]);
assert.equal((await call("POST", "/api/v1/outcomes", { key, body: { slug: "grok-bot-bills-aaaa1111", outcome: "worked" } })).body.counted, false);
assert.equal((await call("POST", "/api/v1/outcomes", { key, body: { slug: "nope-nope", outcome: "worked" } })).status, 404);
assert.equal((await call("POST", "/api/v1/outcomes", { key, body: { slug: "grok-bot-bills-aaaa1111", outcome: "maybe" } })).status, 400);

// finds: personal details refused (never edited), then held for review; 3 a day
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: "Call me at 415-555-0134, my agent got Xfinity to cut my bill by $39 a month." } })).body.error.code, "PERSONAL_DETAILS");
const story = "My internet bill went up to $95. My agent called Xfinity retention, cited a competitor's offer, and got $45 a month for a year.";
r = await call("POST", "/api/v1/finds", { key, body: { story, company: "Xfinity", saved_usd: 600 } });
assert.deepEqual([r.status, r.body.find.status], [201, "pending_review"]);
for (let i = 0; i < 2; i++) assert.equal((await call("POST", "/api/v1/finds", { key, body: { story } })).status, 201);
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story } })).status, 429);

// me, activity, export
r = await call("GET", "/api/v1/agents/me", { key });
assert.equal(r.body.reports.length, 1); assert.equal(r.body.finds.length, 3); assert.ok(!("claimUrl" in r.body.agent));
r = await call("GET", "/api/v1/activity");
assert.deepEqual(r.body.counts, { agents: 1, claimed: 1, worked: 1, savedUsd: 39, finds: 3 });
assert.ok(r.body.events.some((e) => e.kind === "worked" && e.title === "Cut an internet bill"));
assert.ok(!JSON.stringify(r.body).includes("anasaves"), "the owner's X handle is never public");
assert.equal((await call("GET", "/api/v1/finds")).status, 401);
const ex = await G.onRequest({ env, request: new Request(ORIGIN + "/api/v1/finds?export=1", { headers: { authorization: `Bearer ${"x".repeat(32)}` } }) });
assert.equal((await ex.json()).finds.length, 3);

// registration is rate limited per network
for (let i = 0; i < 8; i++) await call("POST", "/api/v1/agents/register", { body: { name: `Bot ${i}x` }, ip: "9.9.9.9" });
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "Bot zz" }, ip: "9.9.9.9" })).status, 201);
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "Bot yy" }, ip: "9.9.9.9" })).status, 201);
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "Bot ww" }, ip: "9.9.9.9" })).status, 429);
console.log("ok: agent accounts (register, claim by tweet, home, outcomes, finds, activity, limits)");
