# Gemma 2 27B API price: 3 providers compared

As of 2026-12-08, the cheapest listed price for Gemma 2 27B is $0.65/$0.65 per million input/output tokens on Hugging Face and OpenRouter; 3 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `google/gemma-2-27b-it`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.65 | $0.65 | — | $0.65 | — | $0.65 | 8,192 | `https://router.huggingface.co/v1` · `google/gemma-2-27b-it` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.65 | $0.65 | — | $0.65 | — | $0.65 | 8,192 | `https://openrouter.ai/api/v1` · `google/gemma-2-27b-it` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | AI/ML API | $0.6877 | $0.6877 | — | $0.6877 | — | $0.6877 | 8,192 | `https://api.aimlapi.com/v1` · `google/gemma-2-27b-it` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Hugging Face, OpenRouter, AI/ML API.

## FAQ

**Which provider is cheapest for Gemma 2 27B?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.65 input, $0.65 output per 1M tokens, a blended $0.65 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 3 providers.

**How do I call Gemma 2 27B on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id google/gemma-2-27b-it, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Gemma 2 27B in coding agents with prompt caching?**

As of 2026-12-08, no listed provider publishes a cache-read price for Gemma 2 27B, so the coding preset cannot rank them.

**Which provider is cheapest for Gemma 2 27B when outputs are long?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.65 input, $0.65 output per 1M tokens, a blended $0.65 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 3 providers.

**What context window does Gemma 2 27B have?**

All 3 providers list 8,192 tokens.

**How often are Gemma 2 27B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=gemma-2-27b-it&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/gemma-2-27b-it/ · This page as JSON: https://savingrabbit.com/prices/gemma-2-27b-it.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
