# Qwen3.5 397B-A17B API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3.5 397B-A17B is $0.172/$1.032 per million input/output tokens on Alibaba Cloud (China); 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3.5-397b-a17b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (China region) (cheapest) | $0.172 | $1.032 | — | $0.387 | — | $0.731 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen3.5-397b-a17b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 2 | SiliconFlow | $0.39 | $2.34 | — | $0.8775 | — | $1.6575 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.5-397B-A17B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 3 | DeepInfra | $0.45 | $3 | $0.22 | $1.0875 | $0.544 | $2.1075 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | Hugging Face | $0.45 | $3 | $0.22 | $1.0875 | $0.544 | $2.1075 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.5-397B-A17B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | NanoGPT | $0.45 | $3 | $0.22 | $1.0875 | $0.544 | $2.1075 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen3.5-397b-a17b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 6 | OpenRouter | $0.5 | $3.6 | $0.3 | $1.275 | $0.67 | $2.515 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.5-397b-a17b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 7 | Alibaba Cloud | $0.6 | $3.6 | — | $1.35 | — | $2.55 | 262,144 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen3.5-397b-a17b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 7 | Novita AI | $0.6 | $3.6 | — | $1.35 | — | $2.55 | 262,144 | `https://api.novita.ai/openai` · `qwen/qwen3.5-397b-a17b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Alibaba Cloud (China), SiliconFlow, Alibaba Cloud, Novita AI.

## FAQ

**Which provider is cheapest for Qwen3.5 397B-A17B?**

As of 2026-12-08, Alibaba Cloud (China): $0.172 input, $1.032 output per 1M tokens, a blended $0.387 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Qwen3.5 397B-A17B on the cheapest provider?**

Alibaba Cloud (China) takes OpenAI-compatible requests: base URL https://dashscope.aliyuncs.com/compatible-mode/v1, model id qwen3.5-397b-a17b, API key in DASHSCOPE_API_KEY (source: https://www.alibabacloud.com/help/en/model-studio/models).

**Which provider is cheapest for Qwen3.5 397B-A17B in coding agents with prompt caching?**

As of 2026-12-08, DeepInfra, Hugging Face and NanoGPT: $0.45 input, $3 output, $0.22 cache read per 1M tokens, a blended $0.544 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Qwen3.5 397B-A17B when outputs are long?**

As of 2026-12-08, Alibaba Cloud (China): $0.172 input, $1.032 output per 1M tokens, a blended $0.731 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Qwen3.5 397B-A17B have?**

All 8 providers list 262,144 tokens.

**How often are Qwen3.5 397B-A17B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.5-397b-a17b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3.5-397b-a17b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.5-397b-a17b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
