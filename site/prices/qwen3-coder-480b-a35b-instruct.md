# Qwen3-Coder 480B-A35B Instruct API price: 6 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3-Coder 480B-A35B Instruct is $0.25/$1 per million input/output tokens on SiliconFlow; 6 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3-coder-480b-a35b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (cheapest) | $0.25 | $1 | — | $0.4375 | — | $0.7375 | 262,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-Coder-480B-A35B-Instruct` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | DeepInfra | $0.3 | $1 | $0.1 | $0.475 | $0.23 | $0.755 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.3 | $1 | $0.1 | $0.475 | $0.23 | $0.755 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-Coder-480B-A35B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | NanoGPT | $0.3 | $1 | $0.1 | $0.475 | $0.23 | $0.755 | 262,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-coder` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | OpenRouter | $0.3 | $1 | $0.1 | $0.475 | $0.23 | $0.755 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-coder` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.45 | $1.8 | — | $0.7875 | — | $1.3275 | 131,072 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: SiliconFlow, Amazon Bedrock.

## FAQ

**Which provider is cheapest for Qwen3-Coder 480B-A35B Instruct?**

As of 2026-12-08, SiliconFlow: $0.25 input, $1 output per 1M tokens, a blended $0.4375 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 6 providers.

**How do I call Qwen3-Coder 480B-A35B Instruct on the cheapest provider?**

SiliconFlow takes OpenAI-compatible requests: base URL https://api.siliconflow.com/v1, model id Qwen/Qwen3-Coder-480B-A35B-Instruct, API key in SILICONFLOW_API_KEY (source: https://cloud.siliconflow.com/models).

**Which provider is cheapest for Qwen3-Coder 480B-A35B Instruct in coding agents with prompt caching?**

As of 2026-12-08, DeepInfra, Hugging Face, NanoGPT and OpenRouter: $0.3 input, $1 output, $0.1 cache read per 1M tokens, a blended $0.23 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 6 providers.

**Which provider is cheapest for Qwen3-Coder 480B-A35B Instruct when outputs are long?**

As of 2026-12-08, SiliconFlow: $0.25 input, $1 output per 1M tokens, a blended $0.7375 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 6 providers.

**What context window does Qwen3-Coder 480B-A35B Instruct have?**

Listed context windows range from 131,072 to 262,144 tokens across the 6 providers; check the table for each provider.

**How often are Qwen3-Coder 480B-A35B Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-coder-480b-a35b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3-coder-480b-a35b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-coder-480b-a35b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
