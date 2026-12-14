# Qwen3 VL 235B A22B Instruct API price: 5 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3 VL 235B A22B Instruct is $0.2/$0.88 per million input/output tokens on DeepInfra and Hugging Face; 5 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3-vl-235b-a22b-instruct`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.2 | $0.88 | $0.11 | $0.37 | $0.205 | $0.642 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.2 | $0.88 | $0.11 | $0.37 | $0.205 | $0.642 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-VL-235B-A22B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | OpenRouter | $0.21 | $1.9 | $0.1 | $0.6325 | $0.302 | $1.3085 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-vl-235b-a22b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | NanoGPT | $0.3 | $1.9 | $0.15 | $0.7 | $0.355 | $1.34 | 131,072 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-vl-235b-a22b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 5 | Amazon Bedrock | $0.53 | $2.66 | — | $1.0625 | — | $1.9145 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Amazon Bedrock.

## FAQ

**Which provider is cheapest for Qwen3 VL 235B A22B Instruct?**

As of 2026-12-08, DeepInfra and Hugging Face: $0.2 input, $0.88 output, $0.11 cache read per 1M tokens, a blended $0.37 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 5 providers.

**How do I call Qwen3 VL 235B A22B Instruct on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id Qwen/Qwen3-VL-235B-A22B-Instruct, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Qwen3 VL 235B A22B Instruct in coding agents with prompt caching?**

As of 2026-12-08, DeepInfra and Hugging Face: $0.2 input, $0.88 output, $0.11 cache read per 1M tokens, a blended $0.205 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 5 providers.

**Which provider is cheapest for Qwen3 VL 235B A22B Instruct when outputs are long?**

As of 2026-12-08, DeepInfra and Hugging Face: $0.2 input, $0.88 output, $0.11 cache read per 1M tokens, a blended $0.642 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 5 providers.

**What context window does Qwen3 VL 235B A22B Instruct have?**

Listed context windows range from 131,072 to 262,144 tokens across the 5 providers; check the table for each provider.

**How often are Qwen3 VL 235B A22B Instruct prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-vl-235b-a22b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3-vl-235b-a22b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-vl-235b-a22b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
