// MCP sign-in against SQLite (node:sqlite) shaped like D1: discovery, dynamic registration, the authorize -> consent ->
// code -> token flow with PKCE, refresh rotation and reuse, revocation, and the /mcp side (lazy sign-in for Claude-style
// clients and ChatGPT, account tools with a token or an API key, what a token can't do). Run: node test_oauth_api.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import * as G from "./lib/agents_api.mjs";
import * as O from "./lib/oauth_api.mjs";
import { mcp, resetCache } from "./lib/prices_api.mjs";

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
const SLUG = "grok-bot-bills-aaaa1111";
const site = (p) => new URL(`./site${p}`, import.meta.url);
const ASSETS = { fetch: async (u) => {
  const p = new URL(u).pathname;
  if (p === "/cases.json") return Response.json({ listed: true, fixture: false, accounts: true, version: { id: "c1" }, skill: { version: "2.5.0" },
    cases: [{ slug: SLUG, title: { en: "Cut an internet bill" }, need: { en: "Lower my internet bill" }, process: { en: "Asked for the retention offer." }, topic: "bills_subscriptions",
      category: "internet", purchase: { item: "internet plan", merchant: "Acme Net" }, agent: { name: "Grok Bot", slug: "grok-bot" },
      moneyImpact: { saved: { amountUsd: 39 } }, approvedAt: "2026-12-10T00:00:00Z", url: `/cases/${SLUG}/` }] });
  if (fs.existsSync(site(p))) return new Response(fs.readFileSync(site(p)), { headers: { "content-type": "application/json" } });
  return new Response("<html></html>", { status: 404, headers: { "content-type": "text/html" } });
} };
const sent = [];
const limits = new Map();
const env = {
  AGENTS_DB: d1(), RATE_SALT: "salt", ASSETS,
  SUBMIT_LIMITER: { idFromName: (n) => n, get: (id) => ({ fetch: async (u) => {
    const lim = Number(new URL(u).searchParams.get("limit")), win = Number(new URL(u).searchParams.get("window"));
    if (!(lim >= 1 && lim <= 1000 && win >= 1 && win <= 86400)) return new Response("bad", { status: 400 });   // the real limiter's bounds
    const n = (limits.get(id) || 0) + 1; limits.set(id, n);
    return new Response(JSON.stringify({ ok: n <= lim })); } }) },
  MAILER: { signIn: async (m) => { sent.push(m); return { ok: true, id: "m1" }; } },
};
const db = env.AGENTS_DB._db;
const ORIGIN = "https://cases-preview.savingrabbit.pages.dev";
const CLAUDE = "https://claude.ai/api/mcp/auth_callback";

let jar = "";
const req = (method, path, { body, form, headers = {}, origin = ORIGIN, cookie = jar, ip = "1.1.1.1" } = {}) => new Request(path.startsWith("http") ? path : ORIGIN + path, {
  method, redirect: "manual",
  body: form ? new URLSearchParams(form).toString() : body === undefined ? undefined : JSON.stringify(body),
  headers: { "content-type": form ? "application/x-www-form-urlencoded" : "application/json", "cf-connecting-ip": ip,
    ...(origin ? { origin } : {}), ...(cookie ? { cookie } : {}), ...headers } });
const api = async (method, path, opts) => {
  const r = await G.onRequest({ env, request: req(method, path, opts) });
  const text = await r.text();
  let b = null; try { b = JSON.parse(text); } catch { b = text; }
  return { status: r.status, body: b, headers: r.headers };
};
const rpc = async (message, { token, ua = "claude-code/2.1", host = ORIGIN } = {}) => {
  const r = await mcp({ env, request: new Request(`${host}/mcp`, { method: "POST", body: JSON.stringify(message),
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "user-agent": ua, ...(token ? { authorization: `Bearer ${token}` } : {}) } }) });
  const text = await r.text();
  return { status: r.status, headers: r.headers, body: text ? JSON.parse(text) : null };
};
const call = (name, args = {}, opts) => rpc({ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name, arguments: args } }, opts);

