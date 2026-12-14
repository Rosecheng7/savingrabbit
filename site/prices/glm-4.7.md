# GLM-4.7 API price: 9 providers compared

As of 2026-12-08, the cheapest listed price for GLM-4.7 is $0.4/$1.75 per million input/output tokens on DeepInfra, Hugging Face and OpenRouter; 9 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-4.7`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.4 | $1.75 | $0.08 | $0.7375 | $0.311 | $1.2775 | 202,752 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.4 | $1.75 | $0.08 | $0.7375 | $0.311 | $1.2775 | 202,752 | `https://router.huggingface.co/v1` · `zai-org/GLM-4.7` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.4 | $1.75 | $0.08 | $0.7375 | $0.311 | $1.2775 | 202,752 | `https://openrouter.ai/api/v1` · `z-ai/glm-4.7` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | NanoGPT | $0.4004 | $1.9292 | $0.08008 | $0.7826 | $0.3291 | $1.3941 | 200,000 | `https://nano-gpt.com/api/v1` · `z-ai/glm-4.7` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 5 | Zhipu AI (China region) | $0.44819 | $2.09153 | $0.08964 | $0.859 | $0.3615 | $1.5164 | 202,752 | `https://open.bigmodel.cn/api/paas/v4` · `glm-4.7` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.6 | $2.2 | — | $1 | — | $1.64 | 202,752 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 6 | Novita AI | $0.6 | $2.2 | $0.11 | $1 | $0.417 | $1.64 | 204,800 | `https://api.novita.ai/openai` · `zai-org/glm-4.7` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.6 | $2.2 | — | $1 | — | $1.64 | 200,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | Z.AI | $0.6 | $2.2 | $0.11 | $1 | $0.417 | $1.64 | 202,752 | `https://api.z.ai/api/paas/v4` · `glm-4.7` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Amazon Bedrock, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for GLM-4.7?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.4 input, $1.75 output, $0.08 cache read per 1M tokens, a blended $0.7375 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 9 providers.

**How do I call GLM-4.7 on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id zai-org/GLM-4.7, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for GLM-4.7 in coding agents with prompt caching?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.4 input, $1.75 output, $0.08 cache read per 1M tokens, a blended $0.311 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 9 providers.

**Which provider is cheapest for GLM-4.7 when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.4 input, $1.75 output, $0.08 cache read per 1M tokens, a blended $1.2775 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 9 providers.

**What context window does GLM-4.7 have?**

Listed context windows range from 200,000 to 204,800 tokens across the 9 providers; check the table for each provider.

**How often are GLM-4.7 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.7&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-4.7/ · This page as JSON: https://savingrabbit.com/prices/glm-4.7.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
