# Gemma 3 4B IT API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for Gemma 3 4B IT is $0.04/$0.05 per million input/output tokens on Hugging Face and OpenRouter; 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `google/gemma-3-4b-it`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.04 | $0.05 | $0.02 | $0.0425 | $0.027 | $0.0465 | 131,072 | `https://router.huggingface.co/v1` · `google/gemma-3-4b-it` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.04 | $0.05 | $0.02 | $0.0425 | $0.027 | $0.0465 | 131,072 | `https://openrouter.ai/api/v1` · `google/gemma-3-4b-it` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Amazon Bedrock | $0.04 | $0.08 | — | $0.05 | — | $0.066 | 131,072 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 4 | DeepInfra | $0.05 | $0.1 | — | $0.0625 | — | $0.0825 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 5 | AI/ML API | $0.0529 | $0.1058 | $0.04232 | $0.0661 | $0.0508 | $0.0873 | 131,000 | `https://api.aimlapi.com/v1` · `google/gemma-3-4b-it` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 6 | NanoGPT | $0.2006 | $0.2006 | $0.1003 | $0.2006 | $0.1304 | $0.2006 | 128,000 | `https://nano-gpt.com/api/v1` · `unsloth/gemma-3-4b-it` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Amazon Bedrock, DeepInfra.

## FAQ

**Which provider is cheapest for Gemma 3 4B IT?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.04 input, $0.05 output, $0.02 cache read per 1M tokens, a blended $0.0425 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**How do I call Gemma 3 4B IT on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id google/gemma-3-4b-it, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Gemma 3 4B IT in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.04 input, $0.05 output, $0.02 cache read per 1M tokens, a blended $0.027 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for Gemma 3 4B IT when outputs are long?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.04 input, $0.05 output, $0.02 cache read per 1M tokens, a blended $0.0465 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does Gemma 3 4B IT have?**

Listed context windows range from 128,000 to 131,072 tokens across the 6 providers; check the table for each provider.

**How often are Gemma 3 4B IT prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=gemma-3-4b-it&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/gemma-3-4b-it/ · This page as JSON: https://savingrabbit.com/prices/gemma-3-4b-it.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
