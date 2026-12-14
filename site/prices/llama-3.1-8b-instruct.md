# Llama-3.1-8B-Instruct API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Llama-3.1-8B-Instruct is $0.02/$0.04 per million input/output tokens on DeepInfra, Hugging Face and NanoGPT; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `meta/llama-3.1-8b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.02 | $0.04 | — | $0.025 | — | $0.033 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.02 | $0.04 | — | $0.025 | — | $0.033 | 131,072 | `https://router.huggingface.co/v1` · `meta-llama/Llama-3.1-8B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.02 | $0.04 | $0.01 | $0.025 | $0.015 | $0.033 | 131,072 | `https://nano-gpt.com/api/v1` · `meta-llama/llama-3.1-8b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Novita AI | $0.02 | $0.05 | — | $0.0275 | — | $0.0395 | 16,384 | `https://api.novita.ai/openai` · `meta-llama/llama-3.1-8b-instruct` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Groq | $0.05 | $0.08 | — | $0.0575 | — | $0.0695 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |
| 5 | OpenRouter | $0.05 | $0.08 | $0.025 | $0.0575 | $0.0355 | $0.0695 | 131,072 | `https://openrouter.ai/api/v1` · `meta-llama/llama-3.1-8b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 7 | Amazon Bedrock | $0.22 | $0.22 | — | $0.22 | — | $0.22 | 128,000 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.22 | $0.22 | — | $0.22 | — | $0.22 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, Novita AI, Groq, Amazon Bedrock, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for Llama-3.1-8B-Instruct?**

As of 2026-12-08, DeepInfra, Hugging Face and NanoGPT: $0.02 input, $0.04 output per 1M tokens, a blended $0.025 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Llama-3.1-8B-Instruct on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id meta-llama/Llama-3.1-8B-Instruct, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Llama-3.1-8B-Instruct in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.02 input, $0.04 output, $0.01 cache read per 1M tokens, a blended $0.015 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Llama-3.1-8B-Instruct when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face and NanoGPT: $0.02 input, $0.04 output per 1M tokens, a blended $0.033 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Llama-3.1-8B-Instruct have?**

Listed context windows range from 16,384 to 131,072 tokens across the 8 providers; check the table for each provider.

**How often are Llama-3.1-8B-Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=llama-3.1-8b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/llama-3.1-8b-instruct/ · This page as JSON: https://savingrabbit.com/prices/llama-3.1-8b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
