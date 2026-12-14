# GLM-5.1 API price: 9 providers compared

As of 2026-12-08, the cheapest listed price for GLM-5.1 is $0.825/$3.301 per million input/output tokens on Alibaba Cloud (China); 9 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-5.1`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (China region) (cheapest) | $0.825 | $3.301 | $0.165 | $1.444 | $0.6106 | $2.4344 | 202,745 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `glm-5.1` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 2 | Zhipu AI (China region) | $0.89637 | $3.58548 | $0.19421 | $1.5686 | $0.6738 | $2.6443 | 202,752 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5.1` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 3 | SiliconFlow | $1.19 | $3.74 | $0.6 | $1.8275 | $1.032 | $2.8475 | 205,000 | `https://api.siliconflow.com/v1` · `zai-org/GLM-5.1` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 4 | Novita AI | $1.38 | $4.4 | $0.26 | $2.135 | $0.898 | $3.343 | 204,800 | `https://api.novita.ai/openai` · `zai-org/glm-5.1` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | BlockRun · [Call via BlockRun](https://blockrun.ai/models/zai-glm-5.1) | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 200,000 | `https://api.blockrun.ai/v1` · `zai/glm-5.1` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 5 | OpenRouter | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 204,800 | `https://openrouter.ai/api/v1` · `z-ai/glm-5.1` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Requesty | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 200,000 | `https://router.requesty.ai/v1` · `glm-5.1` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 202,800 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | Z.AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 202,752 | `https://api.z.ai/api/paas/v4` · `glm-5.1` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

## FAQ

**Which provider is cheapest for GLM-5.1?**

As of 2026-12-08, Alibaba Cloud (China): $0.825 input, $3.301 output, $0.165 cache read per 1M tokens, a blended $1.444 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 9 providers.

**How do I call GLM-5.1 on the cheapest provider?**

Alibaba Cloud (China) takes OpenAI-compatible requests: base URL https://dashscope.aliyuncs.com/compatible-mode/v1, model id glm-5.1, API key in DASHSCOPE_API_KEY (source: https://www.alibabacloud.com/help/en/model-studio/models).

**Which provider is cheapest for GLM-5.1 in coding agents with prompt caching?**

As of 2026-12-08, Alibaba Cloud (China): $0.825 input, $3.301 output, $0.165 cache read per 1M tokens, a blended $0.6106 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 9 providers.

**Which provider is cheapest for GLM-5.1 when outputs are long?**

As of 2026-12-08, Alibaba Cloud (China): $0.825 input, $3.301 output, $0.165 cache read per 1M tokens, a blended $2.4344 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 9 providers.

**What context window does GLM-5.1 have?**

Listed context windows range from 200,000 to 205,000 tokens across the 9 providers; check the table for each provider.

**How often are GLM-5.1 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-5.1&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-5.1/ · This page as JSON: https://savingrabbit.com/prices/glm-5.1.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
