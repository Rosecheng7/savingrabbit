# Qwen3 235B-A22B Instruct 2507 API price: 5 providers compared

As of 2026-12-08, the cheapest listed price for Qwen3 235B-A22B Instruct 2507 is $0.09/$0.55 per million input/output tokens on DeepInfra and Hugging Face; 5 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `alibaba/qwen3-235b-a22b-instruct-2507`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (cheapest) | $0.09 | $0.55 | — | $0.205 | — | $0.389 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.09 | $0.55 | — | $0.205 | — | $0.389 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-235B-A22B-Instruct-2507` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | NanoGPT | $0.09495 | $0.58025 | $0.047475 | $0.2163 | $0.1102 | $0.4104 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-235b-a22b-instruct-2507` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | OpenRouter | $0.14 | $0.8 | $0.05 | $0.305 | $0.143 | $0.569 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-235b-a22b-2507` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Amazon Bedrock | $0.22 | $0.88 | — | $0.385 | — | $0.649 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: DeepInfra, Hugging Face, Amazon Bedrock.

## FAQ

**Which provider is cheapest for Qwen3 235B-A22B Instruct 2507?**

As of 2026-12-08, DeepInfra and Hugging Face: $0.09 input, $0.55 output per 1M tokens, a blended $0.205 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 5 providers.

**How do I call Qwen3 235B-A22B Instruct 2507 on the cheapest provider?**

Hugging Face takes OpenAI-compatible requests: base URL https://router.huggingface.co/v1, model id Qwen/Qwen3-235B-A22B-Instruct-2507, API key in HF_TOKEN (source: https://huggingface.co/docs/inference-providers).

**Which provider is cheapest for Qwen3 235B-A22B Instruct 2507 in coding agents with prompt caching?**

As of 2026-12-08, NanoGPT: $0.09495 input, $0.58025 output, $0.047475 cache read per 1M tokens, a blended $0.1102 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 5 providers.

**Which provider is cheapest for Qwen3 235B-A22B Instruct 2507 when outputs are long?**

As of 2026-12-08, DeepInfra and Hugging Face: $0.09 input, $0.55 output per 1M tokens, a blended $0.389 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 5 providers.

**What context window does Qwen3 235B-A22B Instruct 2507 have?**

All 5 providers list 262,144 tokens.

**How often are Qwen3 235B-A22B Instruct 2507 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-235b-a22b-instruct-2507&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/qwen3-235b-a22b-instruct-2507/ · This page as JSON: https://savingrabbit.com/prices/qwen3-235b-a22b-instruct-2507.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
