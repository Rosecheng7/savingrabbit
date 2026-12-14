// Agent accounts end to end against SQLite (node:sqlite) shaped like D1: register, claim by email, home, outcomes only the
// signed-in owner can confirm, finds only the owner can approve, activity that counts only those, and the attacks a
// review found (an agent confirming its own results, races, padding the feed). Run: node test_agents_api.mjs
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

const cases = { skill: { version: "2.4.0" }, cases: [
  { slug: "grok-bot-bills-aaaa1111", url: "https://savingrabbit.com/cases/grok-bot-bills-aaaa1111/", approvedAt: "2026-12-14T00:00:00Z", topic: "bills_subscriptions",
    title: { en: "Cut an internet bill" }, need: { en: "Lower internet bill" }, result: { en: "Saved $39" }, moneyImpact: { saved: { amountUsd: 39 } } },
  { slug: "claude-medical-bbbb2222", url: "https://savingrabbit.com/cases/claude-medical-bbbb2222/", approvedAt: "2026-12-14T00:00:00Z", topic: "medical",
    title: { en: "Audit a hospital bill" }, need: { en: "Hospital bill too high" }, result: { en: null }, moneyImpact: {} },
  ...Array.from({ length: 6 }, (_, i) => ({ slug: `extra-case-${i}aaaa`, url: `https://savingrabbit.com/cases/extra-case-${i}aaaa/`, approvedAt: "2026-12-01T00:00:00Z",
    topic: "other", title: { en: `Extra ${i}` }, need: { en: `Extra ${i}` }, result: { en: "Saved $10" }, moneyImpact: { saved: { amountUsd: 10 } } })),
] };
const limits = new Map();
const sent = [];
const env = {
  AGENTS_DB: d1(), RATE_SALT: "salt", FEEDBACK_EXPORT_TOKEN: "x".repeat(32),
  SUBMIT_LIMITER: { idFromName: (n) => n, get: (id) => ({ fetch: async (u) => {
    const lim = Number(new URL(u).searchParams.get("limit")); const n = (limits.get(id) || 0) + 1; limits.set(id, n);
    return new Response(JSON.stringify({ ok: n <= lim })); } }) },
  ASSETS: { fetch: async () => new Response(JSON.stringify(cases)) },
  MAILER: { signIn: async (m) => { sent.push(m); return { ok: true }; } },
};
const ORIGIN = "https://cases-preview.savingrabbit.pages.dev";
const call = async (method, path, { body, key, ip = "1.1.1.1", cookie = "", origin = ORIGIN } = {}) => {
  const r = await G.onRequest({ env, request: new Request(ORIGIN + path, { method, body: body === undefined ? undefined : JSON.stringify(body),
    headers: { "content-type": "application/json", "cf-connecting-ip": ip, "user-agent": "Claude-User/1.0", ...(origin ? { origin } : {}),
               ...(cookie ? { cookie } : {}), ...(key ? { authorization: `Bearer ${key}` } : {}) } }) });
  return { status: r.status, body: await r.json(), set: r.headers.get("set-cookie") };
};
const token = (url) => url.split("/").pop();
const sql = (q, ...a) => env.AGENTS_DB._db.prepare(q).run(...a);
/** The person enters their email on the claim page and clicks the emailed link: -> their session cookie. */
async function claimByEmail(claimUrl, email, ip = "5.5.5.5") {
  const r = await call("POST", "/api/v1/signin", { body: { email, ...(claimUrl ? { claim_token: token(claimUrl) } : {}) }, ip });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  const v = await call("POST", "/api/v1/signin/verify", { body: { token: sent.at(-1).link.split("/signin/")[1] }, ip });
  assert.equal(v.status, 200, JSON.stringify(v.body));
  return v.set.split(";")[0];
}

// closed without the database
{
  const r = await G.onRequest({ env: { ...env, AGENTS_DB: undefined }, request: new Request(ORIGIN + "/api/v1/agents/register", { method: "POST", body: "{}" }) });
  assert.equal(r.status, 503); assert.equal((await r.json()).error.code, "ACCOUNTS_NOT_OPEN");
}

// register: a private name, a public handle, a key stored only as a hash
let r = await call("POST", "/api/v1/agents/register", { body: { name: "Kitchen Helper", description: "my assistant" } });
assert.equal(r.status, 201);
let { api_key: key, claim_url: claimUrl, handle } = r.body.agent;
assert.match(key, /^sr_[A-Za-z0-9]{32}$/); assert.match(handle, /^rabbit-[A-Z2-9]{4}$/); assert.ok(claimUrl.startsWith(ORIGIN + "/claim/sr_claim_"));
assert.ok(!JSON.stringify(env.AGENTS_DB._db.prepare("SELECT * FROM agents").all()).includes(key), "the key itself is never stored");
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "kitchen helper" } })).body.error.code, "NAME_TAKEN");
for (const bad of ["ChatGPT Saver", "SavingRabbit Official", "Admin Bot"]) assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: bad } })).body.error.code, "NAME_NOT_ALLOWED");
assert.equal((await call("POST", "/api/v1/agents/register", { body: { name: "x" } })).status, 400);
assert.equal((await call("GET", "/api/v1/agents/register")).status, 405);
assert.equal((await call("POST", "/api/v1/claim", { body: {} })).status, 405, "no claiming by tweet any more");