async function pkce() {
  const verifier = "v".repeat(20) + Math.random().toString(36).slice(2).padEnd(30, "x");
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  return { verifier, challenge: btoa(String.fromCharCode(...h)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") };
}
const authorizeUrl = (q) => `/api/v1/oauth/authorize?${new URLSearchParams(q)}`;
const signIn = async (email) => {
  await api("POST", "/api/v1/signin", { body: { email }, cookie: "" });
  const r = await api("POST", "/api/v1/signin/verify", { body: { token: sent.at(-1).link.split("/signin/")[1] }, cookie: "" });
  return r.headers.get("set-cookie").split(";")[0];
};

// ------------------------------------------------------------ discovery ---
assert.equal(O.wellKnown(env, req("GET", "/.well-known/mcp.json")), null, "other well-known files stay static");
assert.equal(O.wellKnown({ ...env, MAILER: undefined }, req("GET", "/.well-known/oauth-authorization-server")).status, 404, "off where sign-in is off");
let w = await O.wellKnown(env, req("GET", "/.well-known/oauth-protected-resource/mcp")).json();
assert.deepEqual([w.resource, w.authorization_servers], [`${ORIGIN}/mcp`, [ORIGIN]]);
assert.deepEqual(await O.wellKnown(env, req("GET", "/.well-known/oauth-protected-resource")).json(), w, "both paths, one document");
w = await O.wellKnown(env, req("GET", "/.well-known/oauth-authorization-server")).json();
assert.equal(w.issuer, ORIGIN); assert.deepEqual(w.code_challenge_methods_supported, ["S256"]); assert.deepEqual(w.token_endpoint_auth_methods_supported, ["none"]);
assert.equal(w.authorization_response_iss_parameter_supported, true); assert.equal(w.registration_endpoint, `${ORIGIN}/api/v1/oauth/register`);
assert.equal((await api("POST", "/api/v1/oauth/register", { body: {} })).status, 400);
assert.equal((await G.onRequest({ env: { ...env, MAILER: undefined }, request: req("POST", "/api/v1/oauth/token", { form: {} }) })).status, 503, "closed without email sign-in");

// --------------------------------------------------------- registration ---
for (const bad of ["http://evil.example/cb", "javascript:alert(1)", "https://claude.ai/cb#x", "data:text/html,x", "not a url"]) {
  assert.equal((await api("POST", "/api/v1/oauth/register", { body: { redirect_uris: [bad] } })).body.error, "invalid_redirect_uri", bad);
}
let r = await api("POST", "/api/v1/oauth/register", { body: { redirect_uris: [CLAUDE], client_name: "Claude", token_endpoint_auth_method: "client_secret_post", grant_types: ["authorization_code", "refresh_token"] } });
assert.equal(r.status, 201); assert.equal(r.body.token_endpoint_auth_method, "none", "public clients only"); assert.ok(!("client_secret" in r.body));
const claude = r.body.client_id;
r = await api("POST", "/api/v1/oauth/register", { body: { redirect_uris: ["http://localhost/callback", "cursor://anysphere.cursor-retrieval/oauth/callback"], client_name: "Claude Code" } });
const local = r.body.client_id;
assert.ok(O.redirectOk("cursor://anysphere.cursor-retrieval/oauth/callback") && O.sameRedirect("http://localhost/callback", "http://localhost:3118/callback") && !O.sameRedirect("http://localhost/callback", "http://localhost:3118/other"));

// ------------------------------------------------------------ authorize ---
const p1 = await pkce();
const base = { response_type: "code", client_id: claude, redirect_uri: CLAUDE, code_challenge: p1.challenge, code_challenge_method: "S256", state: "st-1", scope: "agent", resource: `${ORIGIN}/mcp` };
r = await api("GET", authorizeUrl({ ...base, client_id: "sr_cl_nope" }));
assert.equal(r.status, 400); assert.match(r.body, /isn&#39;t registered/, "unknown app: told on the page, never redirected");
r = await api("GET", authorizeUrl({ ...base, redirect_uri: "https://evil.example/cb" }));
assert.equal(r.status, 400); assert.equal(r.headers.get("location"), null, "a redirect it didn't register is never followed");
// errors before the person saw the request stay on our page: with open registration, redirecting them would be an open redirect
r = await api("POST", "/api/v1/oauth/register", { body: { redirect_uris: ["https://evil.example/phish"] } });
for (const q of [{ client_id: r.body.client_id, redirect_uri: "https://evil.example/phish", response_type: "token" }, { code_challenge_method: "plain" },
                 { resource: "https://elsewhere.example/mcp" }, { response_type: "token" }]) {
  const e = await api("GET", authorizeUrl({ ...base, ...q }));
  assert.deepEqual([e.status, e.headers.get("location")], [400, null], JSON.stringify(q));
}
r = await api("GET", authorizeUrl(base));
assert.equal(r.status, 302); const page = new URL(r.headers.get("location"));
assert.match(page.pathname, /^\/authorize\/sr_rq_[A-Za-z0-9]{24}$/); const rq = page.pathname.split("/").pop();
const rqCookie = r.headers.get("set-cookie").split(";")[0];
assert.equal(rqCookie, `sr_oauth=${rq}`, "the browser that started it is remembered");
assert.ok(!JSON.stringify(db.prepare("SELECT * FROM oauth_requests").all()).includes(rq), "request ids stored as hashes");
r = await api("GET", authorizeUrl({ ...base, client_id: local, redirect_uri: "http://localhost:51234/callback" }), { headers: { "accept-language": "zh-CN,zh;q=0.9" } });
assert.match(r.headers.get("location"), /\/zh\/authorize\/sr_rq_/, "loopback port is free; Chinese browsers get the Chinese page");

// the consent page: signed out, it asks for an email that brings the person back here
r = await api("GET", `/api/v1/oauth/request?id=${rq}`, { cookie: "" });
assert.deepEqual([r.body.signedIn, r.body.app.host, r.body.app.known], [false, "claude.ai", "Claude"]);
r = await api("POST", "/api/v1/signin", { body: { email: "ana@example.com", next: `/authorize/${rq}` }, cookie: "" });
assert.equal(r.status, 200);
r = await api("POST", "/api/v1/signin/verify", { body: { token: sent.at(-1).link.split("/signin/")[1] }, cookie: "" });
assert.equal(r.body.next, `/authorize/${rq}`, "the email link returns to the waiting app");
assert.equal(sent.at(-1).app, "Claude", "the sign-in email names the app that is asking");
const session1 = r.headers.get("set-cookie").split(";")[0];
jar = `${session1}; ${rqCookie}`;
r = await api("GET", `/api/v1/oauth/request?id=${rq}`);
assert.deepEqual([r.body.signedIn, r.body.startedHere, r.body.email, r.body.agents, r.body.canAddAgent, r.body.suggested], [true, true, "ana@example.com", [], true, null]);
// a browser that didn't start the request (a link someone sent, or the email opened elsewhere) must say so on purpose
assert.equal((await api("GET", `/api/v1/oauth/request?id=${rq}`, { cookie: session1 })).body.startedHere, false);
assert.equal((await api("POST", "/api/v1/oauth/approve", { body: { request: rq, agent: "new" }, cookie: session1 })).body.error.code, "CONFIRM_ELSEWHERE");

// approve: same origin and the owner's session only; it makes a linked agent and returns the code to the app
assert.equal((await api("POST", "/api/v1/oauth/approve", { body: { request: rq, agent: "new" }, origin: "https://evil.example" })).status, 403);
assert.equal((await api("POST", "/api/v1/oauth/approve", { body: { request: rq, agent: "new" }, cookie: "" })).body.error.code, "SIGN_IN");
assert.equal((await api("POST", "/api/v1/oauth/approve", { body: { request: rq, agent: "rabbit-NOPE" } })).body.error.code, "AGENT_NOT_FOUND");
r = await api("POST", "/api/v1/oauth/approve", { body: { request: rq, agent: "new" } });
assert.equal(r.status, 200); const handle = r.body.agent;
let back = new URL(r.body.redirect);
assert.deepEqual([back.origin + back.pathname, back.searchParams.get("state"), back.searchParams.get("iss")], [CLAUDE, "st-1", ORIGIN]);
const code = back.searchParams.get("code");
const ag = db.prepare("SELECT * FROM agents WHERE handle = ?").get(handle);
assert.deepEqual([ag.status, ag.client], ["claimed", "claude"]); assert.match(ag.name, /^Claude app [A-Z0-9]{4}$/);
assert.equal((await api("POST", "/api/v1/oauth/approve", { body: { request: rq, agent: "new" } })).body.error.code, "REQUEST_USED", "answered once");
assert.equal((await api("GET", `/api/v1/oauth/request?id=${rq}`)).status, 410);

// ---------------------------------------------------------------- token ---
const tok = (form, opts) => api("POST", "/api/v1/oauth/token", { form, origin: null, cookie: "", ...opts });
assert.equal((await tok({ grant_type: "authorization_code", code, client_id: "sr_cl_nope", redirect_uri: CLAUDE, code_verifier: p1.verifier })).body.error, "invalid_client");
assert.equal((await tok({ grant_type: "authorization_code", code, client_id: claude, redirect_uri: CLAUDE, code_verifier: "w".repeat(43) })).body.error, "invalid_grant", "PKCE");
assert.equal((await tok({ grant_type: "authorization_code", code, client_id: claude, redirect_uri: "https://claude.ai/other", code_verifier: p1.verifier })).body.error, "invalid_grant");
assert.equal((await tok({ grant_type: "password", client_id: claude })).body.error, "unsupported_grant_type");
r = await tok({ grant_type: "authorization_code", code, client_id: claude, redirect_uri: CLAUDE, code_verifier: p1.verifier, resource: `${ORIGIN}/mcp` });
assert.equal(r.status, 200); assert.equal(r.headers.get("cache-control"), "no-store");
assert.deepEqual([r.body.token_type, r.body.expires_in, r.body.scope], ["Bearer", 3600, "agent"]);
let access = r.body.access_token, refresh = r.body.refresh_token;
assert.match(access, /^sr_at_/); assert.match(refresh, /^sr_rt_/);
assert.ok(!JSON.stringify(db.prepare("SELECT * FROM oauth_tokens").all()).includes(access), "tokens stored as hashes");

// --------------------------------------------------------------- the MCP ---
r = await rpc({ jsonrpc: "2.0", id: 1, method: "tools/list" });
const listed = r.body.result.tools;
const acct = listed.filter((t) => t.name.startsWith("account_"));
assert.deepEqual(acct.map((t) => t.name), ["account_home", "account_report_outcome", "account_share_find"]);
assert.deepEqual(acct[0]._meta.securitySchemes, [{ type: "oauth2", scopes: ["agent"] }]);
assert.deepEqual(listed.find((t) => t.name === "find_cases")._meta.securitySchemes, [{ type: "noauth" }]);
assert.match((await rpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} })).body.result.instructions, /account_home/);
r = await call("list_models");
assert.deepEqual([r.status, r.body.result.isError], [200, false], "reading stays anonymous");

