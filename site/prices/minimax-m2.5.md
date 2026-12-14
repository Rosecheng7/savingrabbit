# MiniMax-M2.5 API price: 10 providers compared

As of 2026-12-08, the cheapest listed price for MiniMax-M2.5 is $0.3/$1.2 per million input/output tokens on Alibaba Cloud (China), Amazon Bedrock, Hugging Face, MiniMax, NanoGPT, Novita AI, OpenRouter, SiliconFlow and Vercel AI Gateway; 10 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `minimax/MiniMax-M2.5`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (China region) (cheapest) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 204,800 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `MiniMax-M2.5` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 1 | Amazon Bedrock (cheapest) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 196,608 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 1 | Hugging Face (cheapest) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 65,536 | `https://router.huggingface.co/v1` · `MiniMaxAI/MiniMax-M2.5` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | MiniMax (cheapest) | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 204,800 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 1 | NanoGPT (cheapest) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 204,800 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m2.5` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | Novita AI (cheapest) | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 204,800 | `https://api.novita.ai/openai` · `minimax/minimax-m2.5` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 1 | OpenRouter (cheapest) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 65,536 | `https://openrouter.ai/api/v1` · `minimax/minimax-m2.5` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 1 | SiliconFlow (cheapest) | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 197,000 | `https://api.siliconflow.com/v1` · `MiniMaxAI/MiniMax-M2.5` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 1 | Vercel AI Gateway (cheapest) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 10 | MiniMax (China) (China region) | $0.3137 | $1.2549 | $0.0314 | $0.549 | $0.2102 | $0.9255 | 204,800 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Alibaba Cloud (China), Amazon Bedrock, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for MiniMax-M2.5?**

As of 2026-12-08, Alibaba Cloud (China), Amazon Bedrock, Hugging Face, MiniMax, NanoGPT, Novita AI, OpenRouter, SiliconFlow and Vercel AI Gateway: $0.3 input, $1.2 output per 1M tokens, a blended $0.525 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 10 providers.

**How do I call MiniMax-M2.5 on the cheapest provider?**

Alibaba Cloud (China) takes OpenAI-compatible requests: base URL https://dashscope.aliyuncs.com/compatible-mode/v1, model id MiniMax-M2.5, API key in DASHSCOPE_API_KEY (source: https://www.alibabacloud.com/help/en/model-studio/models).

**Which provider is cheapest for MiniMax-M2.5 in coding agents with prompt caching?**

As of 2026-12-08, MiniMax, Novita AI and SiliconFlow: $0.3 input, $1.2 output, $0.03 cache read per 1M tokens, a blended $0.201 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 10 providers.

**Which provider is cheapest for MiniMax-M2.5 when outputs are long?**

As of 2026-12-08, Alibaba Cloud (China), Amazon Bedrock, Hugging Face, MiniMax, NanoGPT, Novita AI, OpenRouter, SiliconFlow and Vercel AI Gateway: $0.3 input, $1.2 output per 1M tokens, a blended $0.885 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 10 providers.

**What context window does MiniMax-M2.5 have?**

Listed context windows range from 65,536 to 1,000,000 tokens across the 10 providers; check the table for each provider.

**How often are MiniMax-M2.5 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m2.5&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/minimax-m2.5/ · This page as JSON: https://savingrabbit.com/prices/minimax-m2.5.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
