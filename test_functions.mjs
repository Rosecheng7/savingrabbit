// Self-check for the Pages Functions: resolve, version pin, REST, MCP and content negotiation.
// Run: node test_functions.mjs [site-dir]   (test_build_prices.py runs it against its fixture build)
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import * as A from "./lib/prices_api.mjs";

const SITE = process.argv[2] || path.join(path.dirname(new URL(import.meta.url).pathname), "site");
const TYPES = { ".html": "text/html; charset=utf-8", ".md": "text/markdown", ".json": "application/json", ".txt": "text/plain" };

// Pages-like asset server: directories serve index.html, missing files fall back to the home page (SPA mode).
const ASSETS = {
  async fetch(input) {
    const url = input instanceof Request ? input.url : input;  // Pages' ASSETS takes a URL or a Request
    let p = path.join(SITE, decodeURIComponent(new URL(url).pathname));
    if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
    if (!fs.existsSync(p)) p = path.join(SITE, "index.html");
    if (!fs.existsSync(p)) return new Response("not found", { status: 404, headers: { "content-type": "text/html" } });
    return new Response(fs.readFileSync(p), { headers: { "content-type": TYPES[path.extname(p)] || "application/octet-stream" } });
  },
};
const env = { ASSETS };
const ctx = (url, init = {}) => {
  const request = new Request(new URL(url, "https://savingrabbit.com"), init);
  return { request, env, next: () => ASSETS.fetch(request.url) };
};
if (!fs.existsSync(path.join(SITE, "index.html"))) fs.writeFileSync(path.join(SITE, "index.html"), "<!doctype html><title>home</title>");

const d = A.indexData(JSON.parse(fs.readFileSync(path.join(SITE, "prices.json"), "utf8")));
const V = d.version.id;

// resolve: exact, ambiguous (never guessed), not found
let r = A.call(d, "resolve", { q: "DeepSeek V4.1 Flash" });
assert.equal(r.body.status, "RESOLVED");
assert.equal(r.body.model.slug, "deepseek-v4.1-flash");
r = A.call(d, "resolve", { q: "deepseek flash" });
assert.equal(r.status, 200);
assert.equal(r.body.status, "NEEDS_CLARIFICATION");
assert.ok(r.body.candidates.length >= 2 && !r.body.model);
assert.equal(A.call(d, "resolve", { q: "no such model 9000" }).body.error.code, "MODEL_NOT_FOUND");
// ambiguous name through prices returns candidates and no prices
r = A.call(d, "prices", { model: "deepseek flash" });
assert.equal(r.body.status, "NEEDS_CLARIFICATION");
assert.deepEqual(r.body.providers, []);

// free=true: free tiers only, unranked; BlockRun free rows carry the no-key call
r = A.call(d, "prices", { model: "deepseek-v4.1-flash", free: "true" });
assert.equal(r.body.free, true);
assert.deepEqual(r.body.providers.map((p) => p.providerId), ["openrouter"]);
assert.ok(r.body.providers.every((p) => p.free && !("rank" in p)));
r = A.call(d, "prices", { model: "deepseek-v4.1-flash-1017", free: true });
assert.equal(r.body.providers[0].noKey, true);
assert.match(r.body.providers[0].curl, /blockrun\.ai\/api\/v1\/chat\/completions/);
assert.deepEqual(r.body.providers[0].call, { baseUrl: "https://blockrun.ai/api/v1", model: "deepseek/deepseek-v4.1-flash-1017",
  apiKeyEnv: null, auth: "none", docs: "https://blockrun.ai/free", source: "blockrun" });
assert.equal(A.call(d, "prices", { model: "Mystery 9B", free: "1" }).body.model.slug, "not-in-models-dev-9b");
assert.equal(A.call(d, "prices", { model: "Mystery 9B" }).body.error.code, "MODEL_NOT_FOUND");

