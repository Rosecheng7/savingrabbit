# Nemotron 3.5 Super VL 120B A12B API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Nemotron 3.5 Super VL 120B A12B is $0.1/$0.4 per million input/output tokens on Hugging Face; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `nvidia/nemotron-3.5-super-vl-120b-a12b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.1 | $0.4 | $0.08 | $0.175 | $0.116 | $0.295 | 1,048,576 | `https://router.huggingface.co/v1` · `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.15 | $0.47 | $0.02 | $0.23 | $0.091 | $0.358 | 1,048,576 | `https://openrouter.ai/api/v1` · `nvidia/nemotron-3.5-super-vl` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.15 | $0.5 | $0.02 | $0.2375 | $0.094 | $0.3775 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | NanoGPT | $0.15 | $0.5 | $0.02 | $0.2375 | $0.094 | $0.3775 | 262,144 | `https://nano-gpt.com/api/v1` · `nvidia/nemotron-3.5-super-vl` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | Together AI | $0.15 | $0.5 | $0.02 | $0.2375 | $0.094 | $0.3775 | 262,144 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 6 | Baseten | $0.2 | $0.5 | $0.04 | $0.275 | $0.118 | $0.395 | 1,048,576 | `https://inference.baseten.co/v1` · `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.2 | $0.5 | $0.04 | $0.275 | $0.118 | $0.395 | 1,048,576 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | Nebius | $0.3 | $0.9 | $0.06 | $0.45 | $0.192 | $0.69 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `nvidia/Nemotron-3.5-Super-VL` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |

Rows marked free are $0 listings (free tiers). They are true listings but are not ranked against paid rows. All free tiers: free open-model APIs.

- **NVIDIA** (free) · `nvidia/nemotron-3.5-super-vl-120b-a12b` · Context 1,048,576 · `https://integrate.api.nvidia.com/v1` · `nvidia/nemotron-3.5-super-vl-120b-a12b` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/
- **OpenRouter** (free) · `nvidia/nemotron-3.5-super-vl:free` · Context 1,000,000 · `https://openrouter.ai/api/v1` · `nvidia/nemotron-3.5-super-vl:free` · `OPENROUTER_API_KEY` · https://openrouter.ai/models

https://savingrabbit.com/prices/free/

## FAQ

**Which provider is cheapest for Nemotron 3.5 Super VL 120B A12B?**

As of 2026-12-08, Hugging Face: $0.1 input, $0.4 output, $0.08 cache read per 1M tokens, a blended $0.175 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Nemotron 3.5 Super VL 120B A12B on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Nemotron 3.5 Super VL 120B A12B in coding agents with prompt caching?**

As of 2026-12-08, OpenRouter: $0.15 input, $0.47 output, $0.02 cache read per 1M tokens, a blended $0.091 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Nemotron 3.5 Super VL 120B A12B when outputs are long?**

As of 2026-12-08, Hugging Face: $0.1 input, $0.4 output, $0.08 cache read per 1M tokens, a blended $0.295 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Nemotron 3.5 Super VL 120B A12B have?**

Listed context windows range from 262,144 to 1,048,576 tokens across the 8 providers; check the table for each provider.

**How often are Nemotron 3.5 Super VL 120B A12B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=nemotron-3.5-super-vl-120b-a12b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/nemotron-3.5-super-vl-120b-a12b/ · This page as JSON: https://savingrabbit.com/prices/nemotron-3.5-super-vl-120b-a12b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
