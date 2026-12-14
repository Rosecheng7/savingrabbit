# GLM-5.3-FlashX API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for GLM-5.3-FlashX is $0.29879/$1.04577 per million input/output tokens on Zhipu AI; 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-5.3-flashx`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Zhipu AI (China region) (cheapest) | $0.29879 | $1.04577 | $0.08516 | $0.4855 | $0.2239 | $0.7843 | 1,000,000 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5.3-flashx` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 2 | Alibaba Cloud (China) (China region) | $0.299373 | $1.047805 | $0.085321 | $0.4865 | $0.2244 | $0.7859 | 1,048,576 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `ZHIPU/GLM-5.3-FlashX` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 3 | Novita AI | $0.37 | $1.25 | $0.075 | $0.59 | $0.2515 | $0.942 | 1,048,576 | `https://api.novita.ai/openai` · `zai-org/glm-5.3-flashX` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 3 | OpenRouter | $0.37 | $1.25 | $0.075 | $0.59 | $0.2515 | $0.942 | 1,048,576 | `https://openrouter.ai/api/v1` · `z-ai/glm-5.3-flashx` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Vercel AI Gateway | $0.37 | $1.25 | $0.075 | $0.59 | $0.2515 | $0.942 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 3 | Z.AI | $0.37 | $1.25 | $0.075 | $0.59 | $0.2515 | $0.942 | 1,000,000 | `https://api.z.ai/api/paas/v4` · `glm-5.3-flashx` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

## FAQ

**Which provider is cheapest for GLM-5.3-FlashX?**

As of 2026-12-08, Zhipu AI: $0.29879 input, $1.04577 output, $0.08516 cache read per 1M tokens, a blended $0.4855 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**How do I call GLM-5.3-FlashX on the cheapest provider?**

Zhipu AI takes OpenAI-compatible requests: base URL https://open.bigmodel.cn/api/paas/v4, model id glm-5.3-flashx, API key in ZHIPU_API_KEY (source: https://docs.bigmodel.cn/cn/guide/start/pricing).

**Which provider is cheapest for GLM-5.3-FlashX in coding agents with prompt caching?**

As of 2026-12-08, Zhipu AI: $0.29879 input, $1.04577 output, $0.08516 cache read per 1M tokens, a blended $0.2239 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for GLM-5.3-FlashX when outputs are long?**

As of 2026-12-08, Zhipu AI: $0.29879 input, $1.04577 output, $0.08516 cache read per 1M tokens, a blended $0.7843 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does GLM-5.3-FlashX have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 6 providers; check the table for each provider.

**How often are GLM-5.3-FlashX prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-5.3-flashx&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-5.3-flashx/ · This page as JSON: https://savingrabbit.com/prices/glm-5.3-flashx.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
