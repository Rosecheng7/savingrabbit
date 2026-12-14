// node test_drafts.mjs : short draft links (store, redirect, expiry, checks) and the MCP paths that use them.
import assert from "node:assert/strict";
import { CODE, clientFamily, drafts, newCode, shortLink, storeDraft } from "./lib/drafts_api.mjs";
import { SubmitLimiter, CaseFeedback } from "./workers/ratelimit/src/limiters.js";
import { mcpDispatch } from "./lib/prices_api.mjs";

function namespace(Cls) {
  const objs = new Map();
  return { idFromName: (n) => n, get(id) {
    if (!objs.has(id)) { const store = new Map(); objs.set(id, new Cls({ storage: { get: async (k) => store.get(k), put: async (k, v) => { store.set(k, v); }, setAlarm: async () => {}, deleteAll: async () => store.clear() } })); }
    const o = objs.get(id); return { fetch: (u, init) => o.fetch(new Request(u, init)) };
  } };
}
const kv = () => { const m = new Map(); return { get: async (k) => (m.has(k) ? m.get(k) : null), put: async (k, v, o) => { m.set(k, v); kv.last = o; }, m }; };
const env = { DRAFTS: kv(), SUBMIT_LIMITER: namespace(SubmitLimiter), CASE_FEEDBACK: namespace(CaseFeedback), RATE_SALT: "s",
              ASSETS: { fetch: async () => Response.json({ submissionsOpen: false, cases: [] }) } };

for (let i = 0; i < 50; i++) assert.match(newCode(), CODE);
assert.equal(clientFamily("Claude-User/1.0"), "claude"); assert.equal(clientFamily("openai-mcp/1.0"), "chatgpt"); assert.equal(clientFamily("x"), "other");

// store: checked like share_case, kept 7 days, a short link back
let r = await storeDraft(env, { story: "Comcast raised my bill; my agent called and got $40/mo off." }, { ip: "1.1.1.1", ua: "Claude-User/1.0", origin: "https://savingrabbit.com", submissionsOpen: false });
assert.equal(r.status, 201); assert.match(r.body.url, /^https:\/\/savingrabbit\.com\/s\/[23456789A-HJ-NP-Z]{8}$/); assert.ok(r.body.url.length < 40);
assert.equal(r.body.expiresInDays, 7); assert.equal(kv.last.expirationTtl, 7 * 86400); assert.equal(r.body.submissionsOpen, false);
assert.ok(r.body.notes.some((n) => n.includes("Submissions open soon")));
const stored = JSON.parse(env.DRAFTS.m.get(r.body.code));
assert.deepEqual([stored.draft.via, stored.draft.client], ["agent", "claude"]);
// personal details are refused, nothing stored
const before = env.DRAFTS.m.size;
r = await storeDraft(env, { story: "Call me at 415-555-0132" }, { ip: "1.1.1.1" });
assert.equal(r.status, 400); assert.equal(r.body.error.code, "PERSONAL_DETAILS"); assert.equal(env.DRAFTS.m.size, before);
// closed without the binding
assert.equal((await storeDraft({}, { story: "x" })).status, 503);

// /s/<code> opens the filled form; unknown or expired codes say so
const code = [...env.DRAFTS.m.keys()][0];
let res = await shortLink({ request: new Request(`https://savingrabbit.com/s/${code}`), env, params: { code } });
assert.equal(res.status, 302); assert.match(res.headers.get("location"), /^\/cases\/submit\/#draft=/); assert.equal(res.headers.get("referrer-policy"), "no-referrer");
const back = JSON.parse(Buffer.from(res.headers.get("location").split("#draft=")[1], "base64url").toString());
assert.match(back.story, /Comcast/);
res = await shortLink({ request: new Request("https://savingrabbit.com/s/ZZZZZZZZ"), env, params: { code: "ZZZZZZZZ" } });
assert.equal(res.headers.get("location"), "/cases/submit/#expired");
res = await shortLink({ request: new Request("https://savingrabbit.com/s/bad"), env, params: { code: "bad" } });
assert.equal(res.headers.get("location"), "/cases/submit/#expired");

// REST endpoint
res = await drafts({ request: new Request("https://savingrabbit.com/api/v1/drafts", { method: "POST", body: JSON.stringify({ story: "Got a $25 credit after an outage." }) }), env });
assert.equal(res.status, 201);
assert.equal((await drafts({ request: new Request("https://savingrabbit.com/api/v1/drafts"), env })).status, 405);

// MCP share_case: short link with DRAFTS, the long one without
const d = { version: { id: "v" }, cases: { listed: true, fixture: false, submissionsOpen: false, cases: [{ slug: "acme-shopping-1234abcd" }] } };
const call = (ctx, name, args) => mcpDispatch(d, { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }, ctx);
let m = (await call({ env, ip: "2.2.2.2", ua: "Claude-User/1.0", origin: "https://savingrabbit.com" }, "share_case", { story: "Got a $25 credit." })).result;
assert.match(m.structuredContent.url, /\/s\/[23456789A-HJ-NP-Z]{8}$/);
m = (await call({ env: {}, ip: "2.2.2.2" }, "share_case", { story: "Got a $25 credit." })).result;
assert.match(m.structuredContent.url, /#draft=/); assert.equal(m.structuredContent.submissionsOpen, false);

// report_outcome(worked) carries the share ask: the tool result is what the agent reads most closely
m = (await call({ env, ip: "3.3.3.3" }, "report_outcome", { slug: "acme-shopping-1234abcd", outcome: "worked" })).result;
assert.equal(m.structuredContent.next.tool, "share_case"); assert.match(m.content[0].text, /Next: The user just got a result/);
m = (await call({ env, ip: "3.3.3.3" }, "report_outcome", { slug: "acme-shopping-1234abcd", outcome: "didnt" })).result;
assert.ok(!m.structuredContent.next);
console.log("ok: short draft links (store, 7 days, redirect, expiry, checks), MCP short/long share, share ask after a win");
