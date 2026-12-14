# Qwen3.8 27B API price: 9 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3.8 27B is $0.04/$1.35 per million input/output tokens on Hugging Face; 9 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3.8-27b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.04 | $1.35 | $0.018 | $0.3675 | $0.1556 | $0.8915 | 1,000,000 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.8-27B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.06 | $1.96 | $0.059 | $0.535 | $0.2493 | $1.295 | 1,024,000 | `https://openrouter.ai/api/v1` · `qwen/qwen3.8-27b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.15 | $1.875 | $0.0375 | $0.5813 | $0.2438 | $1.2713 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | SiliconFlow (China) (China region) | $0.44980438 | $1.79921752 | — | $0.7872 | — | $1.3269 | 262,144 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3.8-27B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | Novita AI | $0.42 | $3 | $0.085 | $1.065 | $0.4435 | $2.097 | 1,000,000 | `https://api.novita.ai/openai` · `qwen/qwen3.8-27b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 6 | Nebius | $0.45 | $3 | $0.1 | $1.0875 | $0.46 | $2.1075 | 1,000,000 | `https://api.tokenfactory.nebius.com/v1` · `Qwen/Qwen3.8-27B` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.5 | $3 | $0.1 | $1.125 | $0.47 | $2.125 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | AI/ML API | $0.4761 | $3.3856 | — | $1.2035 | — | $2.3673 | 262,144 | `https://api.aimlapi.com/v1` · `alibaba/qwen3.8-27b` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 9 | Groq | $0.8 | $4 | — | $1.6 | — | $2.88 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: SiliconFlow (China), AI/ML API, Groq.

## FAQ

**Which provider is cheapest for Qwen3.8 27B?**

As of 2026-12-08, Hugging Face: $0.04 input, $1.35 output, $0.018 cache read per 1M tokens, a blended $0.3675 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 9 providers.

**How do I call Qwen3.8 27B on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id Qwen/Qwen3.8-27B, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Qwen3.8 27B in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face: $0.04 input, $1.35 output, $0.018 cache read per 1M tokens, a blended $0.1556 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 9 providers.

**Which provider is cheapest for Qwen3.8 27B when outputs are long?**

As of 2026-12-08, Hugging Face: $0.04 input, $1.35 output, $0.018 cache read per 1M tokens, a blended $0.8915 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 9 providers.

**What context window does Qwen3.8 27B have?**

Listed context windows range from 131,072 to 1,024,000 tokens across the 9 providers; check the table for each provider.

**How often are Qwen3.8 27B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.8-27b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3.8-27b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.8-27b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
