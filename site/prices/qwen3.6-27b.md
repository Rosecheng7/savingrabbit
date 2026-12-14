# Qwen3.6 27B API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3.6 27B is $0.25/$2.43 per million input/output tokens on OpenRouter; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3.6-27b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenRouter (cheapest) | $0.25 | $2.43 | $0.025 | $0.795 | $0.3105 | $1.667 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.6-27b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Alibaba Cloud (China) (China region) | $0.449149 | $2.694894 | — | $1.0106 | — | $1.9089 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen3.6-27b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 3 | SiliconFlow (China) (China region) | $0.44980438 | $2.69882628 | — | $1.0121 | — | $1.9117 | 262,144 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3.6-27B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 4 | SiliconFlow | $0.3 | $3.2 | — | $1.025 | — | $2.185 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.6-27B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | DeepInfra | $0.32 | $3.2 | — | $1.04 | — | $2.192 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 5 | Hugging Face | $0.32 | $3.2 | — | $1.04 | — | $2.192 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.6-27B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 7 | Alibaba Cloud | $0.6 | $3.6 | — | $1.35 | — | $2.55 | 262,144 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen3.6-27b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.6 | $3.6 | — | $1.35 | — | $2.55 | 256,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Alibaba Cloud (China), SiliconFlow (China), SiliconFlow, DeepInfra, Hugging Face, Alibaba Cloud, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for Qwen3.6 27B?**

As of 2026-12-08, OpenRouter: $0.25 input, $2.43 output, $0.025 cache read per 1M tokens, a blended $0.795 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Qwen3.6 27B on the cheapest provider?**

OpenRouter takes OpenAI-compatible requests: base URL https://openrouter.ai/api/v1, model id qwen/qwen3.6-27b, API key in OPENROUTER_API_KEY (source: https://openrouter.ai/docs/quickstart#using-the-openai-sdk).

**Which provider is cheapest for Qwen3.6 27B in coding agents with prompt caching?**

As of 2026-12-08, OpenRouter: $0.25 input, $2.43 output, $0.025 cache read per 1M tokens, a blended $0.3105 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Qwen3.6 27B when outputs are long?**

As of 2026-12-08, OpenRouter: $0.25 input, $2.43 output, $0.025 cache read per 1M tokens, a blended $1.667 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Qwen3.6 27B have?**

Listed context windows range from 256,000 to 262,144 tokens across the 8 providers; check the table for each provider.

**How often are Qwen3.6 27B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.6-27b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3.6-27b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.6-27b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
