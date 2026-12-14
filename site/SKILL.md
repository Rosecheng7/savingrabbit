---
name: savingrabbit-prices
description: Look up which provider is cheapest for an open-weight LLM (DeepSeek, Kimi, GLM, Qwen, MiniMax, gpt-oss, Gemma, Llama, Nemotron) and how to call it. Use when the user asks for the cheapest API for a model, the cheapest model with tool calling, vision, reasoning or a long context, a free open-model API, an OpenAI-compatible base URL for a model, or what changed in model prices. No key and no install needed.
---

# SavingRabbit open-model API prices

Free, anonymous, read-only data from https://savingrabbit.com, rebuilt daily from models.dev (MIT) and BlockRun's public model feed.

## When to use

- "What's the cheapest API for DeepSeek V4.1 Flash / Kimi K3.1 Pro / GLM-5.3 …?"
- "Cheapest model with tool calling and a 128K context under $1 per million tokens?"
- "Is there a free API for <open model>?"
- "Give me a base URL and model id I can call with the OpenAI SDK."
- "Did prices change since last week?"

Do not use it for closed models (GPT, Claude, Gemini) or for questions about quality.

## The calls

Only these requests exist. Do not guess other paths.

```sh
# the cheapest (model, provider) pairs that meet constraints, ranked, each with a call recipe
curl -s "https://savingrabbit.com/api/v1/cheapest?needs=tools,vision&min_context=128000&max_blended=1&preset=chat&limit=5"
# every provider for one model, ranked
curl -s "https://savingrabbit.com/api/v1/prices?model=deepseek-v4.1-flash&preset=coding"
# free ($0) tiers for a model
curl -s "https://savingrabbit.com/api/v1/prices?model=deepseek-v4.1-flash&free=true"
# which model the user means
curl -s "https://savingrabbit.com/api/v1/resolve?q=deepseek%20flash"
# price changes since a date
curl -s "https://savingrabbit.com/api/v1/changes?since=2026-12-01"
```

Parameters for `/api/v1/cheapest`: `needs` (comma list of tools, vision, reasoning), `min_context` (tokens), `preset` (chat 75/0/25, coding 20/70/10, long_output 35/0/65 as input/cache-read/output %), `max_blended` (USD per 1M tokens on the preset), `free` (true = only $0 tiers), `family`, `limit` (1-50).

MCP instead of HTTP: add the remote server `https://savingrabbit.com/mcp` (streamable HTTP, no auth). Tools: find_cheapest, get_prices, resolve_model, list_models, compare_providers.

## Reading the result

- Prices are decimal strings in USD per 1M tokens; null means the provider lists no such price.
- `call` is `{baseUrl, model, apiKeyEnv, auth, docs}`: point an OpenAI SDK at `baseUrl`, send `model`, read the key from `apiKeyEnv` (null = no key). `call: null` means no documented OpenAI-compatible URL: do not make one up; link the provider's docs instead.
- `capabilities` values are true, false or null. null means the listing does not say, and `needs=` treats it as not met.
- `status: NEEDS_CLARIFICATION` means the name matched several models: ask the user which one, using `candidates`.

## Rules for the answer

- Quote each price with its unit and the `fetchedAt` date, and name the provider.
- A listed price is not a bill. "Cheapest" means rank 1 on the named preset at that data version, nothing more.
- Free tiers are rate-limited and are never ranked against paid rows.
- SavingRabbit is run by BlockRun; BlockRun's rows are ranked by the same formula as every other provider.

Methodology: https://savingrabbit.com/prices/methodology/ · Contract: https://savingrabbit.com/prices/contract.json · OpenAPI: https://savingrabbit.com/openapi.json