// cheapest: constraint filtering across models, ranked, call recipe on every row (null when undocumented)
r = A.call(d, "cheapest", {});
assert.equal(r.body.schema, "savingrabbit.cheapest/v1");
const all = r.body.results;
assert.ok(all.length >= 5 && all.every((x) => "call" in x && x.source.fetchedAt));
assert.deepEqual(all.map((x) => Number(x.blended)), [...all.map((x) => Number(x.blended))].sort((a, b) => a - b));
assert.equal(all[0].rank, 1);
assert.equal(all[0].provider, "OpenRouter");  // 1017 checkpoint at $0.02/$0.20
r = A.call(d, "cheapest", { needs: "tools" });  // only rows whose listing states tool_call: true
assert.deepEqual(r.body.results.map((x) => x.providerId).sort(), ["deepinfra", "fireworks-ai", "openrouter"]);
assert.ok(r.body.results.every((x) => x.capabilities.tools === true) && r.body.excluded.capability > 0);
r = A.call(d, "cheapest", { needs: "tools,vision" });
assert.deepEqual(r.body.results.map((x) => x.providerId), ["openrouter"]);
assert.equal(r.body.results[0].call.baseUrl, "https://openrouter.ai/api/v1");
r = A.call(d, "cheapest", { needs: "vision" });  // BlockRun's feed tags vision
assert.ok(r.body.results.some((x) => x.isBlockRun && x.call.baseUrl === "https://api.blockrun.ai/v1"));
r = A.call(d, "cheapest", { needs: "tools", min_context: "200000" });  // Fireworks lists 131,072
assert.deepEqual(r.body.results.map((x) => x.providerId).sort(), ["deepinfra", "openrouter"]);
r = A.call(d, "cheapest", { max_blended: "0.2" });
assert.ok(r.body.results.length && r.body.results.every((x) => Number(x.blended) <= 0.2) && r.body.excluded.overBudget > 0);
r = A.call(d, "cheapest", { preset: "coding" });
assert.ok(r.body.results.every((x) => x.cacheRead != null) && r.body.excluded.noPriceForPreset > 0);
assert.equal(A.call(d, "cheapest", { family: "Kimi" }).body.status, "NO_MATCH");
r = A.call(d, "cheapest", { free: "true" });
assert.ok(r.body.results.length === 3 && r.body.results.every((x) => x.free && x.rank === 1));
assert.ok(r.body.results.find((x) => x.isBlockRun).call.auth === "none");
r = A.call(d, "cheapest", { needs: "tools,telepathy" });
assert.equal(r.status, 400);
assert.deepEqual(r.body.error.allowed, ["tools", "vision", "reasoning"]);
assert.equal(A.call(d, "cheapest", { min_context: "lots" }).status, 400);
assert.equal(A.call(d, "cheapest", { max_blended: "-1" }).status, 400);
assert.equal(A.call(d, "cheapest", { limit: "99" }).status, 400);
assert.equal(A.call(d, "cheapest", { limit: "2" }).body.results.length, 2);
// a row with no documented base URL keeps call: null
assert.equal(A.call(d, "prices", { model: "deepseek-v4.1-flash" }).body.providers.find((x) => x.providerId === "deepinfra").call, null);

// version pin: current is fine, stale is 409 with the current version
assert.equal(A.call(d, "models", { version: V }).status, 200);
r = A.call(d, "prices", { model: "deepseek-v4.1-flash", version: "0000stale0000" });
assert.equal(r.status, 409);
assert.equal(r.body.schema, "savingrabbit.error/v1");
assert.equal(r.body.error.code, "VERSION_CHANGED");
assert.equal(r.body.error.current, V);

