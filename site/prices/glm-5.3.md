# GLM-5.3 API price: 18 providers compared

As of 2026-12-08, the cheapest listed price for GLM-5.3 is $0.0698/$1.32 per million input/output tokens on Hugging Face; 18 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-5.3`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.0698 | $1.32 | — | $0.3824 | — | $0.8824 | 1,048,576 | `https://router.huggingface.co/v1` · `zai-org/GLM-5.3` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.0697 | $1.4 | $0.0689 | $0.4023 | $0.2022 | $0.9344 | 1,048,576 | `https://openrouter.ai/api/v1` · `z-ai/glm-5.3` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.5625 | $2.5 | $0.125 | $1.0469 | $0.45 | $1.8219 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | Zhipu AI (China region) | $1.19516 | $4.18306 | $0.29879 | $1.9421 | $0.8665 | $3.1373 | 1,000,000 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5.3` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 5 | SiliconFlow (China) (China region) | $1.19947835 | $4.19817421 | $0.29986959 | $1.9492 | $0.8696 | $3.1486 | 1,048,576 | `https://api.siliconflow.cn/v1` · `zai-org/GLM-5.3` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | Requesty | $1.2 | $4.2 | $0.26 | $1.95 | $0.842 | $3.15 | 1,048,576 | `https://router.requesty.ai/v1` · `glm-5.3` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 7 | AI/ML API | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,024,000 | `https://api.aimlapi.com/v1` · `zhipu/glm-5.3` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 7 | Alibaba Cloud | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,000,000 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `ZHIPU/GLM-5.3` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 7 | Baseten | $1.4 | $4.4 | $0.14 | $2.15 | $0.818 | $3.35 | 1,048,576 | `https://inference.baseten.co/v1` · `zai-org/GLM-5.3` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 7 | BlockRun · [Call via BlockRun](https://blockrun.ai/models/zai-glm-5.3) | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,000,000 | `https://api.blockrun.ai/v1` · `zai/glm-5.3` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 7 | Fireworks AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,048,573 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/glm-5p3` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 7 | Nebius | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `zai-org/GLM-5.3` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 7 | Novita AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,048,576 | `https://api.novita.ai/openai` · `zai-org/glm-5.3` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 7 | SiliconFlow | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,049,000 | `https://api.siliconflow.com/v1` · `zai-org/GLM-5.3` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 7 | Together AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,048,575 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 7 | Vercel AI Gateway | $1.4 | $4.4 | $0.14 | $2.15 | $0.818 | $3.35 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 7 | Z.AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,000,000 | `https://api.z.ai/api/paas/v4` · `glm-5.3` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |
| 18 | Azure | $1.75 | $5.5 | $0.325 | $2.6875 | $1.1275 | $4.1875 | 1,048,576 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Hugging Face.

## FAQ

**Which provider is cheapest for GLM-5.3?**

As of 2026-12-08, Hugging Face: $0.0698 input, $1.32 output per 1M tokens, a blended $0.3824 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 18 providers.

**How do I call GLM-5.3 on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id zai-org/GLM-5.3, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for GLM-5.3 in coding agents with prompt caching?**

As of 2026-12-08, OpenRouter: $0.0697 input, $1.4 output, $0.0689 cache read per 1M tokens, a blended $0.2022 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 18 providers.

**Which provider is cheapest for GLM-5.3 when outputs are long?**

As of 2026-12-08, Hugging Face: $0.0698 input, $1.32 output per 1M tokens, a blended $0.8824 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 18 providers.

**What context window does GLM-5.3 have?**

Listed context windows range from 1,000,000 to 1,049,000 tokens across the 18 providers; check the table for each provider.

**How often are GLM-5.3 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-5.3&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-5.3/ · This page as JSON: https://savingrabbit.com/prices/glm-5.3.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
