# Gemma 4 26B A4B IT API 价格：10 家服务商对比

截至 2026-12-08，Gemma 4 26B A4B IT 的最低标价为每百万输入/输出 token $0.0354/$0.0943，由 NanoGPT 提供；共 10 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `google/gemma-4-26b-a4b-it`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (最低价) | $0.0354 | $0.0943 | $0.0177 | $0.0501 | $0.0289 | $0.0737 | 262,144 | `https://nano-gpt.com/api/v1` · `google/gemma-4-26b-a4b-it` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | OpenRouter | $0.04455 | $0.16335 | $0.0125 | $0.0743 | $0.034 | $0.1218 | 262,144 | `https://openrouter.ai/api/v1` · `google/gemma-4-26b-a4b-it` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Hugging Face | $0.0765 | $0.2295 | $0.03825 | $0.1148 | $0.065 | $0.176 | 262,144 | `https://router.huggingface.co/v1` · `google/gemma-4-26B-A4B-it` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 4 | DeepInfra | $0.07 | $0.34 | — | $0.1375 | — | $0.2455 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | Requesty | $0.07 | $0.34 | $0.07 | $0.1375 | $0.097 | $0.2455 | 262,144 | `https://router.requesty.ai/v1` · `gemma-4-26b-a4b-it` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.13 | $0.4 | — | $0.1975 | — | $0.3055 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | SiliconFlow | $0.14 | $0.4 | $0.05 | $0.205 | $0.103 | $0.309 | 262,144 | `https://api.siliconflow.com/v1` · `google/gemma-4-26B-A4B-it` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 8 | Google Vertex AI | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 262,144 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 8 | Vercel AI Gateway | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 10 | AI/ML API | $0.1587 | $0.6348 | $0.1058 | $0.2777 | $0.1693 | $0.4682 | 262,144 | `https://api.aimlapi.com/v1` · `google/gemma-4-26b-a4b-it` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Amazon Bedrock。

标注“免费”的行是 $0 的免费额度。它们是真实的标价，但不和付费行一起排名。全部免费额度：免费开源模型 API（英文）。

- **Google AI Studio** (免费) · `gemma-4-26b-a4b-it` · 上下文 262,144 · — · https://ai.google.dev/gemini-api/docs/models
- **OpenRouter** (免费) · `google/gemma-4-26b-a4b-it:free` · 上下文 262,144 · `https://openrouter.ai/api/v1` · `google/gemma-4-26b-a4b-it:free` · `OPENROUTER_API_KEY` · https://openrouter.ai/models

https://savingrabbit.com/prices/free/

## FAQ

**Gemma 4 26B A4B IT 哪家服务商最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.0354、输出 $0.0943、缓存读取 $0.0177，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.0501。共 10 家服务商参与排名。

**如何调用最便宜服务商的 Gemma 4 26B A4B IT？**

NanoGPT 支持 OpenAI 兼容请求：base URL https://nano-gpt.com/api/v1，模型 id google/gemma-4-26b-a4b-it，API key 放在 NANO_GPT_API_KEY（来源：https://docs.nano-gpt.com）。

**在使用提示缓存的编程 agent 场景下，Gemma 4 26B A4B IT 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.0354、输出 $0.0943、缓存读取 $0.0177，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0289。共 10 家服务商参与排名。

**输出较长时，Gemma 4 26B A4B IT 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.0354、输出 $0.0943、缓存读取 $0.0177，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.0737。共 10 家服务商参与排名。

**Gemma 4 26B A4B IT 的上下文窗口有多大？**

全部 10 家服务商标注为 262,144 token。

**Gemma 4 26B A4B IT 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=gemma-4-26b-a4b-it&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/gemma-4-26b-a4b-it/ · This page as JSON: https://savingrabbit.com/prices/gemma-4-26b-a4b-it.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