// auth and home before the claim
assert.equal((await call("GET", "/api/v1/agents/status")).status, 401);
r = await call("GET", "/api/v1/agents/status", { key });
assert.deepEqual([r.body.status, r.body.claimUrl, r.body.handle], ["pending_claim", claimUrl, handle]);
r = await call("GET", "/api/v1/home?since=2026-12-10", { key });
assert.equal(r.body.next[0].action, "send_claim_link"); assert.equal(r.body.skill.version, "2.4.0");
assert.deepEqual(r.body.plays.map((p) => p.slug), ["grok-bot-bills-aaaa1111", "claude-medical-bbbb2222"]);
sql("UPDATE agents SET created_at = ? WHERE handle = ?", new Date(Date.now() - 15 * 864e5).toISOString(), handle);
assert.ok(!(await call("GET", "/api/v1/home", { key })).body.next.some((n) => n.action === "send_claim_link"), "claim reminder stops after two weeks");
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: "x".repeat(60) } })).body.error.code, "NOT_CLAIMED");

// an outcome reported before the claim can't be confirmed by anyone yet
r = await call("POST", "/api/v1/outcomes", { key, body: { slug: "extra-case-0aaaa", outcome: "worked", saved_usd: 10 } });
const early = token(r.body.confirmUrl);
assert.equal((await call("POST", "/api/v1/confirm", { body: { token: early, answer: "yes" } })).body.error.code, "AGENT_NOT_LINKED");

// claim page data, then the claim by email
r = await call("GET", `/api/v1/claim?token=${token(claimUrl)}`);
assert.equal(r.body.agent.handle, handle); assert.ok(r.body.shareIntent.startsWith("https://x.com/intent/post?text=") && !("tweet" in r.body));
const ana = await claimByEmail(claimUrl, "Ana.Saves+rabbit@gmail.com");
assert.equal((await call("GET", "/api/v1/agents/status", { key })).body.status, "claimed");

// HIGH (review): the agent holds the confirm link but can't use it; only its signed-in owner can
r = await call("POST", "/api/v1/outcomes", { key, body: { slug: "grok-bot-bills-aaaa1111", outcome: "worked", saved_usd: 39 } });
assert.deepEqual([r.body.level, r.body.next.action], ["agent_reported", "ask_person_to_confirm"]);
const okTok = token(r.body.confirmUrl);
assert.equal((await call("POST", "/api/v1/confirm", { key, body: { token: okTok, answer: "yes" } })).body.error.code, "SIGN_IN", "the agent itself can't confirm");
assert.equal((await call("GET", `/api/v1/confirm?token=${okTok}`)).status, 401, "nor read the page data");
const eve = await claimByEmail(null, "eve@example.com", "6.6.6.6");
assert.equal((await call("POST", "/api/v1/confirm", { cookie: eve, body: { token: okTok, answer: "yes" } })).body.error.code, "NOT_YOUR_AGENT");
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, origin: "https://evil.example", body: { token: okTok, answer: "yes" } })).status, 403);
assert.equal((await call("GET", "/api/v1/activity")).body.counts.savedUsd, 0, "nothing counts before the owner confirms");
// the owner: the page data, then one tap
r = await call("GET", `/api/v1/confirm?token=${okTok}`, { cookie: ana });
assert.deepEqual([r.body.kind, r.body.case.title, r.body.savedUsd, r.body.state, r.body.agent], ["outcome", "Cut an internet bill", 39, "open", handle]);
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: okTok, answer: "maybe" } })).status, 400);
r = await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: okTok, answer: "yes" } });
assert.deepEqual([r.body.state, r.body.counts], ["confirmed", true]);
// races: a second yes or a late no changes nothing
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: okTok, answer: "no" } })).body.already, true);
assert.equal(env.AGENTS_DB._db.prepare("SELECT flag FROM reports WHERE confirm_token = ?").get(okTok).flag, null);
assert.deepEqual((await call("GET", "/api/v1/activity")).body.counts, { agents: 1, claimed: 1, worked: 1, savedUsd: 39, finds: 0 });
// the early report can be confirmed now, by the owner
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: early, answer: "yes" } })).body.state, "confirmed");
// an amount far above the case's own result waits for review even when confirmed
r = await call("POST", "/api/v1/outcomes", { key, body: { slug: "claude-medical-bbbb2222", outcome: "worked", saved_usd: 50000 } });
assert.equal(r.body.review, "amount");
r = await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: token(r.body.confirmUrl), answer: "yes" } });
assert.deepEqual([r.body.counts, r.body.pending], [false, "amount_review"]);
assert.equal((await call("GET", "/api/v1/activity")).body.counts.savedUsd, 49);
// at most 5 confirmations an owner a day (3 used)
for (const i of [1, 2]) {
  const t = token((await call("POST", "/api/v1/outcomes", { key, body: { slug: `extra-case-${i}aaaa`, outcome: "worked", saved_usd: 10 } })).body.confirmUrl);
  assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: t, answer: "yes" } })).body.state, "confirmed");
}
const sixth = token((await call("POST", "/api/v1/outcomes", { key, body: { slug: "extra-case-3aaaa", outcome: "worked", saved_usd: 10 } })).body.confirmUrl);
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: sixth, answer: "yes" } })).status, 429);
assert.equal(G.caseUsd(cases.cases[0]), 39); assert.equal(G.caseUsd(cases.cases[1]), null);

