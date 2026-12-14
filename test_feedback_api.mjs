// node test_feedback_api.mjs : /api/feedback and report_outcome against in-memory Durable Objects (no network).
import assert from "node:assert/strict";
import { feedback, nsName, record, VOTE_MAX } from "./lib/feedback_api.mjs";
import { CaseFeedback, SubmitLimiter } from "./workers/ratelimit/src/limiters.js";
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
const assets = { fetch: async (u) => {
  const path = new URL(u).pathname;
  if (path === "/cases.json") return Response.json({ cases: [...PUBLISHED].map((slug) => ({ slug })) });
  return new Response("{}", { status: PUBLISHED.has(path.replace(/^\/cases\/|\.json$/g, "")) ? 200 : 404 });
} };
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
assert.deepEqual(b, { schema: "savingrabbit.feedback/v2", ok: true, slug: "acme-shopping-1234abcd", worked: 0, copied: 0, agentWorked: 0 });
assert.equal((await get(env, "Bad Slug!")).status, 400);
assert.equal((await get(env, "not-a-published-case")).status, 404);

// a person says "worked" once per case per day (a repeat answers with the counts, counted: false); a copy is a separate act
[st, b] = await json(await post(env, { slug: "acme-shopping-1234abcd", vote: "worked", saved_usd: 212 }));
assert.deepEqual([st, b.counted, b.worked, b.from], [200, true, 1, "person"]);
[st, b] = await json(await post(env, { slug: "acme-shopping-1234abcd", vote: "worked" }));
assert.deepEqual([b.counted, b.worked], [false, 1]);
[st, b] = await json(await post(env, { slug: "acme-shopping-1234abcd", vote: "copied" }));
assert.deepEqual([b.counted, b.copied, b.worked], [true, 1, 1]);

// "didn't work" is private: never in a public answer, kept with its reason for review
[st, b] = await json(await post(env, { slug: "acme-shopping-1234abcd", vote: "didnt", reason: "outdated" }, { "cf-connecting-ip": "5.6.7.8" }));
assert.equal(b.counted, true); assert.ok(!("didnt" in b) && !("agentDidnt" in b), JSON.stringify(b));
assert.equal((await post(env, { slug: "acme-shopping-1234abcd", vote: "didnt", reason: "hate" }, { "cf-connecting-ip": "5.6.7.9" })).status, 400);
[st, b] = await json(await get(env, "acme-shopping-1234abcd"));
assert.ok(!JSON.stringify(b).includes("didnt") && !JSON.stringify(b).includes("reason"));

// the export (token only) has every count: slug and numbers, nothing about anyone
const exp = (token) => feedback({ env: { ...env, FEEDBACK_EXPORT_TOKEN: "t0ken" }, request: new Request(`${SITE}/api/feedback?export=1`, { headers: token ? { authorization: `Bearer ${token}` } : {} }) });
assert.equal((await exp()).status, 403); assert.equal((await exp("wrong")).status, 403);
const all = (await (await exp("t0ken")).json()).cases;
const row = all.find((x) => x.slug === "acme-shopping-1234abcd");
assert.deepEqual([row.worked, row.copied, row.didnt, row.reasons.outdated, row.savedReports, row.savedUsdSum], [1, 1, 1, 1, 1, 212]);
assert.equal(all.length, 2);

// validation, cross-site, content type, unknown cases
assert.equal((await post(env, { slug: "acme-shopping-1234abcd", vote: "maybe" })).status, 400);
assert.equal((await post(env, { slug: "acme-shopping-1234abcd", vote: "copied", from: "agent" }, { origin: "" })).status, 400);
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

// agents: counted apart; one report per network per case per day, and the public number is distinct networks
[st, b] = await json(await post(env, { slug: "xiaoqi-food-delivery-5e989202", vote: "worked", from: "agent" }, { origin: "" }));
assert.deepEqual([st, b.counted, b.agentWorked, b.worked, b.from], [200, true, 1, 0, "agent"]);
[st, b] = await json(await post(env, { slug: "xiaoqi-food-delivery-5e989202", vote: "worked", from: "agent" }, { origin: "" }));
assert.deepEqual([b.counted, b.agentWorked], [false, 1]);                       // the same network again: not counted
[st, b] = await json(await post(env, { slug: "xiaoqi-food-delivery-5e989202", vote: "worked", from: "agent" }, { origin: "", "cf-connecting-ip": "8.8.4.4" }));
assert.deepEqual([b.counted, b.agentWorked], [true, 2]);

// MCP report_outcome: listed with the case tools, counted through record(), unknown slugs refused
const d = { version: { id: "v" }, cases: { listed: true, fixture: false, cases: [{ slug: "acme-shopping-1234abcd" }] } };
const tools = mcpHandle(d, { jsonrpc: "2.0", id: 1, method: "tools/list" }).result.tools.map((t) => t.name);
assert.ok(tools.includes("report_outcome"), tools);
const call = (args, ctx = { env, ip: "1.1.1.1" }) => mcpDispatch(d, { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "report_outcome", arguments: args } }, ctx);
let r = (await call({ slug: "acme-shopping-1234abcd", outcome: "worked", saved_usd: 40 })).result;
assert.equal(r.isError, false); assert.equal(r.structuredContent.agentWorked, 1); assert.match(r.content[0].text, /Counted/);
r = (await call({ slug: "acme-shopping-1234abcd", outcome: "didnt", reason: "outdated" })).result;
assert.equal(r.isError, false); assert.ok(!("agentDidnt" in r.structuredContent));
r = (await call({ slug: "nope-nope-nope", outcome: "worked" })).result;
assert.equal(r.isError, true); assert.equal(r.structuredContent.error.code, "NOT_FOUND");
r = (await call({ slug: "acme-shopping-1234abcd", outcome: "worked" }, { env: {}, ip: "1.1.1.1" })).result;
assert.equal(r.structuredContent.error.code, "FEEDBACK_CLOSED");
// other tools still go through the synchronous handler
assert.ok((await mcpDispatch(d, { jsonrpc: "2.0", id: 3, method: "tools/list" }, {})).result.tools.length > 3);

// a preview's votes never land on production's counters (one Durable Object namespace serves both)
assert.equal(nsName("savingrabbit.com", "a-b-c"), "a-b-c"); assert.equal(nsName("www.savingrabbit.com", "a-b-c"), "a-b-c");
assert.equal(nsName("cases-preview.savingrabbit.pages.dev", "a-b-c"), "cases-preview.savingrabbit.pages.dev|a-b-c");
console.log("ok: feedback public positives only, private reasons, copies, export by token, agent reports apart, report_outcome over MCP");
