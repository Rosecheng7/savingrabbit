# Nemotron 3 Super 120B A12B API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Nemotron 3 Super 120B A12B is $0.05/$0.25 per million input/output tokens on NanoGPT; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `nvidia/nemotron-3-super-120b-a12b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (cheapest) | $0.05 | $0.25 | $0.025 | $0.1 | $0.0525 | $0.18 | 262,144 | `https://nano-gpt.com/api/v1` · `nvidia/nemotron-3-super-120b-a12b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | DeepInfra | $0.075 | $0.4 | — | $0.1563 | — | $0.2863 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.075 | $0.4 | — | $0.1563 | — | $0.2863 | 262,144 | `https://router.huggingface.co/v1` · `nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-FP8` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.075 | $0.4 | — | $0.1563 | — | $0.2863 | 262,144 | `https://openrouter.ai/api/v1` · `nvidia/nemotron-3-super-120b-a12b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Requesty | $0.1 | $0.5 | — | $0.2 | — | $0.36 | 262,144 | `https://router.requesty.ai/v1` · `nvidia-nemotron-3-super-120b-a12b` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.15 | $0.65 | — | $0.275 | — | $0.475 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.15 | $0.65 | — | $0.275 | — | $0.475 | 256,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | Nebius | $0.3 | $0.9 | $0.06 | $0.45 | $0.192 | $0.69 | 262,144 | `https://api.tokenfactory.nebius.com/v1` · `nvidia/nemotron-3-super-120b-a12b` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, OpenRouter, Requesty, Amazon Bedrock, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for Nemotron 3 Super 120B A12B?**

As of 2026-12-08, NanoGPT: $0.05 input, $0.25 output, $0.025 cache read per 1M tokens, a blended $0.1 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Nemotron 3 Super 120B A12B on the cheapest provider?**

NanoGPT takes OpenAI-compatible requests: base URL https://nano-gpt.com/api/v1, model id nvidia/nemotron-3-super-120b-a12b, API key in NANO_GPT_API_KEY (source: https://docs.nano-gpt.com).

**Which provider is cheapest for Nemotron 3 Super 120B A12B in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.05 input, $0.25 output, $0.025 cache read per 1M tokens, a blended $0.0525 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Nemotron 3 Super 120B A12B when outputs are long?**

As of 2026-12-08, NanoGPT: $0.05 input, $0.25 output, $0.025 cache read per 1M tokens, a blended $0.18 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Nemotron 3 Super 120B A12B have?**

Listed context windows range from 256,000 to 262,144 tokens across the 8 providers; check the table for each provider.

**How often are Nemotron 3 Super 120B A12B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=nemotron-3-super-120b-a12b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/nemotron-3-super-120b-a12b/ · This page as JSON: https://savingrabbit.com/prices/nemotron-3-super-120b-a12b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