// lazy sign-in: an HTTP 401 for Claude-style clients, a tool result for ChatGPT
r = await call("account_home");
assert.equal(r.status, 401);
assert.match(r.headers.get("www-authenticate"), new RegExp(`^Bearer error="invalid_token", .*resource_metadata="${ORIGIN}/\\.well-known/oauth-protected-resource/mcp", scope="agent"$`));
r = await call("account_home", {}, { ua: "openai-mcp/1.0.0" });
assert.equal(r.status, 200); assert.equal(r.body.result.isError, true);
assert.match(r.body.result._meta["mcp/www_authenticate"][0], /^Bearer resource_metadata="[^"]+\/mcp", error="insufficient_scope", error_description="[^"]+"/);
r = await rpc([{ jsonrpc: "2.0", id: 1, method: "tools/list" }, { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "account_home", arguments: {} } }]);
assert.equal(r.status, 401, "a batch with an account call signs in first");

// with the token: the account tools act as the agent the person picked
r = await call("account_home", {}, { token: access });
assert.equal(r.status, 200); assert.equal(r.body.result.isError, false);
assert.equal(r.body.result.structuredContent.account.handle, handle); assert.match(r.body.result.content[0].text, new RegExp(`Signed in as ${handle} \\(claimed\\)`));
r = await call("account_report_outcome", { slug: SLUG, outcome: "worked", saved_usd: 39 }, { token: access });
const confirmUrl = r.body.result.structuredContent.confirmUrl;
assert.match(r.body.result.content[0].text, /counts only after your person confirms/); assert.ok(confirmUrl.includes("/confirm/sr_ok_"));
// the app holds the confirm link but can't use it: confirming needs the person's session on savingrabbit.com
r = await api("POST", "/api/v1/confirm", { body: { token: confirmUrl.split("/").pop(), answer: "yes" }, cookie: "" });
assert.equal(r.body.error.code, "SIGN_IN");
r = await api("POST", "/api/v1/confirm", { body: { token: confirmUrl.split("/").pop(), answer: "yes" } });
assert.deepEqual([r.body.state, r.body.counts], ["confirmed", true], "the person confirms it");
r = await call("account_share_find", { story: "My agent found a $39 duplicate fee on my internet bill and the company refunded it after one chat.", company: "Acme Net", saved_usd: 39 }, { token: access });
assert.match(r.body.result.structuredContent.find.approveUrl, /\/confirm\/sr_ok_/);
assert.equal((await call("account_home", {}, { token: access, host: "https://www.savingrabbit.example" })).status, 401, "a token is for this origin's /mcp only");
assert.equal((await call("account_home", {}, { token: "sr_at_" + "A".repeat(40) })).status, 401);
assert.equal((await rpc({ jsonrpc: "2.0", id: 1, method: "tools/list" }, { token: "sr_at_garbage" })).status, 401, "a bad token of ours is refused on every call, so the app signs in again");
assert.equal((await rpc({ jsonrpc: "2.0", id: 1, method: "tools/list" }, { token: "ghp_someoneElsesKey" })).status, 200, "another service's key leaves reads anonymous");
assert.equal((await call("account_home", {}, { token: "ghp_someoneElsesKey" })).status, 401);

