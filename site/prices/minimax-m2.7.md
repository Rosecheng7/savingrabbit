# MiniMax-M2.7 API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for MiniMax-M2.7 is $0.3/$1.2 per million input/output tokens on MiniMax, Novita AI and Vercel AI Gateway; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `minimax/MiniMax-M2.7`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | MiniMax (cheapest) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 204,800 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 1 | Novita AI (cheapest) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 204,800 | `https://api.novita.ai/openai` · `minimax/minimax-m2.7` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 1 | Vercel AI Gateway (cheapest) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 204,800 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 4 | MiniMax (China) (China region) | $0.3137 | $1.2549 | $0.0627 | $0.549 | $0.2321 | $0.9255 | 204,800 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |
| 5 | Alibaba Cloud (China) (China region) | $0.31513 | $1.260521 | $0.063026 | $0.5515 | $0.2332 | $0.9296 | 204,800 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `MiniMax/MiniMax-M2.7` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 6 | Hugging Face | $0.6 | $1.8 | — | $0.9 | — | $1.38 | 196,608 | `https://router.huggingface.co/v1` · `MiniMaxAI/MiniMax-M2.7` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 6 | OpenRouter | $0.6 | $1.8 | — | $0.9 | — | $1.38 | 196,608 | `https://openrouter.ai/api/v1` · `minimax/minimax-m2.7` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 8 | NanoGPT | $0.6543 | $2.7625 | $0.32715 | $1.1814 | $0.6361 | $2.0246 | 204,800 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m2.7` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Hugging Face, OpenRouter.

## FAQ

**Which provider is cheapest for MiniMax-M2.7?**

As of 2026-12-08, MiniMax, Novita AI and Vercel AI Gateway: $0.3 input, $1.2 output, $0.06 cache read per 1M tokens, a blended $0.525 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call MiniMax-M2.7 on the cheapest provider?**

Novita AI takes OpenAI-compatible requests: base URL https://api.novita.ai/openai, model id minimax/minimax-m2.7, API key in NOVITA_API_KEY (source: https://novita.ai/docs/guides/introduction).

**Which provider is cheapest for MiniMax-M2.7 in coding agents with prompt caching?**

As of 2026-12-08, MiniMax, Novita AI and Vercel AI Gateway: $0.3 input, $1.2 output, $0.06 cache read per 1M tokens, a blended $0.222 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for MiniMax-M2.7 when outputs are long?**

As of 2026-12-08, MiniMax, Novita AI and Vercel AI Gateway: $0.3 input, $1.2 output, $0.06 cache read per 1M tokens, a blended $0.885 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does MiniMax-M2.7 have?**

Listed context windows range from 196,608 to 204,800 tokens across the 8 providers; check the table for each provider.

**How often are MiniMax-M2.7 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m2.7&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/minimax-m2.7/ · This page as JSON: https://savingrabbit.com/prices/minimax-m2.7.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
