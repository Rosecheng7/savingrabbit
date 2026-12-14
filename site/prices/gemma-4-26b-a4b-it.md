# Gemma 4 26B A4B IT API price: 10 providers compared

As of 2026-12-08, the cheapest listed price for Gemma 4 26B A4B IT is $0.0354/$0.0943 per million input/output tokens on NanoGPT; 10 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `google/gemma-4-26b-a4b-it`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (cheapest) | $0.0354 | $0.0943 | $0.0177 | $0.0501 | $0.0289 | $0.0737 | 262,144 | `https://nano-gpt.com/api/v1` · `google/gemma-4-26b-a4b-it` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | OpenRouter | $0.04455 | $0.16335 | $0.0125 | $0.0743 | $0.034 | $0.1218 | 262,144 | `https://openrouter.ai/api/v1` · `google/gemma-4-26b-a4b-it` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Hugging Face | $0.0765 | $0.2295 | $0.03825 | $0.1148 | $0.065 | $0.176 | 262,144 | `https://router.huggingface.co/v1` · `google/gemma-4-26B-A4B-it` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 4 | DeepInfra | $0.07 | $0.34 | — | $0.1375 | — | $0.2455 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | Requesty | $0.07 | $0.34 | $0.07 | $0.1375 | $0.097 | $0.2455 | 262,144 | `https://router.requesty.ai/v1` · `gemma-4-26b-a4b-it` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.13 | $0.4 | — | $0.1975 | — | $0.3055 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | SiliconFlow | $0.14 | $0.4 | $0.05 | $0.205 | $0.103 | $0.309 | 262,144 | `https://api.siliconflow.com/v1` · `google/gemma-4-26B-A4B-it` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 8 | Google Vertex AI | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 262,144 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 8 | Vercel AI Gateway | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 10 | AI/ML API | $0.1587 | $0.6348 | $0.1058 | $0.2777 | $0.1693 | $0.4682 | 262,144 | `https://api.aimlapi.com/v1` · `google/gemma-4-26b-a4b-it` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Amazon Bedrock.

Rows marked free are $0 listings (free tiers). They are true listings but are not ranked against paid rows. All free tiers: free open-model APIs.

- **Google AI Studio** (free) · `gemma-4-26b-a4b-it` · Context 262,144 · — · https://ai.google.dev/gemini-api/docs/models
- **OpenRouter** (free) · `google/gemma-4-26b-a4b-it:free` · Context 262,144 · `https://openrouter.ai/api/v1` · `google/gemma-4-26b-a4b-it:free` · `OPENROUTER_API_KEY` · https://openrouter.ai/models

https://savingrabbit.com/prices/free/

## FAQ

**Which provider is cheapest for Gemma 4 26B A4B IT?**

As of 2026-12-08, NanoGPT: $0.0354 input, $0.0943 output, $0.0177 cache read per 1M tokens, a blended $0.0501 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 10 providers.

**How do I call Gemma 4 26B A4B IT on the cheapest provider?**

NanoGPT takes OpenAI-compatible requests: base URL https://nano-gpt.com/api/v1, model id google/gemma-4-26b-a4b-it, API key in NANO_GPT_API_KEY (source: https://docs.nano-gpt.com).

**Which provider is cheapest for Gemma 4 26B A4B IT in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.0354 input, $0.0943 output, $0.0177 cache read per 1M tokens, a blended $0.0289 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 10 providers.

**Which provider is cheapest for Gemma 4 26B A4B IT when outputs are long?**

As of 2026-12-08, NanoGPT: $0.0354 input, $0.0943 output, $0.0177 cache read per 1M tokens, a blended $0.0737 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 10 providers.

**What context window does Gemma 4 26B A4B IT have?**

All 10 providers list 262,144 tokens.

**How often are Gemma 4 26B A4B IT prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=gemma-4-26b-a4b-it&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/gemma-4-26b-a4b-it/ · This page as JSON: https://savingrabbit.com/prices/gemma-4-26b-a4b-it.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