// an agent's own API key works on /mcp too
r = await api("POST", "/api/v1/agents/register", { body: { name: "Shell Helper" }, cookie: "" });
const key = r.body.agent.api_key;
r = await call("account_home", {}, { token: key });
assert.equal(r.body.result.structuredContent.account.status, "pending_claim");
assert.match((await call("account_share_find", { story: "x".repeat(80) }, { token: key })).body.result.content[0].text, /NOT_CLAIMED/);

// -------------------------------------------------------------- refresh ---
r = await tok({ grant_type: "refresh_token", refresh_token: refresh, client_id: claude });
assert.equal(r.status, 200); const refresh2 = r.body.refresh_token; access = r.body.access_token;
assert.notEqual(refresh2, refresh, "rotated");
assert.equal((await tok({ grant_type: "refresh_token", refresh_token: refresh, client_id: claude })).body.error, "invalid_grant", "a used refresh token is done");
assert.equal((await call("account_home", {}, { token: access })).status, 200, "a quick retry doesn't end the grant");
db.prepare("UPDATE oauth_tokens SET used_at = ? WHERE used_at IS NOT NULL").run(new Date(Date.now() - 5 * 60e3).toISOString());
assert.equal((await tok({ grant_type: "refresh_token", refresh_token: refresh, client_id: claude })).body.error, "invalid_grant");
assert.equal((await call("account_home", {}, { token: access })).status, 401, "an old refresh token coming back ends the grant: someone had a copy");
assert.equal((await tok({ grant_type: "refresh_token", refresh_token: refresh2, client_id: claude })).body.error, "invalid_grant");

