# GPT OSS 120B API price: 12 providers compared

As of 2026-12-08, the cheapest listed price for GPT OSS 120B is $0.03/$0.15 per million input/output tokens on Hugging Face; 12 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `openai/gpt-oss-120b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.03 | $0.15 | $0.03 | $0.06 | $0.042 | $0.108 | 131,072 | `https://router.huggingface.co/v1` · `openai/gpt-oss-120b` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | DeepInfra | $0.037 | $0.17 | $0.0185 | $0.0703 | $0.0374 | $0.1235 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | SiliconFlow | $0.05 | $0.45 | — | $0.15 | — | $0.31 | 131,000 | `https://api.siliconflow.com/v1` · `openai/gpt-oss-120b` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 4 | Google Vertex AI | $0.09 | $0.36 | — | $0.1575 | — | $0.2655 | 131,072 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 4 | OpenRouter | $0.09 | $0.36 | — | $0.1575 | — | $0.2655 | 131,072 | `https://openrouter.ai/api/v1` · `openai/gpt-oss-120b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Baseten | $0.1 | $0.5 | $0.1 | $0.2 | $0.14 | $0.36 | 128,072 | `https://inference.baseten.co/v1` · `openai/gpt-oss-120b` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.1 | $0.5 | $0.1 | $0.2 | $0.14 | $0.36 | 131,072 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | Azure | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 131,072 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 8 | Nebius | $0.15 | $0.6 | $0.1 | $0.2625 | $0.16 | $0.4425 | 131,072 | `https://api.tokenfactory.nebius.com/v1` · `openai/gpt-oss-120b` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 8 | Together AI | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 131,072 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 11 | Groq | $0.33 | $0.71 | $0.17 | $0.425 | $0.256 | $0.577 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |
| 12 | AI/ML API | $0.3703 | $1.0051 | $0.3703 | $0.529 | $0.4338 | $0.7829 | 131,000 | `https://api.aimlapi.com/v1` · `openai/gpt-oss-120b` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: SiliconFlow, Google Vertex AI, OpenRouter, Azure, Together AI.

## FAQ

**Which provider is cheapest for GPT OSS 120B?**

As of 2026-12-08, Hugging Face: $0.03 input, $0.15 output, $0.03 cache read per 1M tokens, a blended $0.06 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 12 providers.

**How do I call GPT OSS 120B on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id openai/gpt-oss-120b, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for GPT OSS 120B in coding agents with prompt caching?**

As of 2026-12-08, DeepInfra: $0.037 input, $0.17 output, $0.0185 cache read per 1M tokens, a blended $0.0374 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 12 providers.

**Which provider is cheapest for GPT OSS 120B when outputs are long?**

As of 2026-12-08, Hugging Face: $0.03 input, $0.15 output, $0.03 cache read per 1M tokens, a blended $0.108 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 12 providers.

**What context window does GPT OSS 120B have?**

Listed context windows range from 128,072 to 131,072 tokens across the 12 providers; check the table for each provider.

**How often are GPT OSS 120B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=gpt-oss-120b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/gpt-oss-120b/ · This page as JSON: https://savingrabbit.com/prices/gpt-oss-120b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
