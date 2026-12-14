# MCP registry submissions (prepared, not submitted)

Server: `https://savingrabbit.com/mcp` (streamable HTTP, stateless JSON, no auth, read-only). Card: `https://savingrabbit.com/.well-known/mcp.json`. Registry file: [`server.json`](../server.json).

Nothing here has been submitted. Each submission needs the founder's approval first.

## Shared copy

- **Name:** SavingRabbit open-model prices
- **One line (≤100 chars):** Cheapest provider for open-weight LLMs like DeepSeek, Kimi, GLM, Qwen, with OpenAI-compatible URLs.
- **Description:** Which provider is cheapest for an open-weight model, from models.dev (MIT) and BlockRun's public feed, rebuilt daily. `find_cheapest` answers "cheapest model with tool calling, vision or a 128K context under $X" in one call and returns each provider's OpenAI-compatible base URL, model id and key env var where one is documented, with source and fetch date. Anonymous, read-only, no key.
- **Tools:** `find_cheapest`, `get_prices`, `resolve_model`, `list_models`, `compare_providers`
- **Category:** Data / Developer tools / Finance (pricing)
- **Links:** site https://savingrabbit.com/prices/ · repo https://github.com/BlockRunAI/savingrabbit · llms.txt https://savingrabbit.com/llms.txt · skill https://savingrabbit.com/SKILL.md
- **Maintainer:** BlockRun (https://blockrun.ai), Apache-2.0
- **Disclosure line, keep it everywhere:** "Run by BlockRun; BlockRun's own listing is ranked by the same formula as every other provider and never pinned."

## 1. Official MCP registry (registry.modelcontextprotocol.io)

Feeds GitHub's MCP list, VS Code and other clients that read the official registry.

1. Install the publisher: `brew install mcp-publisher` (or download it from github.com/modelcontextprotocol/registry releases).
2. Prove you own `savingrabbit.com`, because the name is `com.savingrabbit/prices`. Use the HTTP method, which needs no DNS change:
   - `openssl genpkey -algorithm Ed25519 -out key.pem` (keep `key.pem` out of the repo)
   - put `v=MCPv1; k=ed25519; p=<base64 public key>` at `https://savingrabbit.com/.well-known/mcp-registry-auth` (a static file in `site/.well-known/`; `/.well-known/*` already goes through the Pages middleware)
   - `mcp-publisher login http --domain savingrabbit.com --private-key <hex private key>`
   - Alternative without a domain proof: rename to `io.github.blockrunai/savingrabbit-prices` and use `mcp-publisher login github` as a BlockRunAI org member.
3. `mcp-publisher publish` from the repo root (reads `server.json`).
4. Check: `curl "https://registry.modelcontextprotocol.io/v0.1/servers?search=savingrabbit"`.
5. On each tool change, bump `version` in `server.json` and `SERVER_VERSION` in `build_prices.py` and `lib/prices_api.mjs`, then publish again.

## 2. Smithery (smithery.ai)

1. Sign in with GitHub at https://smithery.ai/new.
2. Choose "Add a remote server" and paste `https://savingrabbit.com/mcp`. No config schema: it needs no key.
3. Paste the description and tool list above. Smithery scans tools/list itself.
4. Check the listing's "Connect" snippet works in Claude Desktop.

## 3. Glama (glama.ai/mcp/servers)

1. Glama indexes GitHub repos. Submit https://github.com/BlockRunAI/savingrabbit at https://glama.ai/mcp/servers (button "Add server").
2. Claim the server with the GitHub account that owns the org so the listing shows "official".
3. Glama scores servers; the score improves with a LICENSE (present), a README section on the MCP server (present: "Data API & MCP"), and a `glama.json` with `{"$schema": "https://glama.ai/mcp/schemas/server.json", "maintainers": ["1bcMax"]}` if they ask for it.

## 4. mcp.so

1. https://mcp.so/submit (sign in with GitHub).
2. Type: remote server. URL `https://savingrabbit.com/mcp`, repo link, the one-line and description above.

## 5. PulseMCP (pulsemcp.com)

1. https://www.pulsemcp.com/submit: name, repo, server URL, one-line.
2. PulseMCP also ingests the official registry, so step 1 above may list it on its own.

## 6. awesome-mcp lists (pull requests)

Read each list's CONTRIBUTING first; most want one alphabetical line in the right section, and some reject self-submissions.

| List | Section | Line |
|---|---|---|
| punkpeye/awesome-mcp-servers | Finance & Fintech, or Data / Search | `- [BlockRunAI/savingrabbit](https://github.com/BlockRunAI/savingrabbit) ☁️ - Cheapest provider for open-weight LLMs (DeepSeek, Kimi, GLM, Qwen) with OpenAI-compatible base URLs; remote, no key.` |
| appcypher/awesome-mcp-servers | Search / Data | same line, their emoji legend |
| wong2/awesome-mcp-servers | Community Servers | `- **[SavingRabbit](https://savingrabbit.com/prices/)** - Open-model LLM API prices by provider, with call recipes. Remote: https://savingrabbit.com/mcp` |

The BlockRun-managed awesome lists (the `update-awesome-mcp` skill) are same-owner; if SavingRabbit is added there, say "by BlockRun" in the line.
