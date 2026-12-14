// node test_usage.mjs : usage counting records kind, client, path (never the query) and MCP tools; no binding, no effect.
import assert from "node:assert/strict";
import { clientOf, kindOf, track } from "./lib/usage.mjs";
import { onRequest } from "./functions/_middleware.js";

const points = [];
const env = { USAGE: { writeDataPoint: (p) => points.push(p) } };
const req = (path, ua = "", accept = "") => new Request("https://savingrabbit.com" + path, { headers: { "user-agent": ua, accept } });

assert.equal(clientOf("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot"), "chatgpt-user");
assert.equal(clientOf("Claude-User/1.0"), "claude-user");
assert.equal(clientOf("Mozilla/5.0 (Macintosh) Safari/605"), "browser");
assert.equal(clientOf(""), "none");
assert.equal(kindOf("/cases/x/", "text/markdown"), "markdown");
assert.equal(kindOf("/llms.txt", ""), "agent-file");
assert.equal(kindOf("/api/v1/cases", ""), "api");

track(env, req("/api/v1/cases/share-link?story=My%20name%20is%20Jane", "python-requests/2.31"));
assert.deepEqual(points[0].blobs.slice(0, 3), ["api", "python", "/api/v1/cases/share-link"]);
assert.ok(!JSON.stringify(points).includes("Jane"), "never the query string");
track(env, req("/cases/img/medical.jpg", "Mozilla/5.0"));
assert.equal(points.length, 1, "static assets are not counted");
track({}, req("/", "Mozilla/5.0"));                       // no binding: nothing, no error
track({ USAGE: { writeDataPoint: () => { throw new Error("x"); } } }, req("/"));   // a failing binding never breaks a page

// the middleware counts pages but leaves /mcp to the MCP handler
points.length = 0;
const ctx = (path) => ({ request: req(path, "Claude-User/1.0"), env: { ...env, ASSETS: { fetch: async () => new Response("<html></html>", { headers: { "content-type": "text/html" } }) } },
                         next: async () => new Response("ok") });
await onRequest(ctx("/cases/"));
await onRequest(ctx("/mcp"));
assert.equal(points.length, 1); assert.deepEqual(points[0].blobs.slice(0, 2), ["page", "claude-user"]);
console.log("ok: usage counts kind, client and path; no query strings, no assets, no binding no effect");
