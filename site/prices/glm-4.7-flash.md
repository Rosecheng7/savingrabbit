# GLM 4.7 Flash API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for GLM 4.7 Flash is $0.0605/$0.4 per million input/output tokens on Hugging Face, NanoGPT and OpenRouter; 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-4.7-flash`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.0605 | $0.4 | — | $0.1454 | — | $0.2812 | 131,072 | `https://router.huggingface.co/v1` · `zai-org/GLM-4.7-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.0605 | $0.4 | $0.0605 | $0.1454 | $0.0945 | $0.2812 | 200,000 | `https://nano-gpt.com/api/v1` · `z-ai/glm-4.7-flash` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.0605 | $0.4 | — | $0.1454 | — | $0.2812 | 131,072 | `https://openrouter.ai/api/v1` · `z-ai/glm-4.7-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Amazon Bedrock | $0.07 | $0.4 | — | $0.1525 | — | $0.2845 | 202,752 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 4 | Vercel AI Gateway | $0.07 | $0.4 | — | $0.1525 | — | $0.2845 | 200,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | AI/ML API | $0.13225 | $0.529 | $0.01058 | $0.2314 | $0.0868 | $0.3901 | 202,752 | `https://api.aimlapi.com/v1` · `z-ai/glm-4.7-flash` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Hugging Face, OpenRouter, Amazon Bedrock, Vercel AI Gateway.

Rows marked free are $0 listings (free tiers). They are true listings but are not ranked against paid rows. All free tiers: free open-model APIs.

- **Z.AI** (free) · `glm-4.7-flash` · Context 202,752 · `https://api.z.ai/api/paas/v4` · `glm-4.7-flash` · `ZHIPU_API_KEY` · https://docs.z.ai/guides/overview/pricing
- **Zhipu AI** (China region) (free) · `glm-4.7-flash` · Context 202,752 · `https://open.bigmodel.cn/api/paas/v4` · `glm-4.7-flash` · `ZHIPU_API_KEY` · https://docs.bigmodel.cn/cn/guide/start/pricing

https://savingrabbit.com/prices/free/

## FAQ

**Which provider is cheapest for GLM 4.7 Flash?**

As of 2026-12-08, Hugging Face, NanoGPT and OpenRouter: $0.0605 input, $0.4 output per 1M tokens, a blended $0.1454 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**How do I call GLM 4.7 Flash on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id zai-org/GLM-4.7-Flash, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for GLM 4.7 Flash in coding agents with prompt caching?**

As of 2026-12-08, AI/ML API: $0.13225 input, $0.529 output, $0.01058 cache read per 1M tokens, a blended $0.0868 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for GLM 4.7 Flash when outputs are long?**

As of 2026-12-08, Hugging Face, NanoGPT and OpenRouter: $0.0605 input, $0.4 output per 1M tokens, a blended $0.2812 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does GLM 4.7 Flash have?**

Listed context windows range from 131,072 to 202,752 tokens across the 6 providers; check the table for each provider.

**How often are GLM 4.7 Flash prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.7-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-4.7-flash/ · This page as JSON: https://savingrabbit.com/prices/glm-4.7-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
