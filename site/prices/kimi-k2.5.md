# Kimi K2.5 API price: 9 providers compared

As of 2026-12-08, the cheapest listed price for Kimi K2.5 is $0.45/$2.25 per million input/output tokens on SiliconFlow; 9 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `moonshotai/kimi-k2.5`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (cheapest) | $0.45 | $2.25 | $0.07 | $0.9 | $0.364 | $1.62 | 262,000 | `https://api.siliconflow.com/v1` · `moonshotai/Kimi-K2.5` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | OpenRouter | $0.5 | $2.5 | $0.15 | $1 | $0.455 | $1.8 | 262,144 | `https://openrouter.ai/api/v1` · `moonshotai/kimi-k2.5` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | NanoGPT | $0.557 | $2.832 | $0.0912 | $1.1258 | $0.4584 | $2.0358 | 256,000 | `https://nano-gpt.com/api/v1` · `moonshotai/kimi-k2.5` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Alibaba Cloud (China) (China region) | $0.574 | $3.011 | $0.1148 | $1.1833 | $0.4963 | $2.1581 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `kimi-k2.5` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | Amazon Bedrock | $0.6 | $3 | — | $1.2 | — | $2.16 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 5 | Azure | $0.6 | $3 | $0.1 | $1.2 | $0.49 | $2.16 | 262,144 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 5 | Hugging Face | $0.6 | $3 | — | $1.2 | — | $2.16 | 262,144 | `https://router.huggingface.co/v1` · `moonshotai/Kimi-K2.5` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.6 | $3 | — | $1.2 | — | $2.16 | 256,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 9 | Requesty | $0.72 | $3.6 | $0.72 | $1.44 | $1.008 | $2.592 | 128,000 | `https://router.requesty.ai/v1` · `kimi-k2.5@eu` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Amazon Bedrock, Hugging Face, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for Kimi K2.5?**

As of 2026-12-08, SiliconFlow: $0.45 input, $2.25 output, $0.07 cache read per 1M tokens, a blended $0.9 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 9 providers.

**How do I call Kimi K2.5 on the cheapest provider?**

SiliconFlow takes OpenAI-compatible requests: base URL https://api.siliconflow.com/v1, model id moonshotai/Kimi-K2.5, API key in SILICONFLOW_API_KEY (source: https://cloud.siliconflow.com/models).

**Which provider is cheapest for Kimi K2.5 in coding agents with prompt caching?**

As of 2026-12-08, SiliconFlow: $0.45 input, $2.25 output, $0.07 cache read per 1M tokens, a blended $0.364 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 9 providers.

**Which provider is cheapest for Kimi K2.5 when outputs are long?**

As of 2026-12-08, SiliconFlow: $0.45 input, $2.25 output, $0.07 cache read per 1M tokens, a blended $1.62 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 9 providers.

**What context window does Kimi K2.5 have?**

Listed context windows range from 128,000 to 262,144 tokens across the 9 providers; check the table for each provider.

**How often are Kimi K2.5 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k2.5&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/kimi-k2.5/ · This page as JSON: https://savingrabbit.com/prices/kimi-k2.5.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