// a code used twice ends what it gave
const reconnect = async (agent, client = claude, redirect = CLAUDE) => {
  const p = await pkce();
  const az = await api("GET", authorizeUrl({ ...base, client_id: client, redirect_uri: redirect, code_challenge: p.challenge }));
  const id = new URL(az.headers.get("location")).pathname.split("/").pop();
  const here = { cookie: `${session1}; ${az.headers.get("set-cookie").split(";")[0]}` };
  const info = await api("GET", `/api/v1/oauth/request?id=${id}`, here);
  const a = await api("POST", "/api/v1/oauth/approve", { body: { request: id, agent: agent ?? info.body.suggested }, ...here });
  if (!a.body.ok) return { info, approve: a };
  const c = new URL(a.body.redirect).searchParams.get("code");
  const t = await tok({ grant_type: "authorization_code", code: c, client_id: client, redirect_uri: redirect, code_verifier: p.verifier });
  return { info, approve: a, code: c, verifier: p.verifier, ...t.body };
};
let g = await reconnect();
assert.equal(g.info.body.suggested, handle, "reconnecting from the same app suggests the same agent");
assert.equal(g.approve.body.agent, handle);
assert.equal((await call("account_home", {}, { token: g.access_token })).status, 200);
assert.equal((await tok({ grant_type: "authorization_code", code: g.code, client_id: claude, redirect_uri: CLAUDE, code_verifier: g.verifier })).body.error, "invalid_grant");
assert.equal((await call("account_home", {}, { token: g.access_token })).status, 401, "code replay revokes the grant");

