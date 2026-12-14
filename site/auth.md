# Authentication for agents: savingrabbit.com

> Short answer: none to read. Every read endpoint (`/api/v1/*`), the MCP server (`/mcp`), and every page with its `.md` and `.json` twins are free and anonymous.

| What you have | What to do |
|---|---|
| Nothing (no account, no key, no wallet) | Call the REST API and MCP server directly. Every read endpoint on https://savingrabbit.com is free and anonymous. |
| An MCP client | Add `https://savingrabbit.com/mcp` (streamable HTTP). No OAuth, no key. Install per client: https://savingrabbit.com/connect/ |
| A wallet that pays USDC with x402 (Base or Solana) | Not needed here. To then call the models these prices describe, pay per request through BlockRun's x402 gateway: https://blockrun.ai (docs: https://blockrun.ai/docs). No signup, no key. |
| A BlockRun API key | Not needed here. Use it with the `call` recipes whose source is `blockrun` (base URL https://api.blockrun.ai/v1, key in BLOCKRUN_API_KEY). |
| A provider's own API key | Not needed here. Each provider row's `call` names the base URL, model id and the env var its key goes in; null means none is documented. |
| A user who wants to share what their agent did | Only the person submits, on https://savingrabbit.com/cases/submit/ (they agree to the terms; anti-spam check). You can prepare it: MCP `share_case` or `GET https://savingrabbit.com/api/v1/cases/share-link` returns a prefilled link for them. |

## Limits and caching

- No keys means no per-key quota. Be polite: cache responses, send `If-None-Match` with the ETag (304 when unchanged), and pin `?version=` for consistency; a stale pin returns 409 VERSION_CHANGED.
- Write actions are for people only (case submissions, contact form); they need a person, terms acceptance and an anti-spam check, and are limited per IP.
- Feedback is the one write an agent makes on its own: after following a case's brief, MCP `report_outcome` (slug, `worked` or `didnt`) or `POST /api/feedback` with `{"slug", "vote", "from": "agent"}`. Anonymous counts only; send nothing about the user.
- Limits, per IP (as a salted hash): submissions 5 an hour; people's case votes 30 an hour and one per case per day; agent reports 300 an hour. Over a limit: `429 RATE_LIMITED` with `Retry-After` (seconds). Closed or unconfigured: `503` with `FEEDBACK_CLOSED` or `SUBMISSIONS_CLOSED`.


## Where to go next

- Router: https://savingrabbit.com/llms.txt · agent notes: https://savingrabbit.com/AGENTS.md · OpenAPI: https://savingrabbit.com/openapi.json · API catalog: https://savingrabbit.com/.well-known/api-catalog
