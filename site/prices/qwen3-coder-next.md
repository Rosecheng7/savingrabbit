# Qwen3 Coder Next API price: 5 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3 Coder Next is $0.12/$0.8 per million input/output tokens on Hugging Face, NanoGPT and OpenRouter; 5 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3-coder-next`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.12 | $0.8 | $0.07 | $0.29 | $0.153 | $0.562 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-Coder-Next` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.12 | $0.8 | $0.07 | $0.29 | $0.153 | $0.562 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-coder-next` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.12 | $0.8 | $0.07 | $0.29 | $0.153 | $0.562 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-coder-next` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Amazon Bedrock | $0.5 | $1.2 | — | $0.675 | — | $0.955 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 4 | Vercel AI Gateway | $0.5 | $1.2 | — | $0.675 | — | $0.955 | 256,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Amazon Bedrock, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for Qwen3 Coder Next?**

As of 2026-12-08, Hugging Face, NanoGPT and OpenRouter: $0.12 input, $0.8 output, $0.07 cache read per 1M tokens, a blended $0.29 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 5 providers.

**How do I call Qwen3 Coder Next on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id Qwen/Qwen3-Coder-Next, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Qwen3 Coder Next in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face, NanoGPT and OpenRouter: $0.12 input, $0.8 output, $0.07 cache read per 1M tokens, a blended $0.153 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 5 providers.

**Which provider is cheapest for Qwen3 Coder Next when outputs are long?**

As of 2026-12-08, Hugging Face, NanoGPT and OpenRouter: $0.12 input, $0.8 output, $0.07 cache read per 1M tokens, a blended $0.562 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 5 providers.

**What context window does Qwen3 Coder Next have?**

Listed context windows range from 256,000 to 262,144 tokens across the 5 providers; check the table for each provider.

**How often are Qwen3 Coder Next prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-coder-next&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3-coder-next/ · This page as JSON: https://savingrabbit.com/prices/qwen3-coder-next.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
