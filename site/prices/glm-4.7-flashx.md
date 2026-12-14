# GLM-4.7-FlashX API price: 3 providers compared

As of 2026-12-08, the cheapest listed price for GLM-4.7-FlashX is $0.06/$0.4 per million input/output tokens on Vercel AI Gateway; 3 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-4.7-flashx`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Vercel AI Gateway (cheapest) | $0.06 | $0.4 | $0.01 | $0.145 | $0.059 | $0.281 | 200,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 2 | Z.AI | $0.07 | $0.4 | $0.01 | $0.1525 | $0.061 | $0.2845 | 202,752 | `https://api.z.ai/api/paas/v4` · `glm-4.7-flashx` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |
| 3 | Zhipu AI (China region) | $0.0747 | $0.44819 | $0.01494 | $0.1681 | $0.0702 | $0.3175 | 202,752 | `https://open.bigmodel.cn/api/paas/v4` · `glm-4.7-flashx` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |

## FAQ

**Which provider is cheapest for GLM-4.7-FlashX?**

As of 2026-12-08, Vercel AI Gateway: $0.06 input, $0.4 output, $0.01 cache read per 1M tokens, a blended $0.145 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 3 providers.

**Which provider is cheapest for GLM-4.7-FlashX in coding agents with prompt caching?**

As of 2026-12-08, Vercel AI Gateway: $0.06 input, $0.4 output, $0.01 cache read per 1M tokens, a blended $0.059 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 3 providers.

**Which provider is cheapest for GLM-4.7-FlashX when outputs are long?**

As of 2026-12-08, Vercel AI Gateway: $0.06 input, $0.4 output, $0.01 cache read per 1M tokens, a blended $0.281 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 3 providers.

**What context window does GLM-4.7-FlashX have?**

Listed context windows range from 200,000 to 202,752 tokens across the 3 providers; check the table for each provider.

**How often are GLM-4.7-FlashX prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.7-flashx&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-4.7-flashx/ · This page as JSON: https://savingrabbit.com/prices/glm-4.7-flashx.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
