# Kimi K2.7 Code HighSpeed API price: 4 providers compared

As of 2026-12-08, the cheapest listed price for Kimi K2.7 Code HighSpeed is $1.9/$8 per million input/output tokens on Moonshot AI, NanoGPT and Vercel AI Gateway; 4 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `moonshotai/kimi-k2.7-code-highspeed`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Moonshot AI (cheapest) | $1.9 | $8 | $0.38 | $3.425 | $1.446 | $5.865 | 262,144 | `https://api.moonshot.ai/v1` · `kimi-k2.7-code-highspeed` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.ai/docs/api/chat) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $1.9 | $8 | $0.38 | $3.425 | $1.446 | $5.865 | 262,144 | `https://nano-gpt.com/api/v1` · `moonshotai/kimi-k2.7-code-highspeed` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | Vercel AI Gateway (cheapest) | $1.9 | $8 | $0.38 | $3.425 | $1.446 | $5.865 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 4 | Moonshot AI (China) (China region) | $1.9421 | $8.0673 | $0.3884 | $3.4734 | $1.467 | $5.9235 | 262,144 | `https://api.moonshot.cn/v1` · `kimi-k2.7-code-highspeed` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.com/docs/api/chat) | 2026-12-08 |

## FAQ

**Which provider is cheapest for Kimi K2.7 Code HighSpeed?**

As of 2026-12-08, Moonshot AI, NanoGPT and Vercel AI Gateway: $1.9 input, $8 output, $0.38 cache read per 1M tokens, a blended $3.425 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 4 providers.

**How do I call Kimi K2.7 Code HighSpeed on the cheapest provider?**

Moonshot AI takes OpenAI-compatible requests: base URL https://api.moonshot.ai/v1, model id kimi-k2.7-code-highspeed, API key in MOONSHOT_API_KEY (source: https://platform.kimi.ai/docs/api/chat).

**Which provider is cheapest for Kimi K2.7 Code HighSpeed in coding agents with prompt caching?**

As of 2026-12-08, Moonshot AI, NanoGPT and Vercel AI Gateway: $1.9 input, $8 output, $0.38 cache read per 1M tokens, a blended $1.446 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 4 providers.

**Which provider is cheapest for Kimi K2.7 Code HighSpeed when outputs are long?**

As of 2026-12-08, Moonshot AI, NanoGPT and Vercel AI Gateway: $1.9 input, $8 output, $0.38 cache read per 1M tokens, a blended $5.865 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 4 providers.

**What context window does Kimi K2.7 Code HighSpeed have?**

All 4 providers list 262,144 tokens.

**How often are Kimi K2.7 Code HighSpeed prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k2.7-code-highspeed&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/kimi-k2.7-code-highspeed/ · This page as JSON: https://savingrabbit.com/prices/kimi-k2.7-code-highspeed.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
