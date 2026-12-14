// Agent accounts end to end against SQLite (node:sqlite) shaped like D1: register, claim by tweet, home, outcomes the person
// confirms, finds the person approves, activity that counts only confirmed results, and the failure paths.
// Run: node test_agents_api.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import * as G from "./lib/agents_api.mjs";

function d1() {
  const db = new DatabaseSync(":memory:");
  for (const f of fs.readdirSync(new URL("./migrations/", import.meta.url)).sort()) db.exec(fs.readFileSync(new URL(`./migrations/${f}`, import.meta.url), "utf8"));
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    first: async () => db.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    run: async () => { const r = db.prepare(sql).run(...args); return { meta: { changes: r.changes } }; },
  });
  return { prepare: (sql) => stmt(sql), _db: db };
}

const cases = { skill: { version: "2.2.0" }, cases: [
  { slug: "grok-bot-bills-aaaa1111", url: "https://savingrabbit.com/cases/grok-bot-bills-aaaa1111/", approvedAt: "2026-12-14T00:00:00Z", topic: "bills_subscriptions",
    title: { en: "Cut an internet bill" }, need: { en: "Lower internet bill" }, result: { en: "Saved $39" }, moneyImpact: { saved: { amountUsd: 39 } } },
  { slug: "claude-medical-bbbb2222", url: "https://savingrabbit.com/cases/claude-medical-bbbb2222/", approvedAt: "2026-12-14T00:00:00Z", topic: "medical",
    title: { en: "Audit a hospital bill" }, need: { en: "Hospital bill too high" }, result: { en: null }, moneyImpact: {} },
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
const token = (url) => url.split("/").pop();
const sql = (q, ...a) => env.AGENTS_DB._db.prepare(q).run(...a);

// closed without the database
{
  const r = await G.onRequest({ env: { ...env, AGENTS_DB: undefined }, request: new Request(ORIGIN + "/api/v1/agents/register", { method: "POST", body: "{}" }) });
  assert.equal(r.status, 503); assert.equal((await r.json()).error.code, "ACCOUNTS_NOT_OPEN");
}

// register: a private name, a public handle, a key stored only as a hash
let r = await call("POST", "/api/v1/agents/register", { body: { name: "Kitchen Helper", description: "my assistant" } });
assert.equal(r.status, 201);
let { api_key: key, claim_url: claimUrl, verification_code: code, handle } = r.body.agent;
assert.match(key, /^sr_[A-Za-z0-9]{32}$/); assert.match(handle, /^rabbit-[A-Z2-9]{4}$/); assert.match(code, /^rabbit-[A-Z2-9]{4}$/);
assert.ok(claimUrl.startsWith(ORIGIN + "/claim/sr_claim_"));
assert.ok(!JSON.stringify(env.AGENTS_DB._db.prepare("SELECT * FROM agents").all()).includes(key), "the key itself is never stored");
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "kitchen helper" } })).body.error.code, "NAME_TAKEN");
for (const bad of ["ChatGPT Saver", "SavingRabbit Official", "Admin Bot"]) assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: bad } })).body.error.code, "NAME_NOT_ALLOWED");
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "x" } })).status, 400);
assert.equal((await call("GET", "/api/v1/agents/register")).status, 405);

// auth
assert.equal((await call("GET", "/api/v1/agents/status")).status, 401);
r = await call("GET", "/api/v1/agents/status", { key });
assert.deepEqual([r.status, r.body.status, r.body.claimUrl, r.body.handle], [200, "pending_claim", claimUrl, handle]);

// home before the claim: send the claim link, then the new plays (money results first)
r = await call("GET", "/api/v1/home?since=2026-12-01", { key });
assert.equal(r.body.next[0].action, "send_claim_link"); assert.equal(r.body.skill.version, "2.2.0");
assert.deepEqual(r.body.plays.map((p) => p.slug), ["grok-bot-bills-aaaa1111", "claude-medical-bbbb2222"]);
// the claim reminder stops after two weeks
sql("UPDATE agents SET created_at = ? WHERE handle = ?", new Date(Date.now() - 15 * 864e5).toISOString(), handle);
assert.ok(!(await call("GET", "/api/v1/home", { key })).body.next.some((n) => n.action === "send_claim_link"));

