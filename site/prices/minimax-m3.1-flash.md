# MiniMax-M3.1-Flash API price: 12 providers compared

As of 2026-12-08, the cheapest listed price for MiniMax-M3.1-Flash is $0.075/$0.3 per million input/output tokens on OpenRouter; 12 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `minimax/MiniMax-M3.1-Flash`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenRouter (cheapest) | $0.075 | $0.3 | $0.0075 | $0.1313 | $0.0503 | $0.2213 | 1,048,576 | `https://openrouter.ai/api/v1` · `minimax/minimax-m3.1-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Hugging Face | $0.13125 | $0.525 | $0.013125 | $0.2297 | $0.0879 | $0.3872 | 1,048,576 | `https://router.huggingface.co/v1` · `MiniMaxAI/MiniMax-M3.1-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | MiniMax (China) (China region) | $0.1494 | $0.5976 | $0.0149 | $0.2615 | $0.1001 | $0.4407 | 1,000,000 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |
| 4 | Alibaba Cloud (China) (China region) | $0.149813 | $0.599252 | $0.014981 | $0.2622 | $0.1004 | $0.4419 | 1,000,000 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `MiniMax/MiniMax-M3.1-Flash` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | Fireworks AI | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/minimax-m3p1-flash` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 5 | MiniMax | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,000,000 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 5 | NanoGPT | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,048,576 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m3.1-flash` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 5 | Nebius | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `MiniMaxAI/MiniMax-M3.1-Flash` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 5 | Novita AI | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,000,000 | `https://api.novita.ai/openai` · `minimax/minimax-m3.1-flash` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Together AI | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 12 | Requesty | $0.3 | $1.2 | $0.07 | $0.525 | $0.229 | $0.885 | 1,048,576 | `https://router.requesty.ai/v1` · `minimax-m3.1-flash` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

Rows marked free are $0 listings (free tiers). They are true listings but are not ranked against paid rows. All free tiers: free open-model APIs.

- **BlockRun** (free) · `nvidia/minimax-m3.1-flash` · Context 1,048,576 · No key, no wallet. Capacity is shared: when the model is busy, another free model answers and the response's model field names it. · `https://blockrun.ai/api/v1` · `nvidia/minimax-m3.1-flash` · no key · https://api.blockrun.ai/v1/models · curl: `curl https://blockrun.ai/api/v1/chat/completions -H "Content-Type: application/json" -d '{"model": "nvidia/minimax-m3.1-flash", "messages": [{"role": "user", "content": "Hello"}]}'`
- **NVIDIA** (free) · `minimaxai/minimax-m3.1-flash` · Context 262,144 · `https://integrate.api.nvidia.com/v1` · `minimaxai/minimax-m3.1-flash` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/

https://savingrabbit.com/prices/free/

## FAQ

**Which provider is cheapest for MiniMax-M3.1-Flash?**

As of 2026-12-08, OpenRouter: $0.075 input, $0.3 output, $0.0075 cache read per 1M tokens, a blended $0.1313 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 12 providers.

**How do I call MiniMax-M3.1-Flash on the cheapest provider?**

OpenRouter takes OpenAI-compatible requests: base URL https://openrouter.ai/api/v1, model id minimax/minimax-m3.1-flash, API key in OPENROUTER_API_KEY (source: https://openrouter.ai/docs/quickstart#using-the-openai-sdk).

**Which provider is cheapest for MiniMax-M3.1-Flash in coding agents with prompt caching?**

As of 2026-12-08, OpenRouter: $0.075 input, $0.3 output, $0.0075 cache read per 1M tokens, a blended $0.0503 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 12 providers.

**Which provider is cheapest for MiniMax-M3.1-Flash when outputs are long?**

As of 2026-12-08, OpenRouter: $0.075 input, $0.3 output, $0.0075 cache read per 1M tokens, a blended $0.2213 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 12 providers.

**What context window does MiniMax-M3.1-Flash have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 12 providers; check the table for each provider.

**How often are MiniMax-M3.1-Flash prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m3.1-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/minimax-m3.1-flash/ · This page as JSON: https://savingrabbit.com/prices/minimax-m3.1-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
