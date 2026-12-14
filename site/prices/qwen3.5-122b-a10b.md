# Qwen3.5 122B-A10B API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3.5 122B-A10B is $0.119773/$0.958184 per million input/output tokens on Alibaba Cloud (China); 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3.5-122b-a10b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (China region) (cheapest) | $0.119773 | $0.958184 | — | $0.3294 | — | $0.6647 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen3.5-122b-a10b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 2 | OpenRouter | $0.26 | $2.08 | — | $0.715 | — | $1.443 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.5-122b-a10b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | SiliconFlow | $0.26 | $2.08 | — | $0.715 | — | $1.443 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.5-122B-A10B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 4 | Alibaba Cloud | $0.4 | $3.2 | — | $1.1 | — | $2.22 | 262,144 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen3.5-122b-a10b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 4 | NanoGPT | $0.4 | $3.2 | $0.2 | $1.1 | $0.54 | $2.22 | 131,072 | `https://nano-gpt.com/api/v1` · `qwen/qwen3.5-122b-a10b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Novita AI | $0.4 | $3.2 | — | $1.1 | — | $2.22 | 262,144 | `https://api.novita.ai/openai` · `qwen/qwen3.5-122b-a10b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Alibaba Cloud (China), OpenRouter, SiliconFlow, Alibaba Cloud, Novita AI.

## FAQ

**Which provider is cheapest for Qwen3.5 122B-A10B?**

As of 2026-12-08, Alibaba Cloud (China): $0.119773 input, $0.958184 output per 1M tokens, a blended $0.3294 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**How do I call Qwen3.5 122B-A10B on the cheapest provider?**

Alibaba Cloud (China) takes OpenAI-compatible requests: base URL https://dashscope.aliyuncs.com/compatible-mode/v1, model id qwen3.5-122b-a10b, API key in DASHSCOPE_API_KEY (source: https://www.alibabacloud.com/help/en/model-studio/models).

**Which provider is cheapest for Qwen3.5 122B-A10B in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.4 input, $3.2 output, $0.2 cache read per 1M tokens, a blended $0.54 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for Qwen3.5 122B-A10B when outputs are long?**

As of 2026-12-08, Alibaba Cloud (China): $0.119773 input, $0.958184 output per 1M tokens, a blended $0.6647 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does Qwen3.5 122B-A10B have?**

Listed context windows range from 131,072 to 262,144 tokens across the 6 providers; check the table for each provider.

**How often are Qwen3.5 122B-A10B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.5-122b-a10b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3.5-122b-a10b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.5-122b-a10b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
