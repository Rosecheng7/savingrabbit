# GPT OSS 20B API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for GPT OSS 20B is $0.018/$0.09 per million input/output tokens on Hugging Face; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `openai/gpt-oss-20b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.018 | $0.09 | $0.009 | $0.036 | $0.0189 | $0.0648 | 131,072 | `https://router.huggingface.co/v1` · `openai/gpt-oss-20b` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.03 | $0.13 | $0.03 | $0.055 | $0.04 | $0.095 | 131,072 | `https://openrouter.ai/api/v1` · `openai/gpt-oss-20b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.03 | $0.14 | $0.015 | $0.0575 | $0.0305 | $0.1015 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | NanoGPT | $0.03 | $0.14 | $0.015 | $0.0575 | $0.0305 | $0.1015 | 131,072 | `https://nano-gpt.com/api/v1` · `openai/gpt-oss-20b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | Vercel AI Gateway | $0.03 | $0.14 | — | $0.0575 | — | $0.1015 | 131,072 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | SiliconFlow | $0.04 | $0.18 | — | $0.075 | — | $0.131 | 131,000 | `https://api.siliconflow.com/v1` · `openai/gpt-oss-20b` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 7 | AI/ML API | $0.07935 | $0.3174 | $0.039675 | $0.1389 | $0.0754 | $0.2341 | 131,000 | `https://api.aimlapi.com/v1` · `openai/gpt-oss-20b` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 8 | Groq | $0.17 | $0.36 | $0.09 | $0.2175 | $0.133 | $0.2935 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Vercel AI Gateway, SiliconFlow.

## FAQ

**Which provider is cheapest for GPT OSS 20B?**

As of 2026-12-08, Hugging Face: $0.018 input, $0.09 output, $0.009 cache read per 1M tokens, a blended $0.036 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call GPT OSS 20B on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id openai/gpt-oss-20b, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for GPT OSS 20B in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face: $0.018 input, $0.09 output, $0.009 cache read per 1M tokens, a blended $0.0189 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for GPT OSS 20B when outputs are long?**

As of 2026-12-08, Hugging Face: $0.018 input, $0.09 output, $0.009 cache read per 1M tokens, a blended $0.0648 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does GPT OSS 20B have?**

Listed context windows range from 131,000 to 131,072 tokens across the 8 providers; check the table for each provider.

**How often are GPT OSS 20B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=gpt-oss-20b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/gpt-oss-20b/ · This page as JSON: https://savingrabbit.com/prices/gpt-oss-20b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
