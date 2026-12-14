# Qwen3-Next 80B-A3B Instruct API price: 7 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3-Next 80B-A3B Instruct is $0.09/$1.1 per million input/output tokens on DeepInfra, Hugging Face, NanoGPT and Vercel AI Gateway; 7 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3-next-80b-a3b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.09 | $1.1 | — | $0.3425 | — | $0.7465 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.09 | $1.1 | — | $0.3425 | — | $0.7465 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-Next-80B-A3B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.09 | $1.1 | $0.09 | $0.3425 | $0.191 | $0.7465 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-next-80b-a3b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | Vercel AI Gateway (cheapest) | $0.09 | $1.1 | — | $0.3425 | — | $0.7465 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | OpenRouter | $0.1 | $1.1 | $0.07 | $0.35 | $0.179 | $0.75 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-next-80b-a3b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.15 | $1.2 | — | $0.4125 | — | $0.8325 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | AI/ML API | $0.1587 | $1.2696 | — | $0.4364 | — | $0.8808 | 129,024 | `https://api.aimlapi.com/v1` · `alibaba/qwen3-next-80b-a3b-instruct` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, Vercel AI Gateway, Amazon Bedrock, AI/ML API.

## FAQ

**Which provider is cheapest for Qwen3-Next 80B-A3B Instruct?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT and Vercel AI Gateway: $0.09 input, $1.1 output per 1M tokens, a blended $0.3425 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 7 providers.

**How do I call Qwen3-Next 80B-A3B Instruct on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id Qwen/Qwen3-Next-80B-A3B-Instruct, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Qwen3-Next 80B-A3B Instruct in coding agents with prompt caching?**

As of 2026-12-08, OpenRouter: $0.1 input, $1.1 output, $0.07 cache read per 1M tokens, a blended $0.179 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 7 providers.

**Which provider is cheapest for Qwen3-Next 80B-A3B Instruct when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT and Vercel AI Gateway: $0.09 input, $1.1 output per 1M tokens, a blended $0.7465 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 7 providers.

**What context window does Qwen3-Next 80B-A3B Instruct have?**

Listed context windows range from 129,024 to 262,144 tokens across the 7 providers; check the table for each provider.

**How often are Qwen3-Next 80B-A3B Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-next-80b-a3b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3-next-80b-a3b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-next-80b-a3b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
