# DeepSeek V4 Flash Vision Exp API price: 8 providers compared

As of 2026-12-08, the cheapest listed price for DeepSeek V4 Flash Vision Exp is $0.15/$0.6 per million input/output tokens on AI/ML API; 8 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `deepseek/deepseek-v4-flash-vision-exp`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | AI/ML API (cheapest) | $0.15 | $0.6 | $0.003 | $0.2625 | $0.0921 | $0.4425 | 1,048,576 | `https://api.aimlapi.com/v1` · `deepseek/deepseek-v4-flash-vision-exp` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 2 | DeepInfra | $0.2156 | $0.6468 | $0.00686 | $0.3234 | $0.1126 | $0.4959 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.2156 | $0.6468 | $0.00686 | $0.3234 | $0.1126 | $0.4959 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.2156 | $0.6468 | $0.00686 | $0.3234 | $0.1126 | $0.4959 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4-flash-vision-exp` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Vercel AI Gateway | $0.2156 | $0.6468 | $0.0068 | $0.3234 | $0.1126 | $0.4959 | 1,048,576 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | NanoGPT | $0.238238 | $0.714714 | $0.00686 | $0.3574 | $0.1239 | $0.5479 | 1,048,576 | `https://nano-gpt.com/api/v1` · `deepseek/deepseek-v4-flash-vision-exp` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 7 | BlockRun · [Call via BlockRun](https://blockrun.ai/models/deepseek-deepseek-v4-flash-vision-exp) | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | `https://api.blockrun.ai/v1` · `deepseek/deepseek-v4-flash-vision-exp` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 8 | SiliconFlow | $0.44 | $1.32 | $0.028 | $0.66 | $0.2396 | $1.012 | 1,000,000 | `https://api.siliconflow.com/v1` · `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**Which provider is cheapest for DeepSeek V4 Flash Vision Exp?**

As of 2026-12-08, AI/ML API: $0.15 input, $0.6 output, $0.003 cache read per 1M tokens, a blended $0.2625 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 8 providers.

**How do I call DeepSeek V4 Flash Vision Exp on the cheapest provider?**

AI/ML API takes OpenAI-compatible requests: base URL https://api.aimlapi.com/v1, model id deepseek/deepseek-v4-flash-vision-exp, API key in AIMLAPI_API_KEY (source: https://docs.aimlapi.com).

**Which provider is cheapest for DeepSeek V4 Flash Vision Exp in coding agents with prompt caching?**

As of 2026-12-08, AI/ML API: $0.15 input, $0.6 output, $0.003 cache read per 1M tokens, a blended $0.0921 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 8 providers.

**Which provider is cheapest for DeepSeek V4 Flash Vision Exp when outputs are long?**

As of 2026-12-08, AI/ML API: $0.15 input, $0.6 output, $0.003 cache read per 1M tokens, a blended $0.4425 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 8 providers.

**What context window does DeepSeek V4 Flash Vision Exp have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 8 providers; check the table for each provider.

**How often are DeepSeek V4 Flash Vision Exp prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4-flash-vision-exp&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/deepseek-v4-flash-vision-exp/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4-flash-vision-exp.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
