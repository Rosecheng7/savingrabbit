// Owner accounts against SQLite (node:sqlite) shaped like D1: email sign-in that claims an agent, the owner page, revoke,
// key reset, export, delete, and the guards (same origin, one-time links, expiry, limits). The Mailer is faked; its message
// template is tested directly. Run: node test_owners_api.mjs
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
const sent = [];
const limits = new Map();
const env = {
  AGENTS_DB: d1(), RATE_SALT: "salt",
  SUBMIT_LIMITER: { idFromName: (n) => n, get: (id) => ({ fetch: async (u) => {
    const lim = Number(new URL(u).searchParams.get("limit")); const n = (limits.get(id) || 0) + 1; limits.set(id, n);
    return new Response(JSON.stringify({ ok: n <= lim })); } }) },
  ASSETS: { fetch: async () => new Response(JSON.stringify({ cases: [{ slug: "grok-bot-bills-aaaa1111", title: { en: "Cut an internet bill" }, moneyImpact: { saved: { amountUsd: 39 } } }] })) },
  MAILER: { signIn: async (m) => { sent.push(m); return { ok: true, id: "m1" }; } },
};
const ORIGIN = "https://cases-preview.savingrabbit.pages.dev";
let jar = "";
const call = async (method, path, { body, key, origin = ORIGIN, ip = "1.1.1.1", cookie = jar } = {}) => {
  const r = await G.onRequest({ env, request: new Request(ORIGIN + path, { method, body: body === undefined ? undefined : JSON.stringify(body),
    headers: { "content-type": "application/json", "cf-connecting-ip": ip, ...(origin ? { origin } : {}), ...(cookie ? { cookie } : {}),
               ...(key ? { authorization: `Bearer ${key}` } : {}) } }) });
  const set = r.headers.get("set-cookie");
  return { status: r.status, body: await r.json(), set };
};
const linkToken = (m) => m.link.split("/signin/")[1];

// an agent registers; its person claims it by email
let r = await call("POST", "/api/v1/agents/register", { body: { name: "Kitchen Helper" } });
const { api_key: key, claim_url: claimUrl, handle } = r.body.agent;
const claimToken = claimUrl.split("/claim/")[1];

assert.equal((await call("POST", "/api/v1/signin", { body: { email: "ana@example.com" }, origin: "https://evil.example" })).status, 403, "same origin only");
assert.equal((await call("POST", "/api/v1/signin", { body: { email: "not-an-email" } })).body.error.field, "email");
assert.equal((await call("POST", "/api/v1/signin", { body: { email: "ana@example.com", claim_token: "sr_claim_nope" } })).status, 404);
r = await call("POST", "/api/v1/signin", { body: { email: "Ana@Example.com", claim_token: claimToken, lang: "en" } });
assert.deepEqual([r.status, r.body.sent], [200, true]);
assert.equal(sent.length, 1); assert.equal(sent[0].to, "ana@example.com"); assert.equal(sent[0].agent, handle);
assert.ok(sent[0].link.startsWith(ORIGIN + "/signin/sr_in_"));
assert.ok(!JSON.stringify(env.AGENTS_DB._db.prepare("SELECT * FROM signin_links").all()).includes(linkToken(sent[0])), "link stored as a hash only");

// the link: once, from the same origin; it signs in and claims the agent
assert.equal((await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent[0]) }, origin: null })).status, 403);
r = await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent[0]) } });
assert.deepEqual([r.status, r.body.email, r.body.claimed.handle], [200, "ana@example.com", handle]);
assert.match(r.set, /^sr_session=sr_s_[A-Za-z0-9]{32}; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000$/);
jar = r.set.split(";")[0];
assert.equal((await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent[0]) } })).body.error.code, "LINK_USED");
assert.equal((await call("GET", "/api/v1/agents/status", { key })).body.status, "claimed");
assert.equal((await call("POST", "/api/v1/signin", { body: { email: "ana@example.com", claim_token: claimToken } })).body.error.code, "ALREADY_CLAIMED");

// expired link
await call("POST", "/api/v1/signin", { body: { email: "bob@example.com" } });
env.AGENTS_DB._db.prepare("UPDATE signin_links SET created_at = ? WHERE email = 'bob@example.com'").run(new Date(Date.now() - 20 * 60e3).toISOString());
assert.equal((await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent.at(-1)) }, cookie: "" })).body.error.code, "LINK_EXPIRED");

