# Qwen2.5-Coder-32B-Instruct API price: 3 providers compared

As of 2026-12-08, the cheapest listed price for Qwen2.5-Coder-32B-Instruct is $0.2006/$0.2006 per million input/output tokens on NanoGPT; 3 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen2.5-coder-32b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (cheapest) | $0.2006 | $0.2006 | $0.1003 | $0.2006 | $0.1304 | $0.2006 | 32,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen2.5-coder-32b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | Hugging Face | $0.66 | $1 | — | $0.745 | — | $0.881 | 32,768 | `https://router.huggingface.co/v1` · `Qwen/Qwen2.5-Coder-32B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.66 | $1 | — | $0.745 | — | $0.881 | 32,768 | `https://openrouter.ai/api/v1` · `qwen/qwen-2.5-coder-32b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Hugging Face, OpenRouter.

## FAQ

**Which provider is cheapest for Qwen2.5-Coder-32B-Instruct?**

As of 2026-12-08, NanoGPT: $0.2006 input, $0.2006 output, $0.1003 cache read per 1M tokens, a blended $0.2006 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 3 providers.

**How do I call Qwen2.5-Coder-32B-Instruct on the cheapest provider?**

NanoGPT takes OpenAI-compatible requests: base URL https://nano-gpt.com/api/v1, model id qwen/qwen2.5-coder-32b-instruct, API key in NANO_GPT_API_KEY (source: https://docs.nano-gpt.com).

**Which provider is cheapest for Qwen2.5-Coder-32B-Instruct in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.2006 input, $0.2006 output, $0.1003 cache read per 1M tokens, a blended $0.1304 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 3 providers.

**Which provider is cheapest for Qwen2.5-Coder-32B-Instruct when outputs are long?**

As of 2026-12-08, NanoGPT: $0.2006 input, $0.2006 output, $0.1003 cache read per 1M tokens, a blended $0.2006 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 3 providers.

**What context window does Qwen2.5-Coder-32B-Instruct have?**

Listed context windows range from 32,000 to 32,768 tokens across the 3 providers; check the table for each provider.

**How often are Qwen2.5-Coder-32B-Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen2.5-coder-32b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen2.5-coder-32b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen2.5-coder-32b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
