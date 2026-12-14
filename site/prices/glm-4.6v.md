# GLM-4.6V API price: 5 providers compared

As of 2026-12-08, the cheapest listed price for GLM-4.6V is $0.1494/$0.44819 per million input/output tokens on Zhipu AI; 5 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-4.6v`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Zhipu AI (China region) (cheapest) | $0.1494 | $0.44819 | $0.02988 | $0.2241 | $0.0956 | $0.3436 | 131,072 | `https://open.bigmodel.cn/api/paas/v4` · `glm-4.6v` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 2 | NanoGPT | $0.3 | $0.9 | $0.055 | $0.45 | $0.1885 | $0.69 | 128,000 | `https://nano-gpt.com/api/v1` · `z-ai/glm-4.6v` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | OpenRouter | $0.3 | $0.9 | $0.05 | $0.45 | $0.185 | $0.69 | 131,072 | `https://openrouter.ai/api/v1` · `z-ai/glm-4.6v` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Z.AI | $0.3 | $0.9 | $0.05 | $0.45 | $0.185 | $0.69 | 131,072 | `https://api.z.ai/api/paas/v4` · `glm-4.6v` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |
| 5 | AI/ML API | $0.3174 | $0.9522 | $0.05819 | $0.4761 | $0.1994 | $0.73 | 131,072 | `https://api.aimlapi.com/v1` · `z-ai/glm-4.6v` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

## FAQ

**Which provider is cheapest for GLM-4.6V?**

As of 2026-12-08, Zhipu AI: $0.1494 input, $0.44819 output, $0.02988 cache read per 1M tokens, a blended $0.2241 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 5 providers.

**How do I call GLM-4.6V on the cheapest provider?**

Zhipu AI takes OpenAI-compatible requests: base URL https://open.bigmodel.cn/api/paas/v4, model id glm-4.6v, API key in ZHIPU_API_KEY (source: https://docs.bigmodel.cn/cn/guide/start/pricing).

**Which provider is cheapest for GLM-4.6V in coding agents with prompt caching?**

As of 2026-12-08, Zhipu AI: $0.1494 input, $0.44819 output, $0.02988 cache read per 1M tokens, a blended $0.0956 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 5 providers.

**Which provider is cheapest for GLM-4.6V when outputs are long?**

As of 2026-12-08, Zhipu AI: $0.1494 input, $0.44819 output, $0.02988 cache read per 1M tokens, a blended $0.3436 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 5 providers.

**What context window does GLM-4.6V have?**

Listed context windows range from 128,000 to 131,072 tokens across the 5 providers; check the table for each provider.

**How often are GLM-4.6V prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.6v&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-4.6v/ · This page as JSON: https://savingrabbit.com/prices/glm-4.6v.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