// REST: ranking, decimal strings, headers, ETag, typed errors
let res = await A.api(ctx("/api/v1/prices?model=deepseek-v4.1-flash&preset=coding"));
assert.equal(res.status, 200);
assert.equal(res.headers.get("x-savingrabbit-version"), V);
assert.match(res.headers.get("cache-control"), /max-age=60/);
const etag = res.headers.get("etag");
let body = await res.json();
assert.equal(body.schema, "savingrabbit.prices/v1");
assert.equal(body.preset.name, "coding");
assert.equal(typeof body.providers[0].input, "string");
assert.ok(body.providers[0].source.url && body.providers[0].source.fetchedAt);
assert.ok(body.cheapest.every((c) => c.rank === 1));
const ranks = body.providers.map((p) => p.rank);
assert.deepEqual(ranks.filter((x) => x != null), [...ranks.filter((x) => x != null)].sort((a, b) => a - b));
res = await A.api(ctx("/api/v1/prices?model=deepseek-v4.1-flash&preset=coding", { headers: { "if-none-match": etag } }));
assert.equal(res.status, 304);
res = await A.api(ctx("/api/v1/prices?model=deepseek-v4.1-flash&preset=coding", { headers: { "if-none-match": `W/${etag}` } }));
assert.equal(res.status, 304);
res = await A.api(ctx("/api/v1/prices?model=deepseek-v4.1-flash&version=stale"));
assert.equal(res.status, 409);
assert.equal(res.headers.get("x-savingrabbit-version"), V);
res = await A.api(ctx("/api/v1/prices?model=deepseek-v4.1-flash&preset=cheap"));
body = await res.json();
assert.equal(res.status, 400);
assert.equal(body.error.code, "INVALID_PARAMETER");
assert.deepEqual(body.error.allowed, ["chat", "coding", "long_output"]);
assert.equal((await A.api(ctx("/api/v1/nope"))).status, 404);
body = await (await A.api(ctx("/api/v1/models"))).json();
assert.equal(body.schema, "savingrabbit.models/v1");
assert.equal(body.count, d.models.length);

res = await A.api(ctx("/api/v1/cheapest?needs=tools&min_context=200000"));
assert.equal(res.status, 200);
assert.equal(res.headers.get("access-control-allow-origin"), "*");
assert.equal((await res.json()).results.length, 2);
// changes: the change log loads with the data; since filters, bad dates are typed errors
const ld = await A.loadData(env, new Request("https://savingrabbit.com/"));
assert.ok(Array.isArray(ld.changes.events));
const fake = { ...d, changes: { trackingSince: "2026-12-01T00:00:00Z", events: [
  { date: "2026-12-09T06:17:00Z", slug: "deepseek-v4.1-flash", providerId: "blockrun", type: "changed" },
  { date: "2026-12-02T06:17:00Z", slug: "glm-5.3", providerId: "openrouter", type: "added" }] } };
r = A.call(fake, "changes", { since: "2026-12-05" });
assert.equal(r.body.schema, "savingrabbit.changes/v1");
assert.deepEqual(r.body.events.map((e) => e.slug), ["deepseek-v4.1-flash"]);
assert.equal(A.call(fake, "changes", {}).body.count, 2);
assert.equal(A.call(fake, "changes", { model: "glm-5.3" }).body.count, 1);
assert.equal(A.call(fake, "changes", { since: "last week" }).status, 400);
assert.equal((await A.api(ctx("/api/v1/changes?since=2026-12-01"))).status, 200);

