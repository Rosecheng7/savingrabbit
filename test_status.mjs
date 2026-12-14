// node test_status.mjs : /api/v1/status reports what is open from the bindings and the build, never guesses.
import assert from "node:assert/strict";
import { status } from "./lib/status_api.mjs";

const assets = (files) => ({ fetch: async (u) => { const p = new URL(u).pathname; return p in files ? Response.json(files[p]) : new Response("<html>", { status: 404, headers: { "content-type": "text/html" } }); } });
const req = new Request("https://savingrabbit.com/api/v1/status");
const get = async (env) => (await status({ request: req, env })).json();

let s = await get({ ASSETS: assets({ "/cases.json": { submissionsOpen: false, version: { id: "v1" }, cases: [{}, {}] } }) });
assert.deepEqual([s.submissionsOpen, s.draftsEnabled, s.feedbackEnabled, s.termsVersion, s.dataVersion, s.cases], [false, false, false, null, "v1", 2]);
const full = { SUBMISSIONS_OPEN: "true", SUBMISSIONS_API_URL: "u", SUBMISSIONS_API_SECRET: "s", TURNSTILE_SECRET: "t", SUBMIT_LIMITER: {}, RATE_SALT: "r", CASE_FEEDBACK: {}, DRAFTS: {} };
s = await get({ ...full, ASSETS: assets({ "/cases.json": { submissionsOpen: true, version: { id: "v2" }, cases: [] }, "/terms/version.json": { version: "2027-01", placeholder: false } }) });
assert.deepEqual([s.submissionsOpen, s.draftsEnabled, s.feedbackEnabled, s.termsVersion], [true, true, true, "2027-01"]);
s = await get({ ...full, ASSETS: assets({ "/cases.json": { submissionsOpen: true, version: { id: "v2" }, cases: [] }, "/terms/version.json": { version: "preview-placeholder", placeholder: true } }) });
assert.deepEqual([s.submissionsOpen, s.termsVersion], [false, null]);              // placeholder terms never open submissions
console.log("ok: status from bindings and build; placeholder terms never count as open");
