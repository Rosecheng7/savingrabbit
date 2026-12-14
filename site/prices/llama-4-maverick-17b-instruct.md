# Llama 4 Maverick API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for Llama 4 Maverick is $0.24/$0.97 per million input/output tokens on Amazon Bedrock and Vercel AI Gateway; 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `meta/llama-4-maverick-17b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Amazon Bedrock (cheapest) | $0.24 | $0.97 | — | $0.4225 | — | $0.7145 | 1,000,000 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 1 | Vercel AI Gateway (cheapest) | $0.24 | $0.97 | — | $0.4225 | — | $0.7145 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 3 | Hugging Face | $0.35 | $1 | $0.17 | $0.5125 | $0.289 | $0.7725 | 524,288 | `https://router.huggingface.co/v1` · `meta-llama/Llama-4-Maverick-17B-128E-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | NanoGPT | $0.35 | $1 | $0.17 | $0.5125 | $0.289 | $0.7725 | 1,048,576 | `https://nano-gpt.com/api/v1` · `meta-llama/llama-4-maverick` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | OpenRouter | $0.35 | $1 | $0.17 | $0.5125 | $0.289 | $0.7725 | 524,288 | `https://openrouter.ai/api/v1` · `meta-llama/llama-4-maverick` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Google Vertex AI | $0.35 | $1.15 | — | $0.55 | — | $0.87 | 524,288 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Amazon Bedrock, Vercel AI Gateway, Google Vertex AI.

## FAQ

**Which provider is cheapest for Llama 4 Maverick?**

As of 2026-12-08, Amazon Bedrock and Vercel AI Gateway: $0.24 input, $0.97 output per 1M tokens, a blended $0.4225 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**Which provider is cheapest for Llama 4 Maverick in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face, NanoGPT and OpenRouter: $0.35 input, $1 output, $0.17 cache read per 1M tokens, a blended $0.289 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for Llama 4 Maverick when outputs are long?**

As of 2026-12-08, Amazon Bedrock and Vercel AI Gateway: $0.24 input, $0.97 output per 1M tokens, a blended $0.7145 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does Llama 4 Maverick have?**

Listed context windows range from 128,000 to 1,048,576 tokens across the 6 providers; check the table for each provider.

**How often are Llama 4 Maverick prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=llama-4-maverick-17b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/llama-4-maverick-17b-instruct/ · This page as JSON: https://savingrabbit.com/prices/llama-4-maverick-17b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
