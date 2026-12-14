# Qwen2.5 72B Instruct API price: 5 providers compared

As of 2026-12-08, the cheapest listed price for Qwen2.5 72B Instruct is $0.36/$0.4 per million input/output tokens on DeepInfra, Hugging Face and OpenRouter; 5 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen2.5-72b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.36 | $0.4 | — | $0.37 | — | $0.386 | 32,768 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.36 | $0.4 | — | $0.37 | — | $0.386 | 32,768 | `https://router.huggingface.co/v1` · `Qwen/Qwen2.5-72B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.36 | $0.4 | — | $0.37 | — | $0.386 | 32,768 | `https://openrouter.ai/api/v1` · `qwen/qwen-2.5-72b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | SiliconFlow | $0.59 | $0.59 | — | $0.59 | — | $0.59 | 33,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen2.5-72B-Instruct` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | SiliconFlow (China) (China region) | $0.61721808 | $0.61721808 | — | $0.6172 | — | $0.6172 | 33,000 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen2.5-72B-Instruct` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, OpenRouter, SiliconFlow, SiliconFlow (China).

## FAQ

**Which provider is cheapest for Qwen2.5 72B Instruct?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.36 input, $0.4 output per 1M tokens, a blended $0.37 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 5 providers.

**How do I call Qwen2.5 72B Instruct on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id Qwen/Qwen2.5-72B-Instruct, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Qwen2.5 72B Instruct in coding agents with prompt caching?**

As of 2026-12-08, no listed provider publishes a cache-read price for Qwen2.5 72B Instruct, so the coding preset cannot rank them.

**Which provider is cheapest for Qwen2.5 72B Instruct when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.36 input, $0.4 output per 1M tokens, a blended $0.386 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 5 providers.

**What context window does Qwen2.5 72B Instruct have?**

Listed context windows range from 32,768 to 33,000 tokens across the 5 providers; check the table for each provider.

**How often are Qwen2.5 72B Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen2.5-72b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen2.5-72b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen2.5-72b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
