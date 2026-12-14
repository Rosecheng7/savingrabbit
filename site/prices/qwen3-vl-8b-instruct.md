# Qwen3 VL 8B Instruct API price: 4 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3 VL 8B Instruct is $0.07472374/$0.29889496 per million input/output tokens on SiliconFlow (China); 4 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3-vl-8b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (China) (China region) (cheapest) | $0.07472374 | $0.29889496 | — | $0.1308 | — | $0.2204 | 262,000 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3-VL-8B-Instruct` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | SiliconFlow | $0.18 | $0.68 | — | $0.305 | — | $0.505 | 262,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-VL-8B-Instruct` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 3 | Hugging Face | $0.25 | $0.75 | $0.12 | $0.375 | $0.209 | $0.575 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-VL-8B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | OpenRouter | $0.25 | $0.75 | $0.12 | $0.375 | $0.209 | $0.575 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-vl-8b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: SiliconFlow (China), SiliconFlow.

## FAQ

**Which provider is cheapest for Qwen3 VL 8B Instruct?**

As of 2026-12-08, SiliconFlow (China): $0.07472374 input, $0.29889496 output per 1M tokens, a blended $0.1308 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 4 providers.

**How do I call Qwen3 VL 8B Instruct on the cheapest provider?**

SiliconFlow (China) takes OpenAI-compatible requests: base URL https://api.siliconflow.cn/v1, model id Qwen/Qwen3-VL-8B-Instruct, API key in SILICONFLOW_CN_API_KEY (source: https://cloud.siliconflow.com/models).

**Which provider is cheapest for Qwen3 VL 8B Instruct in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.25 input, $0.75 output, $0.12 cache read per 1M tokens, a blended $0.209 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 4 providers.

**Which provider is cheapest for Qwen3 VL 8B Instruct when outputs are long?**

As of 2026-12-08, SiliconFlow (China): $0.07472374 input, $0.29889496 output per 1M tokens, a blended $0.2204 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 4 providers.

**What context window does Qwen3 VL 8B Instruct have?**

Listed context windows range from 262,000 to 262,144 tokens across the 4 providers; check the table for each provider.

**How often are Qwen3 VL 8B Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-vl-8b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3-vl-8b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-vl-8b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
