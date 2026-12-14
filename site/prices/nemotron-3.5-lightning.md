# Nemotron 3.5 Lightning 30B A3B API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Nemotron 3.5 Lightning 30B A3B is $0.06/$0.16 per million input/output tokens on DeepInfra, Hugging Face, OpenRouter and Vercel AI Gateway; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `nvidia/nemotron-3.5-lightning`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.06 | $0.16 | $0.03 | $0.085 | $0.049 | $0.125 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.06 | $0.16 | $0.03 | $0.085 | $0.049 | $0.125 | 262,144 | `https://router.huggingface.co/v1` · `nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.06 | $0.16 | $0.03 | $0.085 | $0.049 | $0.125 | 262,144 | `https://openrouter.ai/api/v1` · `nvidia/nemotron-3.5-lightning` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 1 | Vercel AI Gateway (cheapest) | $0.06 | $0.16 | $0.03 | $0.085 | $0.049 | $0.125 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | Fireworks AI | $0.05 | $0.2 | $0.01 | $0.0875 | $0.037 | $0.1475 | 262,144 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 5 | NanoGPT | $0.05 | $0.2 | $0.01 | $0.0875 | $0.037 | $0.1475 | 262,144 | `https://nano-gpt.com/api/v1` · `nvidia/nemotron-3.5-lightning` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 7 | Azure | $0.06 | $0.22 | $0.01 | $0.1 | $0.041 | $0.164 | 262,144 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 8 | Nebius | $0.06 | $0.24 | $0.03 | $0.105 | $0.057 | $0.177 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `nvidia/Nemotron-3_5-Lightning` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |

Rows marked free are $0 listings (free tiers). They are true listings but are not ranked against paid rows. All free tiers: free open-model APIs.

- **BlockRun** (free) · `nvidia/nemotron-3.5-lightning` · Context 1,000,000 · No key, no wallet. Capacity is shared: when the model is busy, another free model answers and the response's model field names it. · `https://blockrun.ai/api/v1` · `nvidia/nemotron-3.5-lightning` · no key · https://api.blockrun.ai/v1/models · curl: `curl https://blockrun.ai/api/v1/chat/completions -H "Content-Type: application/json" -d '{"model": "nvidia/nemotron-3.5-lightning", "messages": [{"role": "user", "content": "Hello"}]}'`
- **NVIDIA** (free) · `nvidia/nemotron-3.5-lightning-30b-a3b` · Context 262,144 · `https://integrate.api.nvidia.com/v1` · `nvidia/nemotron-3.5-lightning-30b-a3b` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/
- **OpenRouter** (free) · `nvidia/nemotron-3.5-lightning:free` · Context 1,000,000 · `https://openrouter.ai/api/v1` · `nvidia/nemotron-3.5-lightning:free` · `OPENROUTER_API_KEY` · https://openrouter.ai/models
- **Requesty** (free) · `nemotron-3.5-lightning-30b-a3b` · Context 1,048,576 · `https://router.requesty.ai/v1` · `nemotron-3.5-lightning-30b-a3b` · `REQUESTY_API_KEY` · https://requesty.ai/solution/llm-routing/models
- **Vercel AI Gateway** (free) · `nvidia/nemotron-3.5-lightning-free` · Context 1,000,000 · — · https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway

https://savingrabbit.com/prices/free/

## FAQ

**Which provider is cheapest for Nemotron 3.5 Lightning 30B A3B?**

As of 2026-12-08, DeepInfra, Hugging Face, OpenRouter and Vercel AI Gateway: $0.06 input, $0.16 output, $0.03 cache read per 1M tokens, a blended $0.085 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Nemotron 3.5 Lightning 30B A3B on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Nemotron 3.5 Lightning 30B A3B in coding agents with prompt caching?**

As of 2026-12-08, Fireworks AI and NanoGPT: $0.05 input, $0.2 output, $0.01 cache read per 1M tokens, a blended $0.037 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Nemotron 3.5 Lightning 30B A3B when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face, OpenRouter and Vercel AI Gateway: $0.06 input, $0.16 output, $0.03 cache read per 1M tokens, a blended $0.125 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Nemotron 3.5 Lightning 30B A3B have?**

Listed context windows range from 262,144 to 1,048,576 tokens across the 8 providers; check the table for each provider.

**How often are Nemotron 3.5 Lightning 30B A3B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=nemotron-3.5-lightning&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/nemotron-3.5-lightning/ · This page as JSON: https://savingrabbit.com/prices/nemotron-3.5-lightning.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
