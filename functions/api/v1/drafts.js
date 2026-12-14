// POST /api/v1/drafts: store a checked draft, answer a short link (lib/drafts_api.mjs). This file wins over [[path]].js.
export { drafts as onRequest } from "../../../lib/drafts_api.mjs";
