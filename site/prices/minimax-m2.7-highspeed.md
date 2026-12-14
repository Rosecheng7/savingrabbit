# MiniMax-M2.7-highspeed API price: 3 providers compared

As of 2026-12-08, the cheapest listed price for MiniMax-M2.7-highspeed is $0.6/$2.4 per million input/output tokens on MiniMax and Novita AI; 3 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `minimax/MiniMax-M2.7-highspeed`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | MiniMax (cheapest) | $0.6 | $2.4 | $0.06 | $1.05 | $0.402 | $1.77 | 204,800 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 1 | Novita AI (cheapest) | $0.6 | $2.4 | $0.06 | $1.05 | $0.402 | $1.77 | 204,800 | `https://api.novita.ai/openai` · `minimax/minimax-m2.7-highspeed` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 3 | MiniMax (China) (China region) | $0.6275 | $2.5098 | $0.0627 | $1.0981 | $0.4204 | $1.851 | 204,800 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |

## FAQ

**Which provider is cheapest for MiniMax-M2.7-highspeed?**

As of 2026-12-08, MiniMax and Novita AI: $0.6 input, $2.4 output, $0.06 cache read per 1M tokens, a blended $1.05 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 3 providers.

**How do I call MiniMax-M2.7-highspeed on the cheapest provider?**

Novita AI takes OpenAI-compatible requests: base URL https://api.novita.ai/openai, model id minimax/minimax-m2.7-highspeed, API key in NOVITA_API_KEY (source: https://novita.ai/docs/guides/introduction).

**Which provider is cheapest for MiniMax-M2.7-highspeed in coding agents with prompt caching?**

As of 2026-12-08, MiniMax and Novita AI: $0.6 input, $2.4 output, $0.06 cache read per 1M tokens, a blended $0.402 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 3 providers.

**Which provider is cheapest for MiniMax-M2.7-highspeed when outputs are long?**

As of 2026-12-08, MiniMax and Novita AI: $0.6 input, $2.4 output, $0.06 cache read per 1M tokens, a blended $1.77 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 3 providers.

**What context window does MiniMax-M2.7-highspeed have?**

All 3 providers list 204,800 tokens.

**How often are MiniMax-M2.7-highspeed prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m2.7-highspeed&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/minimax-m2.7-highspeed/ · This page as JSON: https://savingrabbit.com/prices/minimax-m2.7-highspeed.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
