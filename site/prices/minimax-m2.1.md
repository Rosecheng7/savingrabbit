# MiniMax-M2.1 API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for MiniMax-M2.1 is $0.3/$1.2 per million input/output tokens on Amazon Bedrock, MiniMax and Vercel AI Gateway; 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `minimax/MiniMax-M2.1`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Amazon Bedrock (cheapest) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 196,608 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 1 | MiniMax (cheapest) | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 204,800 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 1 | Vercel AI Gateway (cheapest) | $0.3 | $1.2 | $0.15 | $0.525 | $0.285 | $0.885 | 204,800 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 4 | MiniMax (China) (China region) | $0.3137 | $1.2549 | $0.0314 | $0.549 | $0.2102 | $0.9255 | 204,800 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |
| 5 | Alibaba Cloud (China) (China region) | $0.314607 | $1.258428 | $0.031461 | $0.5506 | $0.2108 | $0.9281 | 204,800 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `MiniMax/MiniMax-M2.1` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 6 | NanoGPT | $0.33 | $1.32 | $0.165 | $0.5775 | $0.3135 | $0.9735 | 200,000 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m2.1` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Amazon Bedrock.

## FAQ

**Which provider is cheapest for MiniMax-M2.1?**

As of 2026-12-08, Amazon Bedrock, MiniMax and Vercel AI Gateway: $0.3 input, $1.2 output per 1M tokens, a blended $0.525 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**Which provider is cheapest for MiniMax-M2.1 in coding agents with prompt caching?**

As of 2026-12-08, MiniMax: $0.3 input, $1.2 output, $0.03 cache read per 1M tokens, a blended $0.201 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for MiniMax-M2.1 when outputs are long?**

As of 2026-12-08, Amazon Bedrock, MiniMax and Vercel AI Gateway: $0.3 input, $1.2 output per 1M tokens, a blended $0.885 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does MiniMax-M2.1 have?**

Listed context windows range from 196,608 to 204,800 tokens across the 6 providers; check the table for each provider.

**How often are MiniMax-M2.1 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m2.1&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/minimax-m2.1/ · This page as JSON: https://savingrabbit.com/prices/minimax-m2.1.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
