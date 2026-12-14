# Llama-3.3-70B-Instruct API price: 9 providers compared

As of 2026-12-08, the cheapest listed price for Llama-3.3-70B-Instruct is $0.1/$0.32 per million input/output tokens on DeepInfra, Hugging Face and NanoGPT; 9 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `meta/llama-3.3-70b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.1 | $0.32 | — | $0.155 | — | $0.243 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.1 | $0.32 | — | $0.155 | — | $0.243 | 131,072 | `https://router.huggingface.co/v1` · `meta-llama/Llama-3.3-70B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.1 | $0.32 | $0.1 | $0.155 | $0.122 | $0.243 | 131,072 | `https://nano-gpt.com/api/v1` · `meta-llama/llama-3.3-70b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Groq | $0.59 | $0.79 | — | $0.64 | — | $0.72 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |
| 4 | OpenRouter | $0.59 | $0.79 | $0.295 | $0.64 | $0.4035 | $0.72 | 131,072 | `https://openrouter.ai/api/v1` · `meta-llama/llama-3.3-70b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Azure | $0.71 | $0.71 | — | $0.71 | — | $0.71 | 128,000 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 7 | Amazon Bedrock | $0.72 | $0.72 | — | $0.72 | — | $0.72 | 128,000 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.72 | $0.72 | — | $0.72 | — | $0.72 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 9 | AI/ML API | $0.76176 | $2.383674 | — | $1.1672 | — | $1.816 | 128,000 | `https://api.aimlapi.com/v1` · `meta-llama/Llama-3.3-70B-Instruct-Turbo` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, Groq, Azure, Amazon Bedrock, Vercel AI Gateway, AI/ML API.

## FAQ

**Which provider is cheapest for Llama-3.3-70B-Instruct?**

As of 2026-12-08, DeepInfra, Hugging Face and NanoGPT: $0.1 input, $0.32 output per 1M tokens, a blended $0.155 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 9 providers.

**How do I call Llama-3.3-70B-Instruct on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id meta-llama/Llama-3.3-70B-Instruct, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Llama-3.3-70B-Instruct in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.1 input, $0.32 output, $0.1 cache read per 1M tokens, a blended $0.122 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 9 providers.

**Which provider is cheapest for Llama-3.3-70B-Instruct when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face and NanoGPT: $0.1 input, $0.32 output per 1M tokens, a blended $0.243 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 9 providers.

**What context window does Llama-3.3-70B-Instruct have?**

Listed context windows range from 128,000 to 131,072 tokens across the 9 providers; check the table for each provider.

**How often are Llama-3.3-70B-Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=llama-3.3-70b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/llama-3.3-70b-instruct/ · This page as JSON: https://savingrabbit.com/prices/llama-3.3-70b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
