# Qwen3.5 35B-A3B API price: 10 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3.5 35B-A3B is $0.05977899/$0.47823193 per million input/output tokens on SiliconFlow (China); 10 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3.5-35b-a3b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (China) (China region) (cheapest) | $0.05977899 | $0.47823193 | — | $0.1644 | — | $0.3318 | 262,144 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3.5-35B-A3B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | Alibaba Cloud (China) (China region) | $0.059887 | $0.479092 | — | $0.1647 | — | $0.3324 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen3.5-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 3 | DeepInfra | $0.14 | $1 | $0.05 | $0.355 | $0.163 | $0.699 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | Hugging Face | $0.14 | $1 | $0.05 | $0.355 | $0.163 | $0.699 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.5-35B-A3B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | NanoGPT | $0.14 | $1 | $0.05 | $0.355 | $0.163 | $0.699 | 260,096 | `https://nano-gpt.com/api/v1` · `qwen/qwen3.5-35b-a3b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | OpenRouter | $0.14 | $1 | $0.05 | $0.355 | $0.163 | $0.699 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.5-35b-a3b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Requesty | $0.14 | $1 | $0.05 | $0.355 | $0.163 | $0.699 | 262,144 | `https://router.requesty.ai/v1` · `qwen3.5-35b-a3b` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 8 | SiliconFlow | $0.24 | $1.8 | $0.15 | $0.63 | $0.333 | $1.254 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.5-35B-A3B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 9 | Alibaba Cloud | $0.25 | $2 | — | $0.6875 | — | $1.3875 | 262,144 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen3.5-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 9 | Novita AI | $0.25 | $2 | — | $0.6875 | — | $1.3875 | 262,144 | `https://api.novita.ai/openai` · `qwen/qwen3.5-35b-a3b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: SiliconFlow (China), Alibaba Cloud (China), Alibaba Cloud, Novita AI.

## FAQ

**Which provider is cheapest for Qwen3.5 35B-A3B?**

As of 2026-12-08, SiliconFlow (China): $0.05977899 input, $0.47823193 output per 1M tokens, a blended $0.1644 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 10 providers.

**How do I call Qwen3.5 35B-A3B on the cheapest provider?**

SiliconFlow (China) takes OpenAI-compatible requests: base URL https://api.siliconflow.cn/v1, model id Qwen/Qwen3.5-35B-A3B, API key in SILICONFLOW_CN_API_KEY (source: https://cloud.siliconflow.com/models).

**Which provider is cheapest for Qwen3.5 35B-A3B in coding agents with prompt caching?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT, OpenRouter and Requesty: $0.14 input, $1 output, $0.05 cache read per 1M tokens, a blended $0.163 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 10 providers.

**Which provider is cheapest for Qwen3.5 35B-A3B when outputs are long?**

As of 2026-12-08, SiliconFlow (China): $0.05977899 input, $0.47823193 output per 1M tokens, a blended $0.3318 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 10 providers.

**What context window does Qwen3.5 35B-A3B have?**

Listed context windows range from 260,096 to 262,144 tokens across the 10 providers; check the table for each provider.

**How often are Qwen3.5 35B-A3B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.5-35b-a3b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3.5-35b-a3b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.5-35b-a3b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
