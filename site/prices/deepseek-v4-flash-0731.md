# DeepSeek V4 Flash 0731 API price: 11 providers compared

As of 2026-12-08, the cheapest listed price for DeepSeek V4 Flash 0731 is $0.06/$0.18 per million input/output tokens on DeepInfra, Hugging Face, NanoGPT and OpenRouter; 11 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `deepseek/deepseek-v4-flash-0731`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.06 | $0.18 | $0.015 | $0.09 | $0.0405 | $0.138 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.06 | $0.18 | $0.015 | $0.09 | $0.0405 | $0.138 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4-Flash-0731` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.06 | $0.18 | $0.015 | $0.09 | $0.0405 | $0.138 | 1,048,576 | `https://nano-gpt.com/api/v1` · `deepseek/deepseek-v4-flash-0731` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.06 | $0.18 | $0.015 | $0.09 | $0.0405 | $0.138 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4-flash-0731` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Baseten | $0.13 | $0.26 | $0.028 | $0.1625 | $0.0716 | $0.2145 | 1,048,576 | `https://inference.baseten.co/v1` · `deepseek-ai/DeepSeek-V4-Flash-0731` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.13 | $0.26 | $0.028 | $0.1625 | $0.0716 | $0.2145 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 7 | SiliconFlow | $0.22 | $0.66 | $0.014 | $0.33 | $0.1198 | $0.506 | 1,000,000 | `https://api.siliconflow.com/v1` · `deepseek-ai/DeepSeek-V4-Flash-0731` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 8 | Requesty | $0.28 | $0.56 | $0.07 | $0.35 | $0.161 | $0.462 | 1,048,576 | `https://router.requesty.ai/v1` · `deepseek-v4-flash-0731` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 9 | Alibaba Cloud | $0.44 | $1.32 | $0.044 | $0.66 | $0.2508 | $1.012 | 1,000,000 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `deepseek-v4-flash-0731` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 9 | Novita AI | $0.44 | $1.32 | $0.028 | $0.66 | $0.2396 | $1.012 | 1,048,576 | `https://api.novita.ai/openai` · `deepseek/deepseek-v4-flash-0731` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 11 | Alibaba Cloud (China) (China region) | $0.449149 | $1.347447 | — | $0.6737 | — | $1.033 | 1,000,000 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `deepseek-v4-flash-0731` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Alibaba Cloud (China).

## FAQ

**Which provider is cheapest for DeepSeek V4 Flash 0731?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT and OpenRouter: $0.06 input, $0.18 output, $0.015 cache read per 1M tokens, a blended $0.09 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 11 providers.

**How do I call DeepSeek V4 Flash 0731 on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id deepseek-ai/DeepSeek-V4-Flash-0731, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for DeepSeek V4 Flash 0731 in coding agents with prompt caching?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT and OpenRouter: $0.06 input, $0.18 output, $0.015 cache read per 1M tokens, a blended $0.0405 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 11 providers.

**Which provider is cheapest for DeepSeek V4 Flash 0731 when outputs are long?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT and OpenRouter: $0.06 input, $0.18 output, $0.015 cache read per 1M tokens, a blended $0.138 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 11 providers.

**What context window does DeepSeek V4 Flash 0731 have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 11 providers; check the table for each provider.

**How often are DeepSeek V4 Flash 0731 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4-flash-0731&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/deepseek-v4-flash-0731/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4-flash-0731.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
