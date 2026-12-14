# Qwen3 30B-A3B Instruct 2507 API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3 30B-A3B Instruct 2507 is $0.09/$0.3 per million input/output tokens on SiliconFlow; 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3-30b-a3b-instruct-2507`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (cheapest) | $0.09 | $0.3 | — | $0.1425 | — | $0.2265 | 262,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-30B-A3B-Instruct-2507` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.1 | $0.3 | $0.1 | $0.15 | $0.12 | $0.23 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-30B-A3B-Instruct-2507` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | Nebius | $0.1 | $0.3 | $0.1 | $0.15 | $0.12 | $0.23 | 262,144 | `https://api.tokenfactory.nebius.com/v1` · `Qwen/Qwen3-30B-A3B-Instruct-2507` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 2 | OpenRouter | $0.1 | $0.3 | $0.1 | $0.15 | $0.12 | $0.23 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-30b-a3b-instruct-2507` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | SiliconFlow (China) (China region) | $0.10461323 | $0.41845294 | — | $0.1831 | — | $0.3086 | 262,000 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3-30B-A3B-Instruct-2507` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | NanoGPT | $0.2 | $0.5 | $0.1 | $0.275 | $0.16 | $0.395 | 256,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-30b-a3b-instruct-2507` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: SiliconFlow, SiliconFlow (China).

## FAQ

**Which provider is cheapest for Qwen3 30B-A3B Instruct 2507?**

As of 2026-12-08, SiliconFlow: $0.09 input, $0.3 output per 1M tokens, a blended $0.1425 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**How do I call Qwen3 30B-A3B Instruct 2507 on the cheapest provider?**

SiliconFlow takes OpenAI-compatible requests: base URL https://api.siliconflow.com/v1, model id Qwen/Qwen3-30B-A3B-Instruct-2507, API key in SILICONFLOW_API_KEY (source: https://cloud.siliconflow.com/models).

**Which provider is cheapest for Qwen3 30B-A3B Instruct 2507 in coding agents with prompt caching?**

As of 2026-12-08, Hugging Face, Nebius and OpenRouter: $0.1 input, $0.3 output, $0.1 cache read per 1M tokens, a blended $0.12 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for Qwen3 30B-A3B Instruct 2507 when outputs are long?**

As of 2026-12-08, SiliconFlow: $0.09 input, $0.3 output per 1M tokens, a blended $0.2265 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does Qwen3 30B-A3B Instruct 2507 have?**

Listed context windows range from 256,000 to 262,144 tokens across the 6 providers; check the table for each provider.

**How often are Qwen3 30B-A3B Instruct 2507 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-30b-a3b-instruct-2507&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3-30b-a3b-instruct-2507/ · This page as JSON: https://savingrabbit.com/prices/qwen3-30b-a3b-instruct-2507.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
