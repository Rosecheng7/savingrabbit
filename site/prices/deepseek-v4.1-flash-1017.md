# DeepSeek V4.1 Flash 1017 API price: 12 providers compared

As of 2026-12-08, the cheapest listed price for DeepSeek V4.1 Flash 1017 is $0.02/$0.2 per million input/output tokens on Hugging Face and OpenRouter; 12 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `deepseek/deepseek-v4.1-flash-1017`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.02 | $0.2 | $0.001 | $0.065 | $0.0247 | $0.137 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4.1-Flash-1017` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.02 | $0.2 | $0.001 | $0.065 | $0.0247 | $0.137 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4.1-flash-1017` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.098 | $0.294 | $0.00294 | $0.147 | $0.0511 | $0.2254 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | DeepSeek | $0.15 | $0.6 | $0.003 | $0.2625 | $0.0921 | $0.4425 | 1,048,576 | `https://api.deepseek.com` · `deepseek-flash` · `DEEPSEEK_API_KEY` | [models.dev](https://api-docs.deepseek.com/quick_start/pricing) | 2026-12-08 |
| 5 | Baseten | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | `https://inference.baseten.co/v1` · `deepseek-ai/DeepSeek-V4.1-Flash-1017` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 5 | Fireworks AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/deepseek-v4p1-flash-1017` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 5 | Google Vertex AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,000,000 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 5 | Nebius | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `deepseek-ai/DeepSeek-V4.1-Flash-1017` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 5 | Novita AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.novita.ai/openai` · `deepseek/deepseek-v4.1-flash-1017` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Together AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 12 | Requesty | $0.35 | $1.32 | $0.03 | $0.5925 | $0.223 | $0.9805 | 1,048,576 | `https://router.requesty.ai/v1` · `deepseek-v4.1-flash-1017` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

## FAQ

**Which provider is cheapest for DeepSeek V4.1 Flash 1017?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.02 input, $0.2 output, $0.001 cache read per 1M tokens, a blended $0.065 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 12 providers.

**How do I call DeepSeek V4.1 Flash 1017 on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id deepseek-ai/DeepSeek-V4.1-Flash-1017, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for DeepSeek V4.1 Flash 1017 in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.02 input, $0.2 output, $0.001 cache read per 1M tokens, a blended $0.0247 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 12 providers.

**Which provider is cheapest for DeepSeek V4.1 Flash 1017 when outputs are long?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.02 input, $0.2 output, $0.001 cache read per 1M tokens, a blended $0.137 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 12 providers.

**What context window does DeepSeek V4.1 Flash 1017 have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 12 providers; check the table for each provider.

**How often are DeepSeek V4.1 Flash 1017 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4.1-flash-1017&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/deepseek-v4.1-flash-1017/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4.1-flash-1017.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