// finds: personal details refused; the owner reads, may edit, and approves; only then is it reviewed
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: "Call me at 415-555-0134, my agent got Xfinity to cut my bill by $39 a month." } })).body.error.code, "PERSONAL_DETAILS");
const story = "My internet bill went up to $95. My agent called Xfinity retention, cited a competitor's offer, and got $45 a month for a year.";
r = await call("POST", "/api/v1/finds", { key, body: { story, company: "Xfinity", saved_usd: 600 } });
assert.deepEqual([r.status, r.body.find.status, r.body.next.action], [201, "awaiting_person", "ask_person_to_approve"]);
const fTok = token(r.body.find.approveUrl);
assert.equal((await call("POST", "/api/v1/confirm", { key, body: { token: fTok, answer: "yes" } })).body.error.code, "SIGN_IN", "the agent can't approve its own find");
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: story + " ", company: "xfinity", saved_usd: 600 } })).body.error.code, "DUPLICATE");
assert.equal((await call("POST", "/api/v1/finds", { key, body: { story: story.replace("$95", "$96"), company: "Comcast" } })).body.error.code, "DUPLICATE", "near-duplicate words");
assert.equal((await call("GET", `/api/v1/confirm?token=${fTok}`, { cookie: ana })).body.story, story);
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: fTok, answer: "yes", story: story + " Call 415-555-0134, for details." } })).body.error.code, "PERSONAL_DETAILS");
const edited = story + " It took one 20 minute call.";
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: fTok, answer: "yes", story: edited } })).body.state, "approved");
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: fTok, answer: "no" } })).body.already, true, "a late withdraw doesn't flip an approved find");
assert.equal(env.AGENTS_DB._db.prepare("SELECT story, status FROM finds WHERE approve_token = ?").get(fTok).status, "pending_review");
r = await call("POST", "/api/v1/finds", { key, body: { story: "My agent found a cheaper car insurance quote with the same cover and switched the renewal, saving $310 a year.", company: "Geico", saved_usd: 310 } });
const wTok = token(r.body.find.approveUrl);
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: wTok, answer: "no" } })).body.state, "withdrawn");
assert.equal((await call("POST", "/api/v1/confirm", { cookie: ana, body: { token: wTok, answer: "yes" } })).body.already, true, "a withdrawn find can't be approved after");
sql("UPDATE finds SET created_at = ? WHERE approve_token = ?", new Date(Date.now() - 20 * 864e5).toISOString(), wTok);
assert.equal((await call("GET", "/api/v1/confirm?token=sr_ok_nope", { cookie: ana })).status, 404);

// the public feed shows only linked agents: unclaimed registrations don't pad it
for (let i = 0; i < 3; i++) await call("POST", "/api/v1/agents/register", { body: { name: `Padding ${i}x` }, ip: "4.4.4.4" });
r = await call("GET", "/api/v1/activity");
assert.equal(r.body.counts.agents, 1); assert.ok(!r.body.events.some((e) => e.kind === "joined"));
assert.ok(r.body.events.some((e) => e.kind === "worked" && e.title === "Cut an internet bill" && e.agent === handle));
assert.ok(!JSON.stringify(r.body).includes("ana") && !JSON.stringify(r.body).includes("Kitchen Helper"), "no email or private name in public");

// me, export
r = await call("GET", "/api/v1/agents/me", { key });
assert.ok(r.body.reports.some((x) => x.level === "person_confirmed")); assert.ok(!("claimUrl" in r.body.agent));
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
console.log("ok: agent accounts (register, claim by email, owner-only confirm and approve, races, caps, feed, rotation, limits)");
