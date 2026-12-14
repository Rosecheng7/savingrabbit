# Qwen3 32B API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3 32B is $0.08/$0.28 per million input/output tokens on DeepInfra, Hugging Face, NanoGPT and OpenRouter; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3-32b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.08 | $0.28 | — | $0.13 | — | $0.21 | 40,960 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.08 | $0.28 | — | $0.13 | — | $0.21 | 40,960 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-32B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.08 | $0.28 | $0.08 | $0.13 | $0.1 | $0.21 | 41,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-32b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.08 | $0.28 | — | $0.13 | — | $0.21 | 131,072 | `https://openrouter.ai/api/v1` · `qwen/qwen3-32b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | SiliconFlow | $0.14 | $0.57 | — | $0.2475 | — | $0.4195 | 131,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-32B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | SiliconFlow (China) (China region) | $0.14944748 | $0.59778991 | — | $0.2615 | — | $0.4409 | 131,000 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3-32B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 7 | Amazon Bedrock | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 32,768 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, OpenRouter, SiliconFlow, SiliconFlow (China), Amazon Bedrock, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for Qwen3 32B?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT and OpenRouter: $0.08 input, $0.28 output per 1M tokens, a blended $0.13 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call Qwen3 32B on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id Qwen/Qwen3-32B, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Qwen3 32B in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.08 input, $0.28 output, $0.08 cache read per 1M tokens, a blended $0.1 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for Qwen3 32B when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT and OpenRouter: $0.08 input, $0.28 output per 1M tokens, a blended $0.21 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does Qwen3 32B have?**

Listed context windows range from 32,768 to 131,072 tokens across the 8 providers; check the table for each provider.

**How often are Qwen3 32B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-32b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3-32b/ · This page as JSON: https://savingrabbit.com/prices/qwen3-32b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
