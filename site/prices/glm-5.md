# GLM-5 API price: 11 providers compared

As of 2026-12-08, the cheapest listed price for GLM-5 is $0.573/$2.58 per million input/output tokens on Alibaba Cloud (China); 11 providers listed.

Sorted by blended price on the chat preset. blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100. Presets (input / cache read / output): chat 75/0/25, coding 20/70/10, long output 35/0/65. Prices in USD per 1M tokens, as each provider lists them; canonical id `zhipuai/glm-5`. The call column is the provider's documented OpenAI-compatible base URL and model id; "—" means none is documented.

| # | Provider | Input | Output | Cache read | Chat | Coding | Long output | Context | Call (OpenAI-compatible) | Source | Fetched |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (China region) (cheapest) | $0.573 | $2.58 | — | $1.0748 | — | $1.8776 | 202,752 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `glm-5` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 2 | Zhipu AI (China region) | $0.59758 | $2.68911 | $0.1494 | $1.1205 | $0.493 | $1.9571 | 202,752 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 3 | NanoGPT | $0.86 | $2.74 | $0.17 | $1.33 | $0.565 | $2.082 | 200,000 | `https://nano-gpt.com/api/v1` · `z-ai/glm-5` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | SiliconFlow | $0.95 | $2.55 | $0.2 | $1.35 | $0.585 | $1.99 | 205,000 | `https://api.siliconflow.com/v1` · `zai-org/GLM-5` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | Amazon Bedrock | $1 | $3.2 | — | $1.55 | — | $2.43 | 202,752 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 5 | BlockRun · [Call via BlockRun](https://blockrun.ai/models/zai-glm-5) | $1 | $3.2 | $0.2 | $1.55 | $0.66 | $2.43 | 200,000 | `https://api.blockrun.ai/v1` · `zai/glm-5` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 5 | Hugging Face | $1 | $3.2 | — | $1.55 | — | $2.43 | 202,752 | `https://router.huggingface.co/v1` · `zai-org/GLM-5` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 5 | Novita AI | $1 | $3.2 | $0.2 | $1.55 | $0.66 | $2.43 | 202,800 | `https://api.novita.ai/openai` · `zai-org/glm-5` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | OpenRouter | $1 | $3.2 | $0.2 | $1.55 | $0.66 | $2.43 | 204,800 | `https://openrouter.ai/api/v1` · `z-ai/glm-5` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $1 | $3.2 | — | $1.55 | — | $2.43 | 202,800 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | Z.AI | $1 | $3.2 | $0.2 | $1.55 | $0.66 | $2.43 | 202,752 | `https://api.z.ai/api/paas/v4` · `glm-5` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

Not ranked on the coding preset because no cache-read price is listed: Alibaba Cloud (China), Amazon Bedrock, Hugging Face, Vercel AI Gateway.

## FAQ

**Which provider is cheapest for GLM-5?**

As of 2026-12-08, Alibaba Cloud (China): $0.573 input, $2.58 output per 1M tokens, a blended $1.0748 per 1M on the chat preset (75% input, 0% cache read, 25% output). Ranked among 11 providers.

**How do I call GLM-5 on the cheapest provider?**

Alibaba Cloud (China) takes OpenAI-compatible requests: base URL https://dashscope.aliyuncs.com/compatible-mode/v1, model id glm-5, API key in DASHSCOPE_API_KEY (source: https://www.alibabacloud.com/help/en/model-studio/models).

**Which provider is cheapest for GLM-5 in coding agents with prompt caching?**

As of 2026-12-08, Zhipu AI: $0.59758 input, $2.68911 output, $0.1494 cache read per 1M tokens, a blended $0.493 per 1M on the coding preset (20% input, 70% cache read, 10% output). Ranked among 11 providers.

**Which provider is cheapest for GLM-5 when outputs are long?**

As of 2026-12-08, Alibaba Cloud (China): $0.573 input, $2.58 output per 1M tokens, a blended $1.8776 per 1M on the long output preset (35% input, 0% cache read, 65% output). Ranked among 11 providers.

**What context window does GLM-5 have?**

Listed context windows range from 200,000 to 205,000 tokens across the 11 providers; check the table for each provider.

**How often are GLM-5 prices updated?**

The page is rebuilt daily from models.dev and BlockRun's live model feed. These prices were fetched on 2026-12-08 (data version 7f143ba933014a44).

Agents: `GET https://savingrabbit.com/api/v1/prices?model=glm-5&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/prices/glm-5/ · This page as JSON: https://savingrabbit.com/prices/glm-5.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
