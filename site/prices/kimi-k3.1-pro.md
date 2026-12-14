# Kimi K3.1 Pro API price: 15 providers compared

As of 2026-12-08, the cheapest listed price for Kimi K3.1 Pro is $0.253/$8.1 per million input/output tokens on Hugging Face and OpenRouter; 15 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `moonshotai/kimi-k3.1-pro`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.253 | $8.1 | $0.18 | $2.2148 | $0.9866 | $5.3536 | 1,048,576 | `https://router.huggingface.co/v1` · `moonshotai/Kimi-K3.1-Pro` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.253 | $8.1 | $0.18 | $2.2148 | $0.9866 | $5.3536 | 1,048,576 | `https://openrouter.ai/api/v1` · `moonshotai/kimi-k3.1-pro` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $1.9 | $9.5 | $0.19 | $3.8 | $1.463 | $6.84 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | Moonshot AI (China) (China region) | $1.9437 | $10.1671 | $0.1944 | $3.9996 | $1.5415 | $7.2889 | 1,048,576 | `https://api.moonshot.cn/v1` · `kimi-k3.1-pro` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.com/docs/api/chat) | 2026-12-08 |
| 5 | Alibaba Cloud | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `kimi-k3.1-pro` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | Baseten | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://inference.baseten.co/v1` · `moonshotai/Kimi-K3.1-Pro` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 5 | BlockRun · [Call via BlockRun](https://blockrun.ai/models/moonshot-kimi-k3.1-pro) | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.blockrun.ai/v1` · `moonshot/kimi-k3.1-pro` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 5 | Fireworks AI | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/kimi-k3p1-pro` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 5 | Moonshot AI | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.moonshot.ai/v1` · `kimi-k3.1-pro` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.ai/docs/api/chat) | 2026-12-08 |
| 5 | Nebius | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `moonshotai/Kimi-K3.1-Pro` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 5 | Novita AI | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.novita.ai/openai` · `moonshotai/kimi-k3.1-pro` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Requesty | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://router.requesty.ai/v1` · `kimi-k3.1-pro` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 5 | Together AI | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 15 | Azure | $2.3 | $11.5 | $0.23 | $4.6 | $1.771 | $8.28 | 1,048,576 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |

Rows marked free are $0 listings (free tiers). They are true listings but are not ranked against paid rows. All free tiers: free open-model APIs.

- **NVIDIA** (free) · `moonshotai/kimi-k3.1-pro` · Context 1,048,576 · `https://integrate.api.nvidia.com/v1` · `moonshotai/kimi-k3.1-pro` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/

https://savingrabbit.com/prices/free/

## FAQ

**Which provider is cheapest for Kimi K3.1 Pro?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.253 input, $8.1 output, $0.18 cache read per 1M tokens, a blended $2.2148 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 15 providers.

**How do I call Kimi K3.1 Pro on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id moonshotai/Kimi-K3.1-Pro, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Kimi K3.1 Pro in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.253 input, $8.1 output, $0.18 cache read per 1M tokens, a blended $0.9866 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 15 providers.

**Which provider is cheapest for Kimi K3.1 Pro when outputs are long?**

As of 2026-12-08, Hugging Face and OpenRouter: $0.253 input, $8.1 output, $0.18 cache read per 1M tokens, a blended $5.3536 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 15 providers.

**What context window does Kimi K3.1 Pro have?**

Listed context windows range from 1,000,000 to 1,048,576 tokens across the 15 providers; check the table for each provider.

**How often are Kimi K3.1 Pro prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k3.1-pro&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/kimi-k3.1-pro/ · This page as JSON: https://savingrabbit.com/prices/kimi-k3.1-pro.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