// the owner page: results confirmed by the person count; the agent's private name shows only here
r = await call("POST", "/api/v1/outcomes", { key, body: { slug: "grok-bot-bills-aaaa1111", outcome: "worked", saved_usd: 39 } });
await call("POST", "/api/v1/confirm", { body: { token: r.body.confirmUrl.split("/").pop(), answer: "yes" } });
assert.equal((await call("GET", "/api/v1/account", { cookie: "" })).status, 401);
r = await call("GET", "/api/v1/account");
assert.equal(r.body.email, "ana@example.com"); assert.equal(r.body.agents[0].name, "Kitchen Helper");
assert.deepEqual(r.body.totals, { confirmedResults: 1, savedUsd: 39, shares: 0 }); assert.equal(r.body.agents[0].results[0].title, "Cut an internet bill");
assert.equal((await call("GET", "/api/v1/activity")).body.counts.savedUsd, 39, "email-claimed agents count like tweet-claimed ones");

// reset key: the old one stops; revoke: the new one stops; reset again brings it back
r = await call("POST", "/api/v1/account/agents/reset-key", { body: { agent: handle } });
const key2 = r.body.api_key;
assert.equal((await call("GET", "/api/v1/agents/status", { key })).status, 401);
assert.equal((await call("GET", "/api/v1/agents/status", { key: key2 })).status, 200);
assert.equal((await call("POST", "/api/v1/account/agents/revoke", { body: { agent: handle }, origin: "https://evil.example" })).status, 403);
assert.equal((await call("POST", "/api/v1/account/agents/revoke", { body: { agent: "rabbit-NOPE" } })).status, 404);
assert.equal((await call("POST", "/api/v1/account/agents/revoke", { body: { agent: handle } })).body.status, "suspended");
assert.equal((await call("GET", "/api/v1/agents/status", { key: key2 })).status, 401);
const key3 = (await call("POST", "/api/v1/account/agents/reset-key", { body: { agent: handle } })).body.api_key;
assert.equal((await call("GET", "/api/v1/agents/status", { key: key3 })).body.status, "claimed");

// another owner can't touch it
await call("POST", "/api/v1/signin", { body: { email: "eve@example.com" }, ip: "7.7.7.7" });
const eve = (await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent.at(-1)) }, cookie: "" })).set.split(";")[0];
assert.equal((await call("POST", "/api/v1/account/agents/revoke", { body: { agent: handle }, cookie: eve })).status, 404);
assert.equal((await call("GET", "/api/v1/account", { cookie: eve })).body.agents.length, 0);

