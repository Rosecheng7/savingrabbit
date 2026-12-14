# MiniMax-M2 API price: 4 providers compared

As of 2026-12-08, the cheapest listed price for MiniMax-M2 is $0.17/$1.53 per million input/output tokens on NanoGPT; 4 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `minimax/MiniMax-M2`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (cheapest) | $0.17 | $1.53 | $0.085 | $0.51 | $0.2465 | $1.054 | 200,000 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m2` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | Amazon Bedrock | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 204,608 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 2 | MiniMax | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 204,800 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 4 | MiniMax (China) (China region) | $0.3137 | $1.2549 | $0.0314 | $0.549 | $0.2102 | $0.9255 | 204,800 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Amazon Bedrock, MiniMax.

## FAQ

**Which provider is cheapest for MiniMax-M2?**

As of 2026-12-08, NanoGPT: $0.17 input, $1.53 output, $0.085 cache read per 1M tokens, a blended $0.51 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 4 providers.

**How do I call MiniMax-M2 on the cheapest provider?**

NanoGPT takes OpenAI-compatible requests: base URL https://nano-gpt.com/api/v1, model id minimax/minimax-m2, API key in NANO_GPT_API_KEY (source: https://docs.nano-gpt.com).

**Which provider is cheapest for MiniMax-M2 in coding agents with prompt caching?**

As of 2026-12-08, MiniMax (China): $0.3137 input, $1.2549 output, $0.0314 cache read per 1M tokens, a blended $0.2102 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 4 providers.

**Which provider is cheapest for MiniMax-M2 when outputs are long?**

As of 2026-12-08, Amazon Bedrock and MiniMax: $0.3 input, $1.2 output per 1M tokens, a blended $0.885 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 4 providers.

**What context window does MiniMax-M2 have?**

Listed context windows range from 200,000 to 204,800 tokens across the 4 providers; check the table for each provider.

**How often are MiniMax-M2 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m2&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/minimax-m2/ · This page as JSON: https://savingrabbit.com/prices/minimax-m2.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
