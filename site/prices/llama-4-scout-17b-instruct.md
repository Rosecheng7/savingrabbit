# Llama 4 Scout 17B Instruct API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Llama 4 Scout 17B Instruct is $0.1/$0.3 per million input/output tokens on DeepInfra, Hugging Face and OpenRouter; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `meta/llama-4-scout-17b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.1 | $0.3 | — | $0.15 | — | $0.23 | 327,680 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.1 | $0.3 | — | $0.15 | — | $0.23 | 327,680 | `https://router.huggingface.co/v1` · `meta-llama/Llama-4-Scout-17B-16E-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.1 | $0.3 | — | $0.15 | — | $0.23 | 327,680 | `https://openrouter.ai/api/v1` · `meta-llama/llama-4-scout` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | NanoGPT | $0.085 | $0.46 | $0.0425 | $0.1788 | $0.0928 | $0.3288 | 328,000 | `https://nano-gpt.com/api/v1` · `meta-llama/llama-4-scout` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 5 | Novita AI | $0.18 | $0.59 | — | $0.2825 | — | $0.4465 | 131,072 | `https://api.novita.ai/openai` · `meta-llama/llama-4-scout-17b-16e-instruct` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.17 | $0.66 | — | $0.2925 | — | $0.4885 | 10,000,000 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.17 | $0.66 | — | $0.2925 | — | $0.4885 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | Google Vertex AI | $0.25 | $0.7 | — | $0.3625 | — | $0.5425 | 1,310,720 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, OpenRouter, Novita AI, Amazon Bedrock, Vercel AI Gateway, Google Vertex AI.

## FAQ

**Which provider is cheapest for Llama 4 Scout 17B Instruct?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.1 input, $0.3 output per 1M tokens, a blended $0.15 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Llama 4 Scout 17B Instruct on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id meta-llama/Llama-4-Scout-17B-16E-Instruct, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Llama 4 Scout 17B Instruct in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.085 input, $0.46 output, $0.0425 cache read per 1M tokens, a blended $0.0928 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Llama 4 Scout 17B Instruct when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.1 input, $0.3 output per 1M tokens, a blended $0.23 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Llama 4 Scout 17B Instruct have?**

Listed context windows range from 128,000 to 10,000,000 tokens across the 8 providers; check the table for each provider.

**How often are Llama 4 Scout 17B Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=llama-4-scout-17b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/llama-4-scout-17b-instruct/ · This page as JSON: https://savingrabbit.com/prices/llama-4-scout-17b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