// export, sign out, delete
r = await call("GET", "/api/v1/account/export");
assert.equal(r.body.owner.email, "ana@example.com"); assert.equal(r.body.agents[0].handle, handle);
assert.equal((await call("POST", "/api/v1/account/delete", { body: {} })).body.error.code, "CONFIRM");
r = await call("POST", "/api/v1/account/delete", { body: { confirm: "delete" } });
assert.deepEqual([r.body.ok, r.body.deleted.agents], [true, 1]);
assert.equal(env.AGENTS_DB._db.prepare("SELECT COUNT(*) AS n FROM agents").get().n, 0);
assert.equal(env.AGENTS_DB._db.prepare("SELECT COUNT(*) AS n FROM reports").get().n, 0);
assert.equal(env.AGENTS_DB._db.prepare("SELECT COUNT(*) AS n FROM owners WHERE email = 'ana@example.com'").get().n, 0);
assert.equal((await call("GET", "/api/v1/account")).status, 401);
assert.equal((await call("POST", "/api/v1/signout", { cookie: eve })).set, "sr_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
assert.equal((await call("GET", "/api/v1/account", { cookie: eve })).status, 401);

// limits: 5 emails an hour per address
for (let i = 0; i < 5; i++) await call("POST", "/api/v1/signin", { body: { email: "zed@example.com" }, ip: `8.8.8.${i}` });
assert.equal((await call("POST", "/api/v1/signin", { body: { email: "zed@example.com" }, ip: "8.8.8.99" })).status, 429);
// no Mailer bound: closed, nothing stored
assert.equal((await G.onRequest({ env: { ...env, MAILER: undefined }, request: new Request(ORIGIN + "/api/v1/signin", { method: "POST", body: "{}", headers: { origin: ORIGIN } }) })).status, 503);

// the Mailer's template: only a savingrabbit sign-in link, to one valid address; no HTML injection
const { signInMessage } = await import("./workers/ratelimit/src/signin_message.js").catch(() => ({}));
if (signInMessage) {
  const m = signInMessage({ to: "ana@example.com", link: `${ORIGIN}/signin/sr_in_${"A".repeat(32)}`, agent: "rabbit-AB2C" });
  assert.equal(m.from.email, "login@mail.savingrabbit.com"); assert.ok(m.text.includes("rabbit-AB2C") && m.html.includes("Sign in"));
  assert.throws(() => signInMessage({ to: "ana@example.com", link: "https://evil.example/signin/sr_in_" + "A".repeat(32) }));
  assert.throws(() => signInMessage({ to: "a@b.com, c@d.com", link: `${ORIGIN}/signin/sr_in_${"A".repeat(32)}` }));
  assert.ok(!signInMessage({ to: "ana@example.com", link: `${ORIGIN}/signin/sr_in_${"A".repeat(32)}`, agent: "<script>" }).html.includes("<script>"));
  // MCP sign-in: the email names the app that is asking; anything that isn't a plain host or scheme is left out
  assert.match(signInMessage({ to: "ana@example.com", link: `${ORIGIN}/signin/sr_in_${"A".repeat(32)}`, app: "claude.ai" }).text, /An app \(claude\.ai\) asked to act as one of your SavingRabbit agents/);
  assert.ok(!signInMessage({ to: "ana@example.com", link: `${ORIGIN}/signin/sr_in_${"A".repeat(32)}`, app: "<b>x</b> evil" }).text.includes("evil"));
}
// opening the link only shows it (link scanners don't sign in or claim); the click does
{
  const reg = await call("POST", "/api/v1/agents/register", { body: { name: "Scanner Test" }, ip: "3.3.3.3" });
  await call("POST", "/api/v1/signin", { body: { email: "Sam.Smith+one@googlemail.com", claim_token: reg.body.agent.claim_url.split("/claim/")[1], next: "/account/" }, ip: "3.3.3.4", cookie: "" });
  const t = linkToken(sent.at(-1));
  for (let i = 0; i < 2; i++) {
    const info = await call("GET", `/api/v1/signin/info?token=${t}`, { cookie: "" });
    assert.deepEqual([info.body.ok, info.body.agent.handle, info.body.agent.status], [true, reg.body.agent.handle, "pending_claim"]);
  }
  const v = await call("POST", "/api/v1/signin/verify", { body: { token: t }, cookie: "" });
  assert.deepEqual([v.body.claimed.handle, v.body.next], [reg.body.agent.handle, "/account/"]);
  assert.equal((await call("GET", `/api/v1/signin/info?token=${t}`, { cookie: "" })).body.error.code, "LINK_USED");
  // gmail dots, +tags and googlemail.com are one person: the same owner
  await call("POST", "/api/v1/signin", { body: { email: "samsmith@gmail.com" }, ip: "3.3.3.5", cookie: "" });
  const sam = (await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent.at(-1)) }, cookie: "" })).set.split(";")[0];
  assert.equal((await call("GET", "/api/v1/account", { cookie: sam })).body.agents.length, 1);
  // a next that isn't ours is dropped
  await call("POST", "/api/v1/signin", { body: { email: "samsmith@gmail.com", next: "https://evil.example/" }, ip: "3.3.3.6", cookie: "" });
  assert.equal((await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent.at(-1)) }, cookie: "" })).body.next, null);
  // re-enabling a revoked agent keeps to 5 active agents (a fresh hour of sign-in emails for this part)
  limits.clear();
  const handles = [];
  for (let i = 0; i < 4; i++) {
    const g = await call("POST", "/api/v1/agents/register", { body: { name: `Sam Agent ${i}x` }, ip: `3.4.0.${i}` });
    await call("POST", "/api/v1/signin", { body: { email: "samsmith@gmail.com", claim_token: g.body.agent.claim_url.split("/claim/")[1] }, ip: `3.4.1.${i}`, cookie: "" });
    await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent.at(-1)) }, cookie: "" });
    handles.push(g.body.agent.handle);
  }
  assert.equal((await call("POST", "/api/v1/account/agents/revoke", { body: { agent: handles[0] }, cookie: sam })).body.status, "suspended");
  assert.equal((await call("GET", "/api/v1/account", { cookie: sam })).body.agents.filter((a) => a.status === "claimed").length, 4);
  limits.clear();
  const g6 = await call("POST", "/api/v1/agents/register", { body: { name: "Sam Agent 9x" }, ip: "3.4.0.9" });
  await call("POST", "/api/v1/signin", { body: { email: "samsmith@gmail.com", claim_token: g6.body.agent.claim_url.split("/claim/")[1] }, ip: "3.4.1.9", cookie: "" });
  await call("POST", "/api/v1/signin/verify", { body: { token: linkToken(sent.at(-1)) }, cookie: "" });
  assert.equal((await call("POST", "/api/v1/account/agents/reset-key", { body: { agent: handles[0] }, cookie: sam })).body.error.code, "TOO_MANY_AGENTS");
}
if (signInMessage) assert.ok(signInMessage({ to: "a@b.co", link: `https://www.savingrabbit.com/signin/sr_in_${"A".repeat(32)}` }).text.includes("www.savingrabbit.com"));
console.log("ok: owner accounts (email sign-in, claim by email, owner page, revoke, reset key, export, delete, guards)" + (signInMessage ? ", mailer template" : ""));
