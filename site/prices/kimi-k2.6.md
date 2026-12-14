# Kimi K2.6 API price: 12 providers compared

As of 2026-12-08, the cheapest listed price for Kimi K2.6 is $0.57/$2.4 per million input/output tokens on Hugging Face; 12 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `moonshotai/kimi-k2.6`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.57 | $2.4 | $0.114 | $1.0275 | $0.4338 | $1.7595 | 262,144 | `https://router.huggingface.co/v1` · `moonshotai/Kimi-K2.6` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | SiliconFlow | $0.77 | $3.4 | $0.14 | $1.4275 | $0.592 | $2.4795 | 262,000 | `https://api.siliconflow.com/v1` · `moonshotai/Kimi-K2.6` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 3 | DeepInfra | $0.75 | $3.5 | $0.15 | $1.4375 | $0.605 | $2.5375 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | Novita AI | $0.8 | $3.4 | $0.16 | $1.45 | $0.612 | $2.49 | 262,144 | `https://api.novita.ai/openai` · `moonshotai/kimi-k2.6` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Alibaba Cloud (China) (China region) | $0.929 | $3.858 | $0.1858 | $1.6613 | $0.7017 | $2.8329 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `kimi-k2.6` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 6 | Azure | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,144 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 6 | Moonshot AI | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,144 | `https://api.moonshot.ai/v1` · `kimi-k2.6` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.ai/docs/api/chat) | 2026-12-08 |
| 6 | OpenRouter | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,144 | `https://openrouter.ai/api/v1` · `moonshotai/kimi-k2.6` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Requesty | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,144 | `https://router.requesty.ai/v1` · `kimi-k2.6` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 11 | Moonshot AI (China) (China region) | $0.9711 | $4.0337 | $0.1643 | $1.7368 | $0.7126 | $2.9618 | 262,144 | `https://api.moonshot.cn/v1` · `kimi-k2.6` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.com/docs/api/chat) | 2026-12-08 |
| 12 | SiliconFlow (China) (China region) | $0.97140861 | $4.0350819 | $0.16439223 | $1.7373 | $0.7129 | $2.9628 | 262,000 | `https://api.siliconflow.cn/v1` · `Pro/moonshotai/Kimi-K2.6` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**Which provider is cheapest for Kimi K2.6?**

As of 2026-12-08, Hugging Face: $0.57 input, $2.4 output, $0.114 cache read per 1M tokens, a blended $1.0275 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 12 providers.

**How do I call Kimi K2.6 on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id moonshotai/Kimi-K2.6, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Kimi K2.6 in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face: $0.57 input, $2.4 output, $0.114 cache read per 1M tokens, a blended $0.4338 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 12 providers.

**Which provider is cheapest for Kimi K2.6 when outputs are long?**

As of 2026-12-08, Hugging Face: $0.57 input, $2.4 output, $0.114 cache read per 1M tokens, a blended $1.7595 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 12 providers.

**What context window does Kimi K2.6 have?**

Listed context windows range from 262,000 to 262,144 tokens across the 12 providers; check the table for each provider.

**How often are Kimi K2.6 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k2.6&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/kimi-k2.6/ · This page as JSON: https://savingrabbit.com/prices/kimi-k2.6.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
