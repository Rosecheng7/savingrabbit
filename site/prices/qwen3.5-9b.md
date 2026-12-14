# Qwen3.5 9B API price: 7 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3.5 9B is $0.083/$0.122 per million input/output tokens on OpenRouter; 7 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3.5-9b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenRouter (cheapest) | $0.083 | $0.122 | $0.075 | $0.0928 | $0.0813 | $0.1084 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.5-9b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Hugging Face | $0.085 | $0.125 | $0.0765 | $0.095 | $0.0831 | $0.111 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.5-9B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | DeepInfra | $0.1 | $0.15 | — | $0.1125 | — | $0.1325 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | NanoGPT | $0.1 | $0.15 | $0.05 | $0.1125 | $0.07 | $0.1325 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen3.5-9b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | SiliconFlow | $0.1 | $0.15 | — | $0.1125 | — | $0.1325 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.5-9B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | Together AI | $0.17 | $0.25 | — | $0.19 | — | $0.222 | 262,144 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 7 | SiliconFlow (China) (China region) | $0.07472374 | $0.59778991 | — | $0.2055 | — | $0.4147 | 262,144 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3.5-9B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, SiliconFlow, Together AI, SiliconFlow (China).

## FAQ

**Which provider is cheapest for Qwen3.5 9B?**

As of 2026-12-08, OpenRouter: $0.083 input, $0.122 output, $0.075 cache read per 1M tokens, a blended $0.0928 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 7 providers.

**How do I call Qwen3.5 9B on the cheapest provider?**

OpenRouter takes OpenAI-compatible requests: base URL https://openrouter.ai/api/v1, model id qwen/qwen3.5-9b, API key in OPENROUTER_API_KEY (source: https://openrouter.ai/docs/quickstart#using-the-openai-sdk).

**Which provider is cheapest for Qwen3.5 9B in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.1 input, $0.15 output, $0.05 cache read per 1M tokens, a blended $0.07 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 7 providers.

**Which provider is cheapest for Qwen3.5 9B when outputs are long?**

As of 2026-12-08, OpenRouter: $0.083 input, $0.122 output, $0.075 cache read per 1M tokens, a blended $0.1084 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 7 providers.

**What context window does Qwen3.5 9B have?**

All 7 providers list 262,144 tokens.

**How often are Qwen3.5 9B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.5-9b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3.5-9b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.5-9b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