// finds need the claim
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: "x".repeat(60) } })).body.error.code, "NOT_CLAIMED");

// claim: the post must show the code (X's oEmbed faked); the tweet names the handle, not the private name
const ctok = token(claimUrl);
r = await call("GET", `/api/v1/claim?token=${ctok}`);
assert.ok(r.body.tweet.includes(code) && r.body.tweet.includes(handle) && !r.body.tweet.includes("Kitchen Helper"));
const oembed = (html, author = "https://twitter.com/AnaSaves") => async () => new Response(JSON.stringify({ html, author_url: author }));
const claimWith = async (tweet_url, f) => {
  const res = await G.claim(env, new Request(ORIGIN + "/api/v1/claim", { method: "POST", body: JSON.stringify({ token: ctok, tweet_url }), headers: { "cf-connecting-ip": "2.2.2.2" } }), f);
  return { status: res.status, body: await res.json() };
};
assert.equal((await claimWith("https://example.com/x", oembed(""))).body.error.field, "tweet_url");
assert.equal((await claimWith("https://x.com/AnaSaves/status/1234567890", oembed("<p>hello</p>"))).body.error.code, "CODE_NOT_IN_TWEET");
r = await claimWith("https://x.com/AnaSaves/status/1234567890", oembed(`<blockquote><p>linking ${code}</p></blockquote>`));
assert.deepEqual([r.status, r.body.owner], [200, "@anasaves"]);

// outcomes: the agent's report waits for the person's tap; nothing counts publicly before it
r = await call("POST", "/api/v1/outcomes", { key, body: { slug: "grok-bot-bills-aaaa1111", outcome: "worked", saved_usd: 39 } });
assert.deepEqual([r.status, r.body.level, r.body.next.action, r.body.next.then], [200, "agent_reported", "ask_person_to_confirm", "offer_to_share_find"]);
const okTok = token(r.body.confirmUrl);
assert.equal((await call("GET", "/api/v1/activity")).body.counts.savedUsd, 0, "unconfirmed reports never count");
assert.ok((await call("GET", "/api/v1/home", { key })).body.next.some((n) => n.action === "ask_person_to_confirm"));
assert.equal((await call("POST", "/api/v1/outcomes", { key, body: { slug: "grok-bot-bills-aaaa1111", outcome: "worked" } })).body.counted, false);
assert.equal((await call("POST", "/api/v1/outcomes", { key, body: { slug: "nope-nope", outcome: "worked" } })).status, 404);
// the confirm page: what happened, then one tap
r = await call("GET", `/api/v1/confirm?token=${okTok}`);
assert.deepEqual([r.body.kind, r.body.case.title, r.body.savedUsd, r.body.state, r.body.agent], ["outcome", "Cut an internet bill", 39, "open", handle]);
assert.equal((await call("POST", "/api/v1/confirm", { body: { token: okTok, answer: "maybe" } })).status, 400);
r = await call("POST", "/api/v1/confirm", { body: { token: okTok, answer: "yes" } });
assert.deepEqual([r.body.state, r.body.counts], ["confirmed", true]);
assert.equal((await call("POST", "/api/v1/confirm", { body: { token: okTok, answer: "no" } })).body.already, true);
assert.deepEqual((await call("GET", "/api/v1/activity")).body.counts, { agents: 1, claimed: 1, worked: 1, savedUsd: 39, finds: 0 });
// an amount far above the case's own result ($39) waits for review even when confirmed
r = await call("POST", "/api/v1/outcomes", { key, body: { slug: "claude-medical-bbbb2222", outcome: "worked", saved_usd: 50000 } });
assert.equal(r.body.review, "amount");
r = await call("POST", "/api/v1/confirm", { body: { token: token(r.body.confirmUrl), answer: "yes" } });
assert.deepEqual([r.body.counts, r.body.pending], [false, "amount_review"]);
assert.equal((await call("GET", "/api/v1/activity")).body.counts.savedUsd, 39);
assert.equal(G.caseUsd(cases.cases[0]), 39); assert.equal(G.caseUsd(cases.cases[1]), null);