// MCP: initialize, tools/list, tools/call, notification, unknown method
const rpc = async (msg) => A.mcp(ctx("/mcp", { method: "POST", body: JSON.stringify(msg), headers: { "content-type": "application/json" } }));
let m = await (await rpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-11-25" } })).json();
assert.equal(m.result.protocolVersion, "2025-11-25");
assert.ok(m.result.capabilities.tools);
m = await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list" })).json();
assert.deepEqual(m.result.tools.map((t) => t.name), ["find_cheapest", "get_prices", "resolve_model", "list_models", "compare_providers"]);
assert.ok(m.result.tools.every((t) => t.inputSchema && t.description && !("core" in t)));
m = await (await rpc({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "get_prices", arguments: { model: "deepseek-v4.1-flash" } } })).json();
assert.equal(m.result.isError, false);
assert.equal(m.result.structuredContent.schema, "savingrabbit.prices/v1");
assert.match(m.result.content[0].text, /cheapest is/);
// same core as REST
assert.deepEqual(m.result.structuredContent, A.call(d, "prices", { model: "deepseek-v4.1-flash" }).body);
m = await (await rpc({ jsonrpc: "2.0", id: 31, method: "tools/call", params: { name: "get_prices", arguments: { model: "deepseek-v4.1-flash-1017", free: true } } })).json();
assert.match(m.result.content[0].text, /free \(\$0\) on BlockRun \(no key\)/);
m = await (await rpc({ jsonrpc: "2.0", id: 32, method: "tools/call", params: { name: "find_cheapest", arguments: { needs: ["tools", "vision"] } } })).json();
assert.equal(m.result.isError, false);
assert.equal(m.result.structuredContent.schema, "savingrabbit.cheapest/v1");
assert.match(m.result.content[0].text, /#1 DeepSeek V4\.1 Flash on OpenRouter .* base_url https:\/\/openrouter\.ai\/api\/v1/);
assert.deepEqual(m.result.structuredContent, A.call(d, "cheapest", { needs: "tools,vision" }).body);
m = await (await rpc({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "resolve_model", arguments: { q: "deepseek flash" } } })).json();
assert.equal(m.result.structuredContent.status, "NEEDS_CLARIFICATION");
m = await (await rpc({ jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "compare_providers", arguments: { model: "deepseek-v4.1-flash", providers: ["openrouter", "nobody"] } } })).json();
assert.deepEqual(m.result.structuredContent.providers.map((p) => p.providerId), ["openrouter"]);
assert.deepEqual(m.result.structuredContent.notListed, ["nobody"]);
assert.equal((await rpc({ jsonrpc: "2.0", method: "notifications/initialized" })).status, 202);
m = await (await rpc({ jsonrpc: "2.0", id: 6, method: "nope" })).json();
assert.equal(m.error.code, -32601);
assert.equal((await A.mcp(ctx("/mcp"))).status, 405);

