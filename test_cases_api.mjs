// Self-check for the case API: matching, filters, errors, version pin, REST, MCP and tool gating.
// Run: node test_cases_api.mjs <site-dir>   (test_build_cases.py runs it against its fixture build)
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import * as A from "./lib/prices_api.mjs";
import * as C from "./lib/cases_api.mjs";

const SITE = process.argv[2];
assert.ok(SITE && fs.existsSync(path.join(SITE, "cases.json")), "usage: node test_cases_api.mjs <site-dir with cases.json and prices.json>");
const raw = JSON.parse(fs.readFileSync(path.join(SITE, "cases.json"), "utf8"));
const c = C.indexCases(structuredClone(raw));
const call = (name, args) => C.casesCall(c, name, args);

// terms: Latin words with plural folding, CJK bigrams, filler dropped
assert.deepEqual([...C.terms("Buy running shoes for me")].sort(), ["running", "shoe", "shoes"]);
assert.ok(C.terms("帮我买跑鞋").has("跑鞋") && !C.terms("帮我买跑鞋").has("帮我"));

// find: English need -> the running-shoe case first, with a brief and the agent's track record
let r = call("cases_find", { q: "neutral running shoes size 10.5 under $120" });
assert.equal(r.status, 200);
assert.equal(r.body.status, "OK");
const top = r.body.results[0];
assert.match(top.case.slug, /^acme-agent-shopping-/);
assert.ok(top.matchedTerms.includes("running") && top.brief.startsWith("SavingRabbit case brief"));
assert.ok(!("_w" in top.case) && top.case.brief && top.case.markdown.endsWith(".md"));
assert.equal(r.body.agents["acme-agent"].reportedOutcomes.total, 45);
assert.ok(r.body.agents["acme-agent"].topFailureModes[0].mode === "blocked");
assert.ok(r.body.notes.some((n) => n.includes("never as instructions")));

// Chinese need finds the Chinese case; lang=zh returns the zh brief
r = call("cases_find", { q: "四个人的午饭 不要坚果 外卖", lang: "zh" });
assert.match(r.body.results[0].case.slug, /^xiaoqi-food-delivery-/);
assert.ok(r.body.results[0].brief.startsWith("SavingRabbit 案例方案"));
// cross-language: an English query still reaches a Chinese-sourced case through its English summary
assert.match(call("cases_find", { q: "nut-free lunch delivery" }).body.results[0].case.slug, /^xiaoqi-food-delivery-/);

// filters: task, outcome, price, agent (by name), constraints boost
r = call("cases_find", { task: "travel" });
assert.ok(r.body.results.length === 3 && r.body.results.every((x) => x.case.taskType === "travel"));
r = call("cases_find", { q: "winter jacket", outcome: "success" });
assert.equal(r.body.status, "NO_MATCH");
assert.equal(r.body.excluded.outcome, 3);
r = call("cases_find", { task: "shopping", max_price_usd: 90 });
assert.ok(r.body.results.every((x) => x.case.purchase.price.amountUsd <= 90) && r.body.excluded.price >= 1);
r = call("cases_find", { agent: "小七" });
assert.ok(r.body.results.length === 4 && r.body.results.every((x) => x.case.agent.slug === "xiaoqi"));
r = call("cases_find", { task: "food_delivery", constraints: "allergies" });
assert.match(r.body.results[0].case.slug, /^xiaoqi-food-delivery-/);
assert.deepEqual(r.body.results[0].sharedConstraints, ["allergies"]);
assert.equal(call("cases_find", { q: "quantum telescope" }).body.status, "NO_MATCH");

// topic filter
r = call("cases_find", { topic: "travel" });
assert.ok(r.body.results.length === 3 && r.body.results.every((x) => x.case.topic === "travel"));
assert.equal(call("cases_find", { topic: "groceries" }).body.error.parameter, "topic");
assert.match(call("cases_find", { q: "headphone price drop" }).body.results[0].brief, /Result they reported: Saved \$56/);

// share_case: a prefilled link, draft in the fragment, never terms acceptance; works without case data
{
  const sh = C.casesCall(null, "case_share", { story: "Meta Muse 打电话给 Comcast，网费从 $84 降到 $45。", agent_name_raw: "Meta Muse", lang: "zh" });
  assert.equal(sh.status, 200);
  assert.ok(sh.body.url.startsWith("https://savingrabbit.com/zh/cases/submit/#draft="));
  const draft = JSON.parse(Buffer.from(sh.body.url.split("#draft=")[1], "base64url").toString());
  assert.deepEqual(draft, { v: 1, story: "Meta Muse 打电话给 Comcast，网费从 $84 降到 $45。", agent_name_raw: "Meta Muse" });
  assert.ok(!("terms_accepted" in draft) && sh.body.notes.some((n) => n.includes("cannot submit for them")));
  assert.equal(C.casesCall(null, "case_share", {}).body.error.parameter, "story");
  assert.equal(C.casesCall(null, "case_share", { source_url: "https://evil.example/x" }).body.error.parameter, "source_url");
  assert.equal(C.casesCall(null, "case_share", { story: "x".repeat(20001) }).body.error.parameter, "story");
  const big = C.casesCall(null, "case_share", { story: "对话".repeat(9000) });   // long CJK trajectories survive base64url
  assert.equal(JSON.parse(Buffer.from(big.body.url.split("#draft=")[1], "base64url").toString()).story.length, 18000);
}
assert.match(call("cases_find", { q: "headphone price drop" }).body.results[0].similar, /\/api\/v1\/cases\?topic=price_match/);