// the owner page lists the app; revoking the agent ends its access; a key reset ends it too
g = await reconnect(handle);
r = await api("GET", "/api/v1/account");
assert.deepEqual(r.body.agents.find((a) => a.handle === handle).apps.map((x) => x.app), ["Claude"]);
await api("POST", "/api/v1/account/agents/revoke", { body: { agent: handle } });
assert.equal((await call("account_home", {}, { token: g.access_token })).status, 401);
assert.equal((await tok({ grant_type: "refresh_token", refresh_token: g.refresh_token, client_id: claude })).body.error, "invalid_grant");
await api("POST", "/api/v1/account/agents/reset-key", { body: { agent: handle } });   // back to claimed, with a new key
g = await reconnect(handle);
assert.equal((await call("account_home", {}, { token: g.access_token })).status, 200);
r = await api("POST", "/api/v1/account/agents/reset-key", { body: { agent: handle } });
assert.match(r.body.important, /Apps connected as this agent were signed out/);
assert.equal((await call("account_home", {}, { token: g.access_token })).status, 401);

// RFC 7009 revocation
g = await reconnect(handle);
assert.equal((await api("POST", "/api/v1/oauth/revoke", { form: { token: g.refresh_token }, origin: null, cookie: "" })).status, 200);
assert.equal((await call("account_home", {}, { token: g.access_token })).status, 401);
assert.equal((await api("POST", "/api/v1/oauth/revoke", { form: { token: "sr_rt_nope" }, origin: null, cookie: "" })).status, 200, "same answer for unknown tokens");

// deny: the app hears access_denied
{
  const loc3 = new URL((await api("GET", authorizeUrl(base))).headers.get("location"));
  r = await api("POST", "/api/v1/oauth/deny", { body: { request: loc3.pathname.split("/").pop() } });
  const u = new URL(r.body.redirect);
  assert.deepEqual([u.searchParams.get("error"), u.searchParams.get("state"), u.searchParams.get("iss")], ["access_denied", "st-1", ORIGIN]);
}

