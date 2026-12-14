# Qwen4 35B-A3B API price: 7 providers compared

As of 2026-12-08, the cheapest listed price for Qwen4 35B-A3B is $0.0225/$0.15 per million input/output tokens on NanoGPT; 7 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen4-35b-a3b`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (cheapest) | $0.0225 | $0.15 | $0.01 | $0.0544 | $0.0265 | $0.1054 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen4-35b-a3b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | Hugging Face | $0.04 | $0.3 | — | $0.105 | — | $0.209 | 1,048,576 | `https://router.huggingface.co/v1` · `Qwen/Qwen4-35B-A3B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | Novita AI | $0.057 | $0.339 | $0.02 | $0.1275 | $0.0593 | $0.2403 | 1,000,000 | `https://api.novita.ai/openai` · `qwen/qwen4-35b-a3b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 4 | Alibaba Cloud (China) (China region) | $0.059939 | $0.359633 | $0.002997 | $0.1349 | $0.05 | $0.2547 | 1,000,000 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen4-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | Alibaba Cloud | $0.06 | $0.36 | $0.003 | $0.135 | $0.0501 | $0.255 | 1,000,000 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen4-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | OpenRouter | $0.06 | $0.36 | $0.003 | $0.135 | $0.0501 | $0.255 | 1,048,576 | `https://openrouter.ai/api/v1` · `qwen/qwen4-35b-a3b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.06 | $0.36 | $0.003 | $0.135 | $0.0501 | $0.255 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Hugging Face.

## FAQ

**Which provider is cheapest for Qwen4 35B-A3B?**

As of 2026-12-08, NanoGPT: $0.0225 input, $0.15 output, $0.01 cache read per 1M tokens, a blended $0.0544 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 7 providers.

**How do I call Qwen4 35B-A3B on the cheapest provider?**

NanoGPT takes OpenAI-compatible requests: base URL https://nano-gpt.com/api/v1, model id qwen/qwen4-35b-a3b, API key in NANO_GPT_API_KEY (source: https://docs.nano-gpt.com).

**Which provider is cheapest for Qwen4 35B-A3B in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.0225 input, $0.15 output, $0.01 cache read per 1M tokens, a blended $0.0265 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 7 providers.

**Which provider is cheapest for Qwen4 35B-A3B when outputs are long?**

As of 2026-12-08, NanoGPT: $0.0225 input, $0.15 output, $0.01 cache read per 1M tokens, a blended $0.1054 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 7 providers.

**What context window does Qwen4 35B-A3B have?**

Listed context windows range from 262,144 to 1,048,576 tokens across the 7 providers; check the table for each provider.

**How often are Qwen4 35B-A3B prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen4-35b-a3b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen4-35b-a3b/ · This page as JSON: https://savingrabbit.com/prices/qwen4-35b-a3b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