// content negotiation on pages
assert.equal(A.preferred("text/html,application/xhtml+xml,*/*;q=0.8"), "text/html");
assert.equal(A.preferred("text/markdown, text/html;q=0.9"), "text/markdown");
assert.equal(A.preferred("application/json"), "application/json");
assert.equal(A.preferred(""), "text/html");
res = await A.middleware(ctx("/prices/deepseek-v4.1-flash/", { headers: { accept: "text/markdown" } }));
assert.match(res.headers.get("content-type"), /^text\/markdown/);
assert.match(await res.text(), /^# DeepSeek V4\.1 Flash API price/);
assert.equal(res.headers.get("x-savingrabbit-version"), V);
res = await A.middleware(ctx("/prices/deepseek-v4.1-flash/", { headers: { accept: "application/json" } }));
assert.equal((await res.json()).schema, "savingrabbit.model-prices/v1");
res = await A.middleware(ctx("/prices/deepseek-v4.1-flash/", { headers: { accept: "text/html" } }));
assert.match(res.headers.get("content-type"), /text\/html/);
assert.match(res.headers.get("link"), /<\/prices\/deepseek-v4\.1-flash\.md>; rel="alternate"; type="text\/markdown"/);
assert.match(res.headers.get("vary"), /Accept/);
assert.equal(res.headers.get("access-control-allow-origin"), "*");
res = await A.middleware(ctx("/zh/prices/deepseek-v4.1-flash/", { headers: { accept: "text/markdown" } }));
assert.match(await res.text(), /^# DeepSeek V4\.1 Flash API 价格/);
// every page's Link header points agents at llms.txt, the OpenAPI contract and AGENTS.md
res = await A.middleware(ctx("/prices/deepseek-v4.1-flash/"));
for (const rel of ['rel="describedby"', 'rel="service-desc"', 'rel="service-doc"', 'rel="api-catalog"']) assert.ok(res.headers.get("link").includes(rel), rel);
// a browser opening /mcp is sent to the install page; MCP clients are not
// no case library deployed in this fixture site: keep the help text, never send people to a missing /connect/
res = await A.mcp({ request: new Request("https://savingrabbit.com/mcp", { headers: { accept: "text/html,application/xhtml+xml" } }), env });
assert.equal(res.status, 405); assert.ok(!(await res.text()).includes("/connect/"));
res = await A.mcp({ request: new Request("https://savingrabbit.com/mcp", { headers: { accept: "text/event-stream" } }), env });
assert.equal(res.status, 405);
// Chinese page + JSON -> the shared English-path JSON twin, and a Range header never yields truncated "200" JSON
res = await A.middleware(ctx("/zh/prices/deepseek-v4.1-flash/", { headers: { accept: "application/json" } }));
assert.equal(res.headers.get("content-location"), "/prices/deepseek-v4.1-flash.json");
{
  const seen = [];
  const spy = { ...env, ASSETS: { fetch: (req) => { seen.push(req instanceof Request ? req.headers.get("range") : null); return ASSETS.fetch(req); } } };
  const request = new Request("https://savingrabbit.com/prices/deepseek-v4.1-flash/", { headers: { accept: "application/json", range: "bytes=0-15" } });
  const r2 = await A.middleware({ request, env: spy, next: () => ASSETS.fetch(request.url) });
  assert.equal(r2.status, 200);
  assert.ok(seen.every((x) => x === null), "Range must not be forwarded to the twin");
  JSON.parse(await r2.text());
}
// since compares instants, not strings
{
  const saved = d.changes;
  d.changes = { trackingSince: "2026-12-01", events: [{ date: "2026-12-09T06:17:30Z", slug: "a" }, { date: "2026-12-09T06:17:00Z", slug: "b" }, { date: "2026-12-08", slug: "c" }] };
  assert.deepEqual(A.call(d, "changes", { since: "2026-12-09T06:17Z" }).body.events.map((e) => e.slug), ["a", "b"]);
  assert.deepEqual(A.call(d, "changes", { since: "2026-12-09T06:17:00.500Z" }).body.events.map((e) => e.slug), ["a"]);
  assert.deepEqual(A.call(d, "changes", { since: "2026-12-08" }).body.events.map((e) => e.slug), ["a", "b", "c"]);
  d.changes = saved;
}
res = await A.middleware(ctx("/prices/changes.atom"));
assert.match(res.headers.get("content-type"), /^application\/atom\+xml/);
// a page with no JSON twin falls back to HTML instead of the SPA page posing as JSON
res = await A.middleware(ctx("/", { headers: { accept: "application/json" } }));
assert.match(res.headers.get("content-type"), /text\/html/);
// twin paths
assert.deepEqual(A.twinsOf("/prices/"), { md: "/prices.md", json: "/prices.json" });
// JSON is language-free: Chinese pages negotiate to the English-path JSON twin
assert.deepEqual(A.twinsOf("/zh/prices/deepseek-v4.1-flash/"), { md: "/zh/prices/deepseek-v4.1-flash.md", json: "/prices/deepseek-v4.1-flash.json" });
assert.deepEqual(A.twinsOf("/zh/cases/x/"), { md: "/zh/cases/x.md", json: "/cases/x.json" });
assert.deepEqual(A.twinsOf("/zh/"), { md: "/zh.md", json: null });
// find_cheapest with free=true: the MCP text summary must not dereference the null preset
{
  const res = A.mcpHandle(d, { jsonrpc: "2.0", id: 99, method: "tools/call", params: { name: "find_cheapest", arguments: { free: true } } });
  assert.equal(res.result.isError, false);
  assert.match(res.result.content[0].text, /free tiers/);
}
assert.equal(A.twinsOf("/prices.json"), null);
assert.equal(A.twinsOf("/.well-known/api-catalog"), null);

console.log("ok: resolve, cheapest, changes, version pin, REST, MCP, negotiation");
