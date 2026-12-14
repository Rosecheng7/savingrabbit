// node test_feedback_api.mjs : /api/feedback and report_outcome against in-memory Durable Objects (no network).
import assert from "node:assert/strict";
import { feedback, record, VOTE_MAX } from "./lib/feedback_api.mjs";
import { CaseFeedback, SubmitLimiter } from "./workers/ratelimit/src/index.js";
import { mcpDispatch, mcpHandle } from "./lib/prices_api.mjs";

// A Durable Object namespace in memory: one instance per name, storage as a Map, one request at a time per instance.
function namespace(Cls) {
  const objs = new Map();
  return {
    idFromName: (n) => n,
    get(id) {
      if (!objs.has(id)) {
        const store = new Map();
        const state = { storage: { get: async (k) => store.get(k), put: async (k, v) => { store.set(k, v); }, setAlarm: async () => {}, deleteAll: async () => store.clear() } };
        objs.set(id, { o: new Cls(state), q: Promise.resolve() });
      }
      const slot = objs.get(id);
      return { fetch: (u, init) => (slot.q = slot.q.then(() => slot.o.fetch(new Request(u, init)))) };
    },
  };
}
const PUBLISHED = new Set(["acme-shopping-1234abcd", "xiaoqi-food-delivery-5e989202"]);
const assets = { fetch: async (u) => new Response("{}", { status: PUBLISHED.has(new URL(u).pathname.replace(/^\/cases\/|\.json$/g, "")) ? 200 : 404 }) };
const envOpen = () => ({ CASE_FEEDBACK: namespace(CaseFeedback), SUBMIT_LIMITER: namespace(SubmitLimiter), RATE_SALT: "salt", ASSETS: assets });
const SITE = "https://savingrabbit.com";
const get = (env, slug) => feedback({ env, request: new Request(`${SITE}/api/feedback?slug=${slug}`) });
const post = (env, body, headers = {}) => feedback({ env, request: new Request(`${SITE}/api/feedback`, {
  method: "POST", headers: { "content-type": "application/json", origin: SITE, "cf-connecting-ip": "1.2.3.4", ...headers }, body: JSON.stringify(body) }) });
const json = async (r) => [r.status, await r.json()];

// closed without the binding: the page keeps the buttons hidden
let [st, b] = await json(await get({ ASSETS: assets }, "acme-shopping-1234abcd"));
assert.equal(st, 503); assert.equal(b.error.code, "FEEDBACK_CLOSED");

const env = envOpen();
[st, b] = await json(await get(env, "acme-shopping-1234abcd"));
assert.deepEqual([st, b.worked, b.didnt, b.agentWorked, b.agentDidnt], [200, 0, 0, 0, 0]);
assert.equal((await get(env, "Bad Slug!")).status, 400);
assert.equal((await get(env, "not-a-published-case")).status, 404);

// a person votes once per case per day; the repeat is answered with the counts and counted: false
[st, b] = await json(await post(env, { slug: "acme-shopping-1234abcd", vote: "worked" }));
assert.deepEqual([st, b.counted, b.worked, b.from], [200, true, 1, "person"]);
[st, b] = await json(await post(env, { slug: "acme-shopping-1234abcd", vote: "didnt" }));
assert.deepEqual([st, b.counted, b.worked, b.didnt], [200, false, 1, 0]);
[st, b] = await json(await post(env, { slug: "acme-shopping-1234abcd", vote: "didnt" }, { "cf-connecting-ip": "5.6.7.8" }));
assert.deepEqual([b.counted, b.didnt], [true, 1]);

// validation, cross-site, content type, unknown cases
assert.equal((await post(env, { slug: "acme-shopping-1234abcd", vote: "maybe" })).status, 400);
assert.equal((await post(env, { slug: "acme-shopping-1234abcd", vote: "worked", from: "bot" })).status, 400);
assert.equal((await post(env, { slug: "not-a-published-case", vote: "worked" })).status, 404);
assert.equal((await post(env, { slug: "acme-shopping-1234abcd", vote: "worked" }, { origin: "https://evil.example" })).status, 403);
assert.equal((await feedback({ env, request: new Request(`${SITE}/api/feedback`, { method: "POST", headers: { "content-type": "text/plain", origin: SITE }, body: "x" }) })).status, 415);
assert.equal((await feedback({ env, request: new Request(`${SITE}/api/feedback`, { method: "DELETE" }) })).status, 405);

// per-IP hourly cap for people
const capEnv = envOpen();
for (let i = 0; i < VOTE_MAX; i++) await record(capEnv, "9.9.9.9", `acme-shopping-1234abcd`, "worked");
[st, b] = await record(capEnv, "9.9.9.9", "xiaoqi-food-delivery-5e989202", "worked");
assert.equal(st, 429);
const over = await feedback({ env: capEnv, request: new Request(`${SITE}/api/feedback`, { method: "POST",
  headers: { "content-type": "application/json", origin: SITE, "cf-connecting-ip": "9.9.9.9" }, body: JSON.stringify({ slug: "acme-shopping-1234abcd", vote: "worked" }) }) });
assert.equal(over.status, 429); assert.equal(over.headers.get("retry-after"), "3600");

// agents: counted apart, no per-case limit (many users' agents share one vendor IP)
[st, b] = await json(await post(env, { slug: "xiaoqi-food-delivery-5e989202", vote: "worked", from: "agent" }, { origin: "" }));
[st, b] = await json(await post(env, { slug: "xiaoqi-food-delivery-5e989202", vote: "worked", from: "agent" }, { origin: "" }));
assert.deepEqual([st, b.agentWorked, b.worked, b.from], [200, 2, 0, "agent"]);

// MCP report_outcome: listed with the case tools, counted through record(), unknown slugs refused
const d = { version: { id: "v" }, cases: { listed: true, fixture: false, cases: [{ slug: "acme-shopping-1234abcd" }] } };
const tools = mcpHandle(d, { jsonrpc: "2.0", id: 1, method: "tools/list" }).result.tools.map((t) => t.name);
assert.ok(tools.includes("report_outcome"), tools);
const call = (args, ctx = { env, ip: "1.1.1.1" }) => mcpDispatch(d, { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "report_outcome", arguments: args } }, ctx);
let r = (await call({ slug: "acme-shopping-1234abcd", outcome: "didnt" })).result;
assert.equal(r.isError, false); assert.equal(r.structuredContent.agentDidnt, 1); assert.match(r.content[0].text, /Counted/);
r = (await call({ slug: "nope-nope-nope", outcome: "worked" })).result;
assert.equal(r.isError, true); assert.equal(r.structuredContent.error.code, "NOT_FOUND");
r = (await call({ slug: "acme-shopping-1234abcd", outcome: "worked" }, { env: {}, ip: "1.1.1.1" })).result;
assert.equal(r.structuredContent.error.code, "FEEDBACK_CLOSED");
// other tools still go through the synchronous handler
assert.ok((await mcpDispatch(d, { jsonrpc: "2.0", id: 3, method: "tools/list" }, {})).result.tools.length > 3);

console.log("ok: feedback closed by default, one vote per case per day, cross-site refused, agent reports apart, report_outcome over MCP");
