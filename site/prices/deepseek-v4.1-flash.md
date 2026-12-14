# DeepSeek V4.1 Flash API price: 13 providers compared

As of 2026-12-08, the cheapest listed price for DeepSeek V4.1 Flash is $0.0675/$0.27 per million input/output tokens on AI/ML API; 13 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `deepseek/deepseek-v4.1-flash`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | AI/ML API (cheapest) | $0.0675 | $0.27 | $0.00135 | $0.1181 | $0.0414 | $0.1991 | 1,048,576 | `https://api.aimlapi.com/v1` · `deepseek/deepseek-v4.1-flash` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 2 | Hugging Face | $0.0503 | $0.48 | $0.018 | $0.1577 | $0.0707 | $0.3296 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4.1-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.0503 | $0.48 | $0.018 | $0.1577 | $0.0707 | $0.3296 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4.1-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | BlockRun · [Call via BlockRun](https://blockrun.ai/models/deepseek-deepseek-v4.1-flash) | $0.14 | $0.28 | $0.006 | $0.175 | $0.0602 | $0.231 | 1,048,576 | `https://api.blockrun.ai/v1` · `deepseek/deepseek-v4.1-flash` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 5 | DeepInfra | $0.14 | $0.42 | $0.0042 | $0.21 | $0.0729 | $0.322 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 6 | Azure | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,000,000 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 6 | Baseten | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | `https://inference.baseten.co/v1` · `deepseek-ai/DeepSeek-V4.1-Flash` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 6 | Fireworks AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/deepseek-v4p1-flash` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 6 | Google Vertex AI | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 1,000,000 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 6 | Novita AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.novita.ai/openai` · `deepseek/deepseek-v4.1-flash` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 6 | Together AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 13 | Requesty | $0.5 | $1.5 | $0.05 | $0.75 | $0.285 | $1.15 | 1,048,576 | `https://router.requesty.ai/v1` · `deepseek-v4.1-flash` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

## FAQ

**Which provider is cheapest for DeepSeek V4.1 Flash?**

As of 2026-12-08, AI/ML API: $0.0675 input, $0.27 output, $0.00135 cache read per 1M tokens, a blended $0.1181 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 13 providers.

**How do I call DeepSeek V4.1 Flash on the cheapest provider?**

AI/ML API takes OpenAI-compatible requests: base URL https://api.aimlapi.com/v1, model id deepseek/deepseek-v4.1-flash, API key in AIMLAPI_API_KEY (source: https://docs.aimlapi.com).

**Which provider is cheapest for DeepSeek V4.1 Flash in coding agents with prompt caching?**

As of 2026-12-08, AI/ML API: $0.0675 input, $0.27 output, $0.00135 cache read per 1M tokens, a blended $0.0414 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 13 providers.

**Which provider is cheapest for DeepSeek V4.1 Flash when outputs are long?**

As of 2026-12-08, AI/ML API: $0.0675 input, $0.27 output, $0.00135 cache read per 1M tokens, a blended $0.1991 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 13 providers.

**What context window does DeepSeek V4.1 Flash have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 13 providers; check the table for each provider.

**How often are DeepSeek V4.1 Flash prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4.1-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/deepseek-v4.1-flash/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4.1-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
