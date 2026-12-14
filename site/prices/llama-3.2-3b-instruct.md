# Llama 3.2 3B Instruct API price: 3 providers compared

As of 2026-12-08, the cheapest listed price for Llama 3.2 3B Instruct is $0.05/$0.33 per million input/output tokens on Hugging Face, NanoGPT and OpenRouter; 3 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `meta/llama-3.2-3b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.05 | $0.33 | — | $0.12 | — | $0.232 | 131,072 | `https://router.huggingface.co/v1` · `meta-llama/Llama-3.2-3B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.05 | $0.33 | $0.025 | $0.12 | $0.0605 | $0.232 | 131,072 | `https://nano-gpt.com/api/v1` · `meta-llama/llama-3.2-3b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.05 | $0.33 | — | $0.12 | — | $0.232 | 131,072 | `https://openrouter.ai/api/v1` · `meta-llama/llama-3.2-3b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Hugging Face, OpenRouter.

## FAQ

**Which provider is cheapest for Llama 3.2 3B Instruct?**

As of 2026-12-08, Hugging Face, NanoGPT and OpenRouter: $0.05 input, $0.33 output per 1M tokens, a blended $0.12 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 3 providers.

**How do I call Llama 3.2 3B Instruct on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id meta-llama/Llama-3.2-3B-Instruct, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Llama 3.2 3B Instruct in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.05 input, $0.33 output, $0.025 cache read per 1M tokens, a blended $0.0605 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 3 providers.

**Which provider is cheapest for Llama 3.2 3B Instruct when outputs are long?**

As of 2026-12-08, Hugging Face, NanoGPT and OpenRouter: $0.05 input, $0.33 output per 1M tokens, a blended $0.232 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 3 providers.

**What context window does Llama 3.2 3B Instruct have?**

All 3 providers list 131,072 tokens.

**How often are Llama 3.2 3B Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=llama-3.2-3b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/llama-3.2-3b-instruct/ · This page as JSON: https://savingrabbit.com/prices/llama-3.2-3b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
