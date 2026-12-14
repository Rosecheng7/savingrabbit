# Gemma 3 12B IT API price: 7 providers compared

As of 2026-12-08, the cheapest listed price for Gemma 3 12B IT is $0.05/$0.1 per million input/output tokens on Novita AI; 7 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `google/gemma-3-12b-it`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Novita AI (cheapest) | $0.05 | $0.1 | — | $0.0625 | — | $0.0825 | 131,072 | `https://api.novita.ai/openai` · `google/gemma-3-12b-it` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 2 | DeepInfra | $0.05 | $0.15 | — | $0.075 | — | $0.115 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.05 | $0.15 | — | $0.075 | — | $0.115 | 131,072 | `https://router.huggingface.co/v1` · `google/gemma-3-12b-it` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.05 | $0.15 | — | $0.075 | — | $0.115 | 131,072 | `https://openrouter.ai/api/v1` · `google/gemma-3-12b-it` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | AI/ML API | $0.0529 | $0.1587 | $0.04232 | $0.0794 | $0.0561 | $0.1217 | 131,000 | `https://api.aimlapi.com/v1` · `google/gemma-3-12b-it` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.09 | $0.29 | — | $0.14 | — | $0.22 | 131,072 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | NanoGPT | $0.272 | $0.272 | $0.136 | $0.272 | $0.1768 | $0.272 | 131,072 | `https://nano-gpt.com/api/v1` · `unsloth/gemma-3-12b-it` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Novita AI, DeepInfra, Hugging Face, OpenRouter, Amazon Bedrock.

## FAQ

**Which provider is cheapest for Gemma 3 12B IT?**

As of 2026-12-08, Novita AI: $0.05 input, $0.1 output per 1M tokens, a blended $0.0625 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 7 providers.

**How do I call Gemma 3 12B IT on the cheapest provider?**

Novita AI takes OpenAI-compatible requests: base URL https://api.novita.ai/openai, model id google/gemma-3-12b-it, API key in NOVITA_API_KEY (source: https://novita.ai/docs/guides/introduction).

**Which provider is cheapest for Gemma 3 12B IT in coding agents with prompt caching?**

As of 2026-12-08, AI/ML API: $0.0529 input, $0.1587 output, $0.04232 cache read per 1M tokens, a blended $0.0561 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 7 providers.

**Which provider is cheapest for Gemma 3 12B IT when outputs are long?**

As of 2026-12-08, Novita AI: $0.05 input, $0.1 output per 1M tokens, a blended $0.0825 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 7 providers.

**What context window does Gemma 3 12B IT have?**

Listed context windows range from 131,000 to 131,072 tokens across the 7 providers; check the table for each provider.

**How often are Gemma 3 12B IT prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=gemma-3-12b-it&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/gemma-3-12b-it/ · This page as JSON: https://savingrabbit.com/prices/gemma-3-12b-it.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