// a refresh racing a key reset: tokens minted under the old generation never work (bump the generation alone to show it)
g = await reconnect(handle);
db.prepare("UPDATE agents SET app_epoch = app_epoch + 1 WHERE handle = ?").run(handle);
assert.equal((await call("account_home", {}, { token: g.access_token })).status, 401);
assert.equal((await tok({ grant_type: "refresh_token", refresh_token: g.refresh_token, client_id: claude })).body.error, "invalid_grant");
// a code minted before a revoke and reset can't be exchanged after them
{
  const p = await pkce();
  const az = await api("GET", authorizeUrl({ ...base, code_challenge: p.challenge }));
  const id = new URL(az.headers.get("location")).pathname.split("/").pop();
  const a = await api("POST", "/api/v1/oauth/approve", { body: { request: id, agent: handle }, cookie: `${session1}; ${az.headers.get("set-cookie").split(";")[0]}` });
  await api("POST", "/api/v1/account/agents/revoke", { body: { agent: handle } });
  await api("POST", "/api/v1/account/agents/reset-key", { body: { agent: handle } });
  const t = await tok({ grant_type: "authorization_code", code: new URL(a.body.redirect).searchParams.get("code"), client_id: claude, redirect_uri: CLAUDE, code_verifier: p.verifier });
  assert.equal(t.body.error, "invalid_grant");
}
// two clicks on one request: one agent, one code
{
  const az = await api("GET", authorizeUrl(base));
  const id = new URL(az.headers.get("location")).pathname.split("/").pop();
  const before = db.prepare("SELECT COUNT(*) AS n FROM agents").get().n;
  const opts = { body: { request: id, agent: "new" }, cookie: `${session1}; ${az.headers.get("set-cookie").split(";")[0]}` };
  const both = await Promise.all([api("POST", "/api/v1/oauth/approve", opts), api("POST", "/api/v1/oauth/approve", opts)]);
  assert.deepEqual(both.map((x) => x.status).sort(), [200, 410]);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM agents").get().n, before + 1, "no orphan agent");
}
// a scheme named like a service is an app on this device, never that service
assert.deepEqual([O.describeApp("claude.ai:/cb").known, O.describeApp("claude.ai:/cb").local, O.describeApp("claude.ai:/cb").host], [null, true, "claude.ai:"]);
// one network: an IPv6 /64 shares a limit
const net = (a) => O.netOf(new Request(ORIGIN, { headers: { "cf-connecting-ip": a } }));
assert.equal(net("2001:db8:1:2::5"), net("2001:0db8:0001:0002:ffff::9")); assert.equal(net("1.2.3.4"), "1.2.3.4");

// the 5-agent limit holds for new agents made by apps, even when approvals arrive together
{
  const n = db.prepare("SELECT COUNT(*) AS n FROM agents WHERE owner_id = ? AND status != 'suspended'").get(ag.owner_id).n;
  const runs = await Promise.all(Array.from({ length: 8 }, () => reconnect("new")));
  assert.equal(runs.filter((x) => x.access_token).length, 5 - n, "concurrent approvals stop at the limit");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM agents WHERE owner_id = ? AND status != 'suspended'").get(ag.owner_id).n, 5);
}
g = await reconnect("new");
assert.equal(g.approve.body.error.code, "TOO_MANY_AGENTS");
assert.equal(g.info.body.canAddAgent, false);

// another person can't pick Ana's agent; deleting Ana's account ends every app's access
const bob = await signIn("bob@example.com");
{
  const p = await pkce();
  const loc4 = new URL((await api("GET", authorizeUrl({ ...base, code_challenge: p.challenge }))).headers.get("location"));
  r = await api("POST", "/api/v1/oauth/approve", { body: { request: loc4.pathname.split("/").pop(), agent: handle, elsewhere: true }, cookie: bob });
  assert.equal(r.body.error.code, "AGENT_NOT_FOUND");
}
g = await reconnect(handle);
await api("POST", "/api/v1/account/delete", { body: { confirm: "delete" } });
assert.equal((await call("account_home", {}, { token: g.access_token })).status, 401);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM oauth_tokens WHERE owner_id = ?").get(ag.owner_id).n, 0);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM oauth_codes WHERE owner_id = ?").get(ag.owner_id).n, 0);

// where accounts are off (production), /mcp is unchanged: no account tools, Authorization ignored
resetCache();
const off = { ...env, AGENTS_DB: undefined };
r = await mcp({ env: off, request: new Request(`${ORIGIN}/mcp`, { method: "POST", body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  headers: { "content-type": "application/json", authorization: "Bearer garbage" } }) });
assert.equal(r.status, 200);
assert.ok(!(await r.json()).result.tools.some((t) => t.name.startsWith("account_")));

console.log("ok: MCP sign-in (discovery, registration, consent, PKCE, tokens, refresh rotation and reuse, revocation, lazy sign-in for Claude and ChatGPT, account tools, limits)");
