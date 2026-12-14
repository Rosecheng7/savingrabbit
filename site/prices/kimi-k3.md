# Kimi K3 API price: 16 providers compared

As of 2026-12-08, the cheapest listed price for Kimi K3 is $0.276/$9.6 per million input/output tokens on Hugging Face; 16 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `moonshotai/kimi-k3`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.276 | $9.6 | $0.13 | $2.607 | $1.1062 | $6.3366 | 1,048,576 | `https://router.huggingface.co/v1` · `moonshotai/Kimi-K3` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.192 | $15.9 | $0.182 | $4.119 | $1.7558 | $10.4022 | 1,048,576 | `https://openrouter.ai/api/v1` · `moonshotai/kimi-k3` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | AI/ML API | $0.6 | $15 | $0.2 | $4.2 | $1.76 | $9.96 | 1,048,576 | `https://api.aimlapi.com/v1` · `moonshot/kimi-k3` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 4 | SiliconFlow | $2.7 | $13.5 | $0.27 | $5.4 | $2.079 | $9.72 | 1,048,576 | `https://api.siliconflow.com/v1` · `moonshotai/Kimi-K3` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | DeepInfra | $2.85 | $14.25 | $0.285 | $5.7 | $2.1945 | $10.26 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 6 | Moonshot AI (China) (China region) | $2.9879 | $14.9395 | $0.2988 | $5.9758 | $2.3007 | $10.7564 | 1,048,576 | `https://api.moonshot.cn/v1` · `kimi-k3` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.com/docs/api/chat) | 2026-12-08 |
| 7 | Alibaba Cloud | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,048,576 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `kimi-k3` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 7 | Azure | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,048,576 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 7 | Baseten | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,048,576 | `https://inference.baseten.co/v1` · `moonshotai/Kimi-K3` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 7 | Fireworks AI | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/kimi-k3` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 7 | Moonshot AI | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,048,576 | `https://api.moonshot.ai/v1` · `kimi-k3` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.ai/docs/api/chat) | 2026-12-08 |
| 7 | Nebius | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,024,000 | `https://api.tokenfactory.nebius.com/v1` · `moonshotai/Kimi-K3` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 7 | Novita AI | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,048,576 | `https://api.novita.ai/openai` · `moonshotai/kimi-k3` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 7 | Requesty | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,000,000 | `https://router.requesty.ai/v1` · `kimi-k3` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 7 | Together AI | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 7 | Vercel AI Gateway | $3 | $15 | $0.3 | $6 | $2.31 | $10.8 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

## FAQ

**Which provider is cheapest for Kimi K3?**

As of 2026-12-08, Hugging Face: $0.276 input, $9.6 output, $0.13 cache read per 1M tokens, a blended $2.607 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 16 providers.

**How do I call Kimi K3 on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id moonshotai/Kimi-K3, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Kimi K3 in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face: $0.276 input, $9.6 output, $0.13 cache read per 1M tokens, a blended $1.1062 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 16 providers.

**Which provider is cheapest for Kimi K3 when outputs are long?**

As of 2026-12-08, Hugging Face: $0.276 input, $9.6 output, $0.13 cache read per 1M tokens, a blended $6.3366 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 16 providers.

**What context window does Kimi K3 have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 16 providers; check the table for each provider.

**How often are Kimi K3 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k3&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/kimi-k3/ · This page as JSON: https://savingrabbit.com/prices/kimi-k3.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
