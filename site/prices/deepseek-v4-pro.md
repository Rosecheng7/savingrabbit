# DeepSeek V4 Pro API price: 11 providers compared

As of 2026-12-08, the cheapest listed price for DeepSeek V4 Pro is $0.66/$1.98 per million input/output tokens on AI/ML API; 11 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `deepseek/deepseek-v4-pro`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | AI/ML API (cheapest) | $0.66 | $1.98 | $0.022 | $0.99 | $0.3454 | $1.518 | 1,000,000 | `https://api.aimlapi.com/v1` · `deepseek/deepseek-v4-pro` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 2 | OpenRouter | $0.89 | $1.5069 | $0.2 | $1.0442 | $0.4687 | $1.291 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4-pro` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Hugging Face | $0.89 | $1.5357 | $0.2 | $1.0514 | $0.4716 | $1.3097 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4-Pro` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 4 | DeepInfra | $1.3 | $2.6 | $0.1 | $1.625 | $0.59 | $2.145 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 5 | SiliconFlow | $1.50162 | $3.135 | $0.135 | $1.91 | $0.7083 | $2.5633 | 1,000,000 | `https://api.siliconflow.com/v1` · `deepseek-ai/DeepSeek-V4-Pro` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | BlockRun · [Call via BlockRun](https://blockrun.ai/models/deepseek-deepseek-v4-pro) | $1.32 | $3.96 | $0.21 | $1.98 | $0.807 | $3.036 | 1,048,576 | `https://api.blockrun.ai/v1` · `deepseek/deepseek-v4-pro` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 6 | Requesty | $1.32 | $3.96 | $0.044 | $1.98 | $0.6908 | $3.036 | 1,000,000 | `https://router.requesty.ai/v1` · `deepseek-v4-pro` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Vercel AI Gateway | $1.32 | $3.96 | $0.132 | $1.98 | $0.7524 | $3.036 | 1,048,600 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 9 | Novita AI | $1.6 | $3.2 | $0.135 | $2 | $0.7345 | $2.64 | 1,048,576 | `https://api.novita.ai/openai` · `deepseek/deepseek-v4-pro` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 10 | Azure | $1.74 | $3.48 | $0.145 | $2.175 | $0.7975 | $2.871 | 1,000,000 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 11 | SiliconFlow (China) (China region) | $1.79336973 | $3.58673947 | $0.14944748 | $2.2417 | $0.822 | $2.9591 | 1,049,000 | `https://api.siliconflow.cn/v1` · `deepseek-ai/DeepSeek-V4-Pro` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**Which provider is cheapest for DeepSeek V4 Pro?**

As of 2026-12-08, AI/ML API: $0.66 input, $1.98 output, $0.022 cache read per 1M tokens, a blended $0.99 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 11 providers.

**How do I call DeepSeek V4 Pro on the cheapest provider?**

AI/ML API takes OpenAI-compatible requests: base URL https://api.aimlapi.com/v1, model id deepseek/deepseek-v4-pro, API key in AIMLAPI_API_KEY (source: https://docs.aimlapi.com).

**Which provider is cheapest for DeepSeek V4 Pro in coding agents with prompt caching?**

As of 2026-12-08, AI/ML API: $0.66 input, $1.98 output, $0.022 cache read per 1M tokens, a blended $0.3454 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 11 providers.

**Which provider is cheapest for DeepSeek V4 Pro when outputs are long?**

As of 2026-12-08, OpenRouter: $0.89 input, $1.5069 output, $0.2 cache read per 1M tokens, a blended $1.291 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 11 providers.

**What context window does DeepSeek V4 Pro have?**

Listed context windows range from 1,000,000 to 1,049,000 tokens across the 11 providers; check the table for each provider.

**How often are DeepSeek V4 Pro prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4-pro&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/deepseek-v4-pro/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4-pro.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
