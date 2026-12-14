# DeepSeek V4 Flash API price: 10 providers compared

As of 2026-12-08, the cheapest listed price for DeepSeek V4 Flash is $0.09/$0.18 per million input/output tokens on DeepInfra, Hugging Face and OpenRouter; 10 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `deepseek/deepseek-v4-flash`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.09 | $0.18 | $0.018 | $0.1125 | $0.0486 | $0.1485 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.09 | $0.18 | $0.018 | $0.1125 | $0.0486 | $0.1485 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.09 | $0.18 | $0.018 | $0.1125 | $0.0486 | $0.1485 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Vercel AI Gateway | $0.13 | $0.26 | $0.028 | $0.1625 | $0.0716 | $0.2145 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | SiliconFlow | $0.13 | $0.28 | $0.028 | $0.1675 | $0.0736 | $0.2275 | 1,000,000 | `https://api.siliconflow.com/v1` · `deepseek-ai/DeepSeek-V4-Flash` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | NanoGPT | $0.14 | $0.28 | $0.028 | $0.175 | $0.0756 | $0.231 | 1,048,576 | `https://nano-gpt.com/api/v1` · `deepseek/deepseek-v4-flash` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 7 | AI/ML API | $0.15 | $0.6 | $0.003 | $0.2625 | $0.0921 | $0.4425 | 1,000,000 | `https://api.aimlapi.com/v1` · `deepseek/deepseek-v4-flash` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 8 | Azure | $0.19 | $0.51 | $0.028 | $0.27 | $0.1086 | $0.398 | 1,000,000 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 9 | Requesty | $0.28 | $0.56 | $0.07 | $0.35 | $0.161 | $0.462 | 1,048,576 | `https://router.requesty.ai/v1` · `deepseek-v4-flash` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 10 | SiliconFlow (China) (China region) | $0.44834243 | $1.3450273 | $0.04483424 | $0.6725 | $0.2556 | $1.0312 | 1,000,000 | `https://api.siliconflow.cn/v1` · `deepseek-ai/DeepSeek-V4-Flash` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**Which provider is cheapest for DeepSeek V4 Flash?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.09 input, $0.18 output, $0.018 cache read per 1M tokens, a blended $0.1125 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 10 providers.

**How do I call DeepSeek V4 Flash on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id deepseek-ai/DeepSeek-V4-Flash, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for DeepSeek V4 Flash in coding agents with prompt caching?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.09 input, $0.18 output, $0.018 cache read per 1M tokens, a blended $0.0486 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 10 providers.

**Which provider is cheapest for DeepSeek V4 Flash when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face and OpenRouter: $0.09 input, $0.18 output, $0.018 cache read per 1M tokens, a blended $0.1485 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 10 providers.

**What context window does DeepSeek V4 Flash have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 10 providers; check the table for each provider.

**How often are DeepSeek V4 Flash prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/deepseek-v4-flash/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
