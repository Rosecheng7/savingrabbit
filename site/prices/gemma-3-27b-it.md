# Gemma 3 27B IT API price: 7 providers compared

As of 2026-12-08, the cheapest listed price for Gemma 3 27B IT is $0.08/$0.16 per million input/output tokens on DeepInfra, Hugging Face and OpenRouter; 7 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `google/gemma-3-27b-it`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.08 | $0.16 | — | $0.1 | — | $0.132 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.08 | $0.16 | — | $0.1 | — | $0.132 | 131,072 | `https://router.huggingface.co/v1` · `google/gemma-3-27b-it` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.08 | $0.16 | — | $0.1 | — | $0.132 | 131,072 | `https://openrouter.ai/api/v1` · `google/gemma-3-27b-it` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Nebius | $0.1 | $0.3 | $0.04 | $0.15 | $0.078 | $0.23 | 110,000 | `https://api.tokenfactory.nebius.com/v1` · `google/gemma-3-27b-it` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 5 | AI/ML API | $0.1587 | $0.48668 | $0.07935 | $0.2407 | $0.136 | $0.3719 | 128,000 | `https://api.aimlapi.com/v1` · `google/gemma-3-27b-it` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.23 | $0.38 | — | $0.2675 | — | $0.3275 | 131,072 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | NanoGPT | $0.2992 | $0.2992 | $0.1496 | $0.2992 | $0.1945 | $0.2992 | 128,000 | `https://nano-gpt.com/api/v1` · `unsloth/gemma-3-27b-it` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, OpenRouter, Amazon Bedrock.

## FAQ

**Which provider is cheapest for Gemma 3 27B IT?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.08 input, $0.16 output per 1M tokens, a blended $0.1 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 7 providers.

**How do I call Gemma 3 27B IT on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id google/gemma-3-27b-it, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Gemma 3 27B IT in coding agents with prompt caching?**

As of 2026-12-08, Nebius: $0.1 input, $0.3 output, $0.04 cache read per 1M tokens, a blended $0.078 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 7 providers.

**Which provider is cheapest for Gemma 3 27B IT when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.08 input, $0.16 output per 1M tokens, a blended $0.132 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 7 providers.

**What context window does Gemma 3 27B IT have?**

Listed context windows range from 110,000 to 131,072 tokens across the 7 providers; check the table for each provider.

**How often are Gemma 3 27B IT prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=gemma-3-27b-it&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/gemma-3-27b-it/ · This page as JSON: https://savingrabbit.com/prices/gemma-3-27b-it.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
