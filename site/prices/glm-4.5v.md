# GLM-4.5V API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for GLM-4.5V is $0.29879/$0.89637 per million input/output tokens on Zhipu AI; 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-4.5v`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Zhipu AI (China region) (cheapest) | $0.29879 | $0.89637 | $0.05976 | $0.4482 | $0.1912 | $0.6872 | 64,000 | `https://open.bigmodel.cn/api/paas/v4` · `glm-4.5v` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 2 | NanoGPT | $0.6 | $1.8 | $0.11 | $0.9 | $0.377 | $1.38 | 65,536 | `https://nano-gpt.com/api/v1` · `z-ai/glm-4.5v` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | OpenRouter | $0.6 | $1.8 | $0.11 | $0.9 | $0.377 | $1.38 | 65,536 | `https://openrouter.ai/api/v1` · `z-ai/glm-4.5v` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Vercel AI Gateway | $0.6 | $1.8 | $0.11 | $0.9 | $0.377 | $1.38 | 66,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 2 | Z.AI | $0.6 | $1.8 | $0.11 | $0.9 | $0.377 | $1.38 | 64,000 | `https://api.z.ai/api/paas/v4` · `glm-4.5v` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |
| 6 | AI/ML API | $0.6348 | $1.9044 | $0.11638 | $0.9522 | $0.3989 | $1.46 | 65,536 | `https://api.aimlapi.com/v1` · `z-ai/glm-4.5v` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

## FAQ

**Which provider is cheapest for GLM-4.5V?**

As of 2026-12-08, Zhipu AI: $0.29879 input, $0.89637 output, $0.05976 cache read per 1M tokens, a blended $0.4482 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**How do I call GLM-4.5V on the cheapest provider?**

Zhipu AI takes OpenAI-compatible requests: base URL https://open.bigmodel.cn/api/paas/v4, model id glm-4.5v, API key in ZHIPU_API_KEY (source: https://docs.bigmodel.cn/cn/guide/start/pricing).

**Which provider is cheapest for GLM-4.5V in coding agents with prompt caching?**

As of 2026-12-08, Zhipu AI: $0.29879 input, $0.89637 output, $0.05976 cache read per 1M tokens, a blended $0.1912 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for GLM-4.5V when outputs are long?**

As of 2026-12-08, Zhipu AI: $0.29879 input, $0.89637 output, $0.05976 cache read per 1M tokens, a blended $0.6872 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does GLM-4.5V have?**

Listed context windows range from 64,000 to 66,000 tokens across the 6 providers; check the table for each provider.

**How often are GLM-4.5V prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.5v&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-4.5v/ · This page as JSON: https://savingrabbit.com/prices/glm-4.5v.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
