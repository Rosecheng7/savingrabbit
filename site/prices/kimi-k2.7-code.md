# Kimi K2.7 Code API price: 11 providers compared

As of 2026-12-08, the cheapest listed price for Kimi K2.7 Code is $0.6/$3 per million input/output tokens on Hugging Face and NanoGPT; 11 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `moonshotai/kimi-k2.7-code`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (cheapest) | $0.6 | $3 | $0.12 | $1.2 | $0.504 | $2.16 | 262,144 | `https://router.huggingface.co/v1` · `moonshotai/Kimi-K2.7-Code` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.6 | $3 | $0.12 | $1.2 | $0.504 | $2.16 | 262,144 | `https://nano-gpt.com/api/v1` · `moonshotai/kimi-k2.7-code` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | OpenRouter | $0.63 | $3.5 | $0.15 | $1.3475 | $0.581 | $2.4955 | 262,144 | `https://openrouter.ai/api/v1` · `moonshotai/kimi-k2.7-code` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | SiliconFlow | $0.85916 | $3.8 | $0.17993 | $1.5944 | $0.6778 | $2.7707 | 262,144 | `https://api.siliconflow.com/v1` · `moonshotai/Kimi-K2.7-Code` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | Azure | $0.95 | $4 | $0.19 | $1.7125 | $0.723 | $2.9325 | 262,144 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 5 | Moonshot AI | $0.95 | $4 | $0.19 | $1.7125 | $0.723 | $2.9325 | 262,144 | `https://api.moonshot.ai/v1` · `kimi-k2.7-code` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.ai/docs/api/chat) | 2026-12-08 |
| 5 | Novita AI | $0.95 | $4 | $0.19 | $1.7125 | $0.723 | $2.9325 | 262,144 | `https://api.novita.ai/openai` · `moonshotai/kimi-k2.7-code` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Requesty | $0.95 | $4 | $0.19 | $1.7125 | $0.723 | $2.9325 | 262,144 | `https://router.requesty.ai/v1` · `kimi-k2.7-code` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.95 | $4 | $0.19 | $1.7125 | $0.723 | $2.9325 | 256,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 10 | Moonshot AI (China) (China region) | $0.9711 | $4.0337 | $0.1942 | $1.7368 | $0.7335 | $2.9618 | 262,144 | `https://api.moonshot.cn/v1` · `kimi-k2.7-code` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.com/docs/api/chat) | 2026-12-08 |
| 11 | SiliconFlow (China) (China region) | $0.97457616 | $4.04823942 | $0.19491523 | $1.743 | $0.7362 | $2.9725 | 262,144 | `https://api.siliconflow.cn/v1` · `moonshotai/Kimi-K2.7-Code` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**Which provider is cheapest for Kimi K2.7 Code?**

As of 2026-12-08, Hugging Face and NanoGPT: $0.6 input, $3 output, $0.12 cache read per 1M tokens, a blended $1.2 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 11 providers.

**How do I call Kimi K2.7 Code on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id moonshotai/Kimi-K2.7-Code, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Kimi K2.7 Code in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face and NanoGPT: $0.6 input, $3 output, $0.12 cache read per 1M tokens, a blended $0.504 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 11 providers.

**Which provider is cheapest for Kimi K2.7 Code when outputs are long?**

As of 2026-12-08, Hugging Face and NanoGPT: $0.6 input, $3 output, $0.12 cache read per 1M tokens, a blended $2.16 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 11 providers.

**What context window does Kimi K2.7 Code have?**

Listed context windows range from 256,000 to 262,144 tokens across the 11 providers; check the table for each provider.

**How often are Kimi K2.7 Code prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k2.7-code&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/kimi-k2.7-code/ · This page as JSON: https://savingrabbit.com/prices/kimi-k2.7-code.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