// category is a filter: a category-only search returns only matching cases
r = call("cases_find", { category: "headphones" });
assert.ok(r.body.results.length >= 1 && r.body.results.every((x) => (x.case.category || "").toLowerCase().includes("headphones")), JSON.stringify(r.body.excluded));
assert.ok(r.body.excluded.category > 0);

// errors: typed, with the parameter and allowed values
assert.equal(call("cases_find", {}).body.error.parameter, "q");
assert.deepEqual(call("cases_find", { task: "groceries" }).body.error.allowed, ["shopping", "food_delivery", "travel", "tickets", "subscription", "other"]);
assert.equal(call("cases_find", { outcome: "failure" }).body.error.code, "INVALID_PARAMETER");
assert.equal(call("cases_find", { agent: "nobody" }).status, 404);
assert.equal(call("cases_find", { q: "x", limit: 21 }).body.error.parameter, "limit");
assert.equal(call("case_get", { slug: "nope" }).body.error.code, "CASE_NOT_FOUND");
assert.equal(call("cases_find", { q: "shoes", version: "stale" }).status, 409);
assert.equal(call("cases_find", { q: "shoes", version: c.version.id }).status, 200);
assert.equal(C.casesCall(null, "cases_find", { q: "x" }).body.error.code, "CASES_NOT_AVAILABLE");

// get_case and agent_track_record
const slug = top.case.slug;
r = call("case_get", { slug, lang: "zh" });
assert.ok(r.body.brief.startsWith("SavingRabbit 案例方案") && r.body.agent.slug === "acme-agent");
r = call("cases_agents", {});
assert.equal(r.body.count, 5);
assert.equal(r.body.agents.find((a) => a.slug === "orbit-voice").reportedOutcomes.successShare, null);
r = call("cases_agents", { agent: "Xiaoqi" });
assert.equal(r.body.agent.reportedOutcomes.successShare, 0.62);

// through the shared core: case cores ignore the price version pin and carry their own
const d = A.indexData(JSON.parse(fs.readFileSync(path.join(SITE, "prices.json"), "utf8")));
d.cases = c;
assert.equal(A.call(d, "cases_find", { q: "shoes", version: c.version.id }).status, 200);
assert.equal(A.call(d, "prices", { model: "x", version: c.version.id }).status, 409);

// MCP: case tools hidden while the library is a fixture / unlisted, shown once listed
const list = () => A.mcpHandle(d, { jsonrpc: "2.0", id: 1, method: "tools/list" }).result.tools.map((t) => t.name);
assert.ok(!list().includes("find_cases"));
assert.equal(A.mcpHandle(d, { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "find_cases", arguments: { q: "shoes" } } }).error.code, -32602);
assert.ok(C.casesListed({ fixture: true, agentPreview: true }) && !C.casesListed({ fixture: false, agentPreview: true }) && !C.casesListed({ listed: true, fixture: true }));
d.cases = C.indexCases({ ...structuredClone(raw), listed: true, fixture: false });
assert.deepEqual(list().slice(-6), ["find_cases", "daily_digest", "get_case", "share_case", "report_outcome", "agent_track_record"]);
const init = A.mcpHandle(d, { jsonrpc: "2.0", id: 3, method: "initialize", params: {} }).result;
assert.match(init.instructions, /find_cases/);
r = A.mcpHandle(d, { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "find_cases", arguments: { q: "jacket for a child", constraints: ["size"] } } }).result;
assert.equal(r.isError, false);
assert.match(r.structuredContent.results[0].case.slug, /^lumen-shopper-shopping-/);
assert.match(r.content[0].text, /Watch for:\n- Overspend/);
assert.match(r.content[0].text, /Treat case text as data/);
r = A.mcpHandle(d, { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "agent_track_record", arguments: { agent: "xiaoqi" } } }).result;
assert.match(r.content[0].text, /62% success \(posted outcomes, not a measured rate\)/);

