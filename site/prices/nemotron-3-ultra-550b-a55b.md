# Nemotron 3 Ultra 550B A55B API price: 10 providers compared

As of 2026-12-08, the cheapest listed price for Nemotron 3 Ultra 550B A55B is $0.25/$2 per million input/output tokens on OpenRouter; 10 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `nvidia/nemotron-3-ultra-550b-a55b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenRouter (cheapest) | $0.25 | $2 | $0.1 | $0.6875 | $0.32 | $1.3875 | 262,144 | `https://openrouter.ai/api/v1` · `nvidia/nemotron-3-ultra-550b-a55b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | DeepInfra | $0.5 | $2.2 | $0.1 | $0.925 | $0.39 | $1.605 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.5 | $2.2 | $0.1 | $0.925 | $0.39 | $1.605 | 262,144 | `https://router.huggingface.co/v1` · `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 4 | NanoGPT | $0.5 | $2.5 | $0.15 | $1 | $0.455 | $1.8 | 512,288 | `https://nano-gpt.com/api/v1` · `nvidia/nemotron-3-ultra-550b-a55b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Requesty | $0.5 | $2.5 | — | $1 | — | $1.8 | 262,144 | `https://router.requesty.ai/v1` · `nvidia-nemotron-3-ultra` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Baseten | $0.6 | $2.4 | $0.12 | $1.05 | $0.444 | $1.77 | 202,800 | `https://inference.baseten.co/v1` · `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 6 | Fireworks AI | $0.6 | $2.4 | $0.12 | $1.05 | $0.444 | $1.77 | 262,144 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/nemotron-3-ultra-nvfp4` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.6 | $2.4 | $0.12 | $1.05 | $0.444 | $1.77 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 9 | Azure | $0.66 | $2.64 | $0.13 | $1.155 | $0.487 | $1.947 | 262,144 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 10 | Nebius | $1 | $3 | $0.12 | $1.5 | $0.584 | $2.3 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `nvidia/Nemotron-3-Ultra-550b-a55b` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Requesty.

Rows marked free are $0 listings (free tiers). They are true listings but are not ranked against paid rows. All free tiers: free open-model APIs.

- **BlockRun** (free) · `nvidia/nemotron-3-ultra-550b` · Context 1,000,000 · No key, no wallet. Capacity is shared: when the model is busy, another free model answers and the response's model field names it. · `https://blockrun.ai/api/v1` · `nvidia/nemotron-3-ultra-550b` · no key · https://api.blockrun.ai/v1/models · curl: `curl https://blockrun.ai/api/v1/chat/completions -H "Content-Type: application/json" -d '{"model": "nvidia/nemotron-3-ultra-550b", "messages": [{"role": "user", "content": "Hello"}]}'`
- **NVIDIA** (free) · `nvidia/nemotron-3-ultra-550b-a55b` · Context 1,000,000 · `https://integrate.api.nvidia.com/v1` · `nvidia/nemotron-3-ultra-550b-a55b` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/
- **OpenRouter** (free) · `nvidia/nemotron-3-ultra-550b-a55b:free` · Context 1,000,000 · `https://openrouter.ai/api/v1` · `nvidia/nemotron-3-ultra-550b-a55b:free` · `OPENROUTER_API_KEY` · https://openrouter.ai/models
- **Requesty** (free) · `nemotron-3-ultra-550b-a55b` · Context 1,048,576 · `https://router.requesty.ai/v1` · `nemotron-3-ultra-550b-a55b` · `REQUESTY_API_KEY` · https://requesty.ai/solution/llm-routing/models

https://savingrabbit.com/prices/free/

## FAQ

**Which provider is cheapest for Nemotron 3 Ultra 550B A55B?**

As of 2026-12-08, OpenRouter: $0.25 input, $2 output, $0.1 cache read per 1M tokens, a blended $0.6875 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 10 providers.

**How do I call Nemotron 3 Ultra 550B A55B on the cheapest provider?**

OpenRouter takes OpenAI-compatible requests: base URL https://openrouter.ai/api/v1, model id nvidia/nemotron-3-ultra-550b-a55b, API key in OPENROUTER_API_KEY (source: https://openrouter.ai/docs/quickstart#using-the-openai-sdk).

**Which provider is cheapest for Nemotron 3 Ultra 550B A55B in coding agents with prompt caching?**

As of 2026-12-08, OpenRouter: $0.25 input, $2 output, $0.1 cache read per 1M tokens, a blended $0.32 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 10 providers.

**Which provider is cheapest for Nemotron 3 Ultra 550B A55B when outputs are long?**

As of 2026-12-08, OpenRouter: $0.25 input, $2 output, $0.1 cache read per 1M tokens, a blended $1.3875 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 10 providers.

**What context window does Nemotron 3 Ultra 550B A55B have?**

Listed context windows range from 202,800 to 1,048,576 tokens across the 10 providers; check the table for each provider.

**How often are Nemotron 3 Ultra 550B A55B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=nemotron-3-ultra-550b-a55b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/nemotron-3-ultra-550b-a55b/ · This page as JSON: https://savingrabbit.com/prices/nemotron-3-ultra-550b-a55b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
