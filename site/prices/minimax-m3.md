# MiniMax-M3 API price: 14 providers compared

As of 2026-12-08, the cheapest listed price for MiniMax-M3 is $0.23/$0.96 per million input/output tokens on Hugging Face; 14 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `minimax/MiniMax-M3`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.23 | $0.96 | $0.05 | $0.4125 | $0.177 | $0.7045 | 1,048,576 | `https://router.huggingface.co/v1` · `MiniMaxAI/MiniMax-M3` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | DeepInfra | $0.28 | $1.1 | $0.056 | $0.485 | $0.2052 | $0.813 | 524,288 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | BlockRun · [Call via BlockRun](https://blockrun.ai/models/minimax-minimax-m3) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 1,048,576 | `https://api.blockrun.ai/v1` · `minimax/minimax-m3` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 3 | Fireworks AI | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 512,000 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/minimax-m3` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 3 | MiniMax | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,000,000 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 3 | NanoGPT | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 512,000 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m3` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | Nebius | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `MiniMaxAI/MiniMax-M3` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 3 | Novita AI | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,000,000 | `https://api.novita.ai/openai` · `minimax/minimax-m3` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 3 | OpenRouter | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,048,576 | `https://openrouter.ai/api/v1` · `minimax/minimax-m3` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Requesty | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 512,000 | `https://router.requesty.ai/v1` · `minimax-m3` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 3 | SiliconFlow | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,048,576 | `https://api.siliconflow.com/v1` · `MiniMaxAI/MiniMax-M3` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 3 | Vercel AI Gateway | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 13 | MiniMax (China) (China region) | $0.3137 | $1.2549 | $0.0627 | $0.549 | $0.2321 | $0.9255 | 1,000,000 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |
| 14 | Alibaba Cloud (China) (China region) | $0.314607 | $1.258428 | $0.062921 | $0.5506 | $0.2328 | $0.9281 | 1,048,576 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `MiniMax/MiniMax-M3` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: BlockRun.

## FAQ

**Which provider is cheapest for MiniMax-M3?**

As of 2026-12-08, Hugging Face: $0.23 input, $0.96 output, $0.05 cache read per 1M tokens, a blended $0.4125 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 14 providers.

**How do I call MiniMax-M3 on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id MiniMaxAI/MiniMax-M3, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for MiniMax-M3 in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face: $0.23 input, $0.96 output, $0.05 cache read per 1M tokens, a blended $0.177 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 14 providers.

**Which provider is cheapest for MiniMax-M3 when outputs are long?**

As of 2026-12-08, Hugging Face: $0.23 input, $0.96 output, $0.05 cache read per 1M tokens, a blended $0.7045 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 14 providers.

**What context window does MiniMax-M3 have?**

Listed context windows range from 512,000 to 1,048,576 tokens across the 14 providers; check the table for each provider.

**How often are MiniMax-M3 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m3&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/minimax-m3/ · This page as JSON: https://savingrabbit.com/prices/minimax-m3.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