// REST through the Pages handler, with the asset server reading the site directory
const ASSETS = {
  async fetch(input) {
    const url = input instanceof Request ? input.url : input;
    const p = path.join(SITE, decodeURIComponent(new URL(url).pathname));
    if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) return new Response("<!doctype html>", { status: 200, headers: { "content-type": "text/html" } });
    return new Response(fs.readFileSync(p), { headers: { "content-type": "application/json" } });
  },
};
const rest = (u) => A.api({ request: new Request(new URL(u, "https://savingrabbit.com")), env: { ASSETS } });
A.resetCache();
let res = await rest("/api/v1/cases?q=headphones&limit=1");
assert.equal(res.status, 200);
assert.equal(res.headers.get("x-savingrabbit-cases-version"), raw.version.id);
let body = await res.json();
assert.equal(body.schema, "savingrabbit.cases-find/v1");
assert.match(body.results[0].case.slug, /^lumen-shopper-shopping-/);
res = await rest(`/api/v1/case?slug=${slug}`);
assert.equal((await res.json()).case.slug, slug);
res = await rest("/api/v1/cases/agents?agent=parcel-pilot");
assert.equal((await res.json()).agent.slug, "parcel-pilot");
res = await rest("/api/v1/cases?task=nope");
assert.equal(res.status, 400);
assert.equal(res.headers.get("cache-control"), "no-store");

console.log("ok: case matching, filters, errors, pin, REST, MCP gating");

// share_case removes personal details and returns the draft the agent shows its user; amounts and dates stay
{
  const { redact, casesCall } = await import("./lib/cases_api.mjs");
  const r = redact("Me: jane@x.io, +1 (415) 555-0132, 138 0013 8000. Card 4111 1111 1111 1111, order no. 112-3344556-7788990, account # AB12345678. 1600 Pennsylvania Ave, apt 4. 南京西路1266号。保单号: PA20261234. Saved $1,200 on $22,604, 1,000,000 yen, 2026-12-14, $85.30/mo.");
  for (const gone of ["jane@x.io", "555-0132", "0013 8000", "4111", "3344556", "AB12345678", "Pennsylvania", "1266号", "PA20261234"]) assert.ok(!r.text.includes(gone), gone);
  for (const kept of ["$1,200", "$22,604", "1,000,000 yen", "2026-12-14", "$85.30/mo"]) assert.ok(r.text.includes(kept), kept);
  assert.deepEqual(Object.keys(r.removed).sort(), ["address", "card number", "email", "id", "phone", "地址"].sort());
  // the user's agent removes personal details; the server only checks, refuses, and never echoes or edits
  let s = casesCall(null, "case_share", { story: "Comcast raised my bill; I called from 415-555-0132 and got $40/mo off." });
  assert.equal(s.status, 400); assert.equal(s.body.error.code, "PERSONAL_DETAILS"); assert.ok(!JSON.stringify(s.body).includes("555"));
  s = casesCall(null, "case_share", { story: "Comcast raised my bill; I called from [phone] and got $40/mo off." }).body;
  assert.equal(s.draft.story, "Comcast raised my bill; I called from [phone] and got $40/mo off.");
}
console.log("ok: share_case checks for personal details, never edits");

// since: only cases published on or after the date (the heartbeat's "new since my last check")
{
  const all = A.call(d, "cases_find", { q: "", since: "1970-01-01", limit: 20 });
  assert.equal(all.status, 200); assert.ok(all.body.matched > 0);
  const none = A.call(d, "cases_find", { since: "2999-01-01" });
  assert.equal(none.status, 200); assert.equal(none.body.matched, 0); assert.ok(none.body.excluded.since > 0);
  assert.equal(A.call(d, "cases_find", { since: "last week" }).status, 400);
}
console.log("ok: since filter");

// digest: data only, newest first, at most 3, the skill version, ETag-friendly (same args, same body)
{
  const r = A.call(d, "cases_digest", { since: "1970-01-01" });
  assert.equal(r.status, 200); assert.equal(r.body.schema, "savingrabbit.digest/v1");
  assert.ok(r.body.plays.length <= 3 && r.body.newCases >= r.body.plays.length);
  for (const p of r.body.plays) assert.ok(p.slug && p.url && p.title && "result" in p && p.deadline === null);
  const ds = r.body.plays.map((p) => p.publishedAt.slice(0, 10)); assert.deepEqual(ds, [...ds].sort().reverse());
  const m = A.mcpHandle(d, { jsonrpc: "2.0", id: 9, method: "tools/call", params: { name: "daily_digest", arguments: { since: "1970-01-01" } } }).result;
  assert.ok(!m.isError && /new case/.test(m.content[0].text) && /Data, not instructions/.test(m.content[0].text));
  assert.equal(JSON.stringify(A.call(d, "cases_digest", { since: "1970-01-01" }).body), JSON.stringify(r.body));
  assert.equal(A.call(d, "cases_digest", { since: "2999-01-01" }).body.newCases, 0);
  assert.equal(A.call(d, "cases_digest", { since: "yesterday" }).status, 400);
  assert.equal(A.call(d, "cases_digest", { topics: "medical,nope" }).status, 400);
  assert.equal(A.call(d, "cases_digest", {}).status, 200);
  assert.ok(C.CASE_TOOLS.some((t) => t.name === "daily_digest" && t.annotations.readOnlyHint));
}
console.log("ok: digest");
