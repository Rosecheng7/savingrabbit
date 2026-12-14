# Qwen3.6 35B-A3B API price: 9 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3.6 35B-A3B is $0.1/$0.89 per million input/output tokens on Hugging Face; 9 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3.6-35b-a3b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.1 | $0.89 | $0.035 | $0.2975 | $0.1335 | $0.6135 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.6-35B-A3B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | DeepInfra | $0.1 | $0.95 | $0.1 | $0.3125 | $0.185 | $0.6525 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | OpenRouter | $0.12 | $0.9 | $0.108 | $0.315 | $0.1896 | $0.627 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.6-35b-a3b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Novita AI | $0.248 | $1.485 | — | $0.5573 | — | $1.0521 | 262,144 | `https://api.novita.ai/openai` · `qwen/qwen3.6-35b-a3b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | SiliconFlow (China) (China region) | $0.26900546 | $1.61403276 | — | $0.6053 | — | $1.1433 | 262,144 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3.6-35B-A3B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | Alibaba Cloud (China) (China region) | $0.269489 | $1.616936 | — | $0.6064 | — | $1.1453 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen3.6-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 7 | SiliconFlow | $0.24 | $1.8 | $0.15 | $0.63 | $0.333 | $1.254 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.6-35B-A3B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 8 | Alibaba Cloud | $0.375 | $2.25 | — | $0.8438 | — | $1.5938 | 262,144 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen3.6-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 8 | Vercel AI Gateway | $0.375 | $2.25 | — | $0.8438 | — | $1.5938 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Novita AI, SiliconFlow (China), Alibaba Cloud (China), Alibaba Cloud, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for Qwen3.6 35B-A3B?**

As of 2026-12-08, Hugging Face: $0.1 input, $0.89 output, $0.035 cache read per 1M tokens, a blended $0.2975 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 9 providers.

**How do I call Qwen3.6 35B-A3B on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id Qwen/Qwen3.6-35B-A3B, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Qwen3.6 35B-A3B in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face: $0.1 input, $0.89 output, $0.035 cache read per 1M tokens, a blended $0.1335 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 9 providers.

**Which provider is cheapest for Qwen3.6 35B-A3B when outputs are long?**

As of 2026-12-08, Hugging Face: $0.1 input, $0.89 output, $0.035 cache read per 1M tokens, a blended $0.6135 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 9 providers.

**What context window does Qwen3.6 35B-A3B have?**

All 9 providers list 262,144 tokens.

**How often are Qwen3.6 35B-A3B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.6-35b-a3b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3.6-35b-a3b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.6-35b-a3b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