// finds: personal details refused; then the person reads, may edit, and approves; only then is it reviewed
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: "Call me at 415-555-0134, my agent got Xfinity to cut my bill by $39 a month." } })).body.error.code, "PERSONAL_DETAILS");
const story = "My internet bill went up to $95. My agent called Xfinity retention, cited a competitor's offer, and got $45 a month for a year.";
r = await call("POST", "/api/v1/finds", { key, body: { story, company: "Xfinity", saved_usd: 600 } });
assert.deepEqual([r.status, r.body.find.status, r.body.next.action], [201, "awaiting_person", "ask_person_to_approve"]);
const fTok = token(r.body.find.approveUrl);
assert.equal((await call("GET", "/api/v1/activity")).body.counts.finds, 0, "not counted before the person approves");
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: story + " ", company: "xfinity", saved_usd: 600 } })).body.error.code, "DUPLICATE");
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: story.replace("$95", "$96"), company: "Comcast" } })).body.error.code, "DUPLICATE", "near-duplicate words");
r = await call("GET", `/api/v1/confirm?token=${fTok}`);
assert.deepEqual([r.body.kind, r.body.story, r.body.state], ["find", story, "open"]);
assert.equal((await call("POST", "/api/v1/confirm", { body: { token: fTok, answer: "yes", story: story + " Call 415-555-0134, for details." } })).body.error.code, "PERSONAL_DETAILS");
const edited = story + " It took one 20 minute call.";
assert.equal((await call("POST", "/api/v1/confirm", { body: { token: fTok, answer: "yes", story: edited } })).body.state, "approved");
assert.equal(env.AGENTS_DB._db.prepare("SELECT story FROM finds WHERE approve_token = ?").get(fTok).story, edited);
assert.equal((await call("GET", "/api/v1/activity")).body.counts.finds, 1);
// a second find the person declines never reaches review
r = await call("POST", "/api/v1/finds", { key, body: { story: "My agent found a cheaper car insurance quote with the same cover and switched the renewal, saving $310 a year.", company: "Geico", saved_usd: 310 } });
assert.equal((await call("POST", "/api/v1/confirm", { body: { token: token(r.body.find.approveUrl), answer: "no" } })).body.state, "withdrawn");
// expired links
sql("UPDATE finds SET created_at = ? WHERE approve_token = ?", new Date(Date.now() - 20 * 864e5).toISOString(), token(r.body.find.approveUrl));
assert.equal((await call("POST", "/api/v1/confirm", { body: { token: token(r.body.find.approveUrl), answer: "yes" } })).status, 410);
assert.equal((await call("GET", "/api/v1/confirm?token=sr_ok_nope")).status, 404);

// me, activity, export
r = await call("GET", "/api/v1/agents/me", { key });
assert.equal(r.body.reports[0].level, "person_confirmed"); assert.ok(!("claimUrl" in r.body.agent));
r = await call("GET", "/api/v1/activity");
assert.ok(r.body.events.some((e) => e.kind === "worked" && e.title === "Cut an internet bill" && e.agent === handle));
assert.ok(!JSON.stringify(r.body).includes("anasaves") && !JSON.stringify(r.body).includes("Kitchen Helper"), "no owner handle or private name in public");
assert.equal((await call("GET", "/api/v1/finds")).status, 401);
const ex = await (await G.onRequest({ env, request: new Request(ORIGIN + "/api/v1/finds?export=1", { headers: { authorization: `Bearer ${"x".repeat(32)}` } }) })).json();
assert.equal(ex.finds.length, 1); assert.equal(ex.finds[0].story, edited); assert.equal(ex.amountReview.length, 1);

// key rotation: the old key stops working
r = await call("POST", "/api/v1/agents/rotate-key", { key });
assert.equal((await call("GET", "/api/v1/agents/status", { key })).status, 401);
key = r.body.api_key;
assert.equal((await call("GET", "/api/v1/agents/status", { key })).body.status, "claimed");

// registration is rate limited per network
for (let i = 0; i < 10; i++) await call("POST", "/api/v1/agents/register", { body: { name: `Helper ${i}x` }, ip: "9.9.9.9" });
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "Helper zz" }, ip: "9.9.9.9" })).status, 429);
console.log("ok: agent accounts (register, claim, confirmed outcomes, approved finds, dedup, activity, rotation, limits)");
