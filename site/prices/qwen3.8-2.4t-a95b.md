# Qwen3.8 2.4T A95B API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3.8 2.4T A95B is $2/$6 per million input/output tokens on Fireworks AI, Hugging Face, Novita AI, OpenRouter, Requesty, SiliconFlow and Vercel AI Gateway; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3.8-2.4t-a95b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Fireworks AI (cheapest) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 262,144 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/qwen3p8-2p4t-a95b` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 1,000,000 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.8-2.4T-A95B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | Novita AI (cheapest) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 1,000,000 | `https://api.novita.ai/openai` · `qwen/qwen3.8-2.4t-a95b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 1,000,000 | `https://openrouter.ai/api/v1` · `qwen/qwen3.8-2.4t-a95b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 1 | Requesty (cheapest) | $2 | $6 | $0.2 | $3 | $1.14 | $4.6 | 262,144 | `https://router.requesty.ai/v1` · `qwen3.8-2.4T-A95B` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 1 | SiliconFlow (cheapest) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 1,049,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.8-2.4T-A95B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 1 | Vercel AI Gateway (cheapest) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | AI/ML API | $2.645 | $6.6125 | $0.529 | $3.6369 | $1.5606 | $5.2239 | 262,144 | `https://api.aimlapi.com/v1` · `alibaba/qwen3.8-2.4t-a95b` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

## FAQ

**Which provider is cheapest for Qwen3.8 2.4T A95B?**

As of 2026-12-08, Fireworks AI, Hugging Face, Novita AI, OpenRouter, Requesty, SiliconFlow and Vercel AI Gateway: $2 input, $6 output, $0.25 cache read per 1M tokens, a blended $3 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Qwen3.8 2.4T A95B on the cheapest provider?**

Fireworks AI takes OpenAI-compatible requests: base URL https://api.fireworks.ai/inference/v1, model id accounts/fireworks/models/qwen3p8-2p4t-a95b, API key in FIREWORKS_API_KEY (source: https://fireworks.ai/docs/).

**Which provider is cheapest for Qwen3.8 2.4T A95B in coding agents with prompt caching?**

As of 2026-12-08, Requesty: $2 input, $6 output, $0.2 cache read per 1M tokens, a blended $1.14 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Qwen3.8 2.4T A95B when outputs are long?**

As of 2026-12-08, Fireworks AI, Hugging Face, Novita AI, OpenRouter, Requesty, SiliconFlow and Vercel AI Gateway: $2 input, $6 output, $0.25 cache read per 1M tokens, a blended $4.6 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Qwen3.8 2.4T A95B have?**

Listed context windows range from 262,144 to 1,049,000 tokens across the 8 providers; check the table for each provider.

**How often are Qwen3.8 2.4T A95B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.8-2.4t-a95b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3.8-2.4t-a95b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.8-2.4t-a95b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
