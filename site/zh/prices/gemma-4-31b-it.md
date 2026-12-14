# Gemma 4 31B IT API 价格：7 家服务商对比

截至 2026-12-08，Gemma 4 31B IT 的最低标价为每百万输入/输出 token $0.14/$0.4，由 Amazon Bedrock和Vercel AI Gateway 提供；共 7 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `google/gemma-4-31b-it`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Amazon Bedrock (最低价) | $0.14 | $0.4 | — | $0.205 | — | $0.309 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 1 | Vercel AI Gateway (最低价) | $0.14 | $0.4 | — | $0.205 | — | $0.309 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 3 | DeepInfra | $0.2 | $0.4 | — | $0.25 | — | $0.33 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | OpenRouter | $0.2 | $0.4 | — | $0.25 | — | $0.33 | 262,144 | `https://openrouter.ai/api/v1` · `google/gemma-4-31b-it` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Hugging Face | $0.34 | $0.1 | $0.1 | $0.28 | $0.148 | $0.184 | 262,144 | `https://router.huggingface.co/v1` · `google/gemma-4-31B-it` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 6 | SiliconFlow | $0.75 | $1 | $0.25 | $0.8125 | $0.425 | $0.9125 | 262,144 | `https://api.siliconflow.com/v1` · `google/gemma-4-31B-it` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 7 | AI/ML API | $1.04742 | $1.57642 | $0.2645 | $1.1797 | $0.5523 | $1.3913 | 256,000 | `https://api.aimlapi.com/v1` · `google/gemma-4-31b-it` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Amazon Bedrock、Vercel AI Gateway、DeepInfra、OpenRouter。

标注“免费”的行是 $0 的免费额度。它们是真实的标价，但不和付费行一起排名。全部免费额度：免费开源模型 API（英文）。

- **Google AI Studio** (免费) · `gemma-4-31b-it` · 上下文 262,144 · — · https://ai.google.dev/gemini-api/docs/models
- **OpenRouter** (免费) · `google/gemma-4-31b-it:free` · 上下文 262,144 · `https://openrouter.ai/api/v1` · `google/gemma-4-31b-it:free` · `OPENROUTER_API_KEY` · https://openrouter.ai/models
- **Requesty** (免费) · `gemma-4-31b-it` · 上下文 262,144 · `https://router.requesty.ai/v1` · `gemma-4-31b-it` · `REQUESTY_API_KEY` · https://requesty.ai/solution/llm-routing/models

https://savingrabbit.com/prices/free/

## FAQ

**Gemma 4 31B IT 哪家服务商最便宜？**

截至 2026-12-08，Amazon Bedrock和Vercel AI Gateway：每百万 token 输入 $0.14、输出 $0.4，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.205。共 7 家服务商参与排名。

**在使用提示缓存的编程 agent 场景下，Gemma 4 31B IT 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.34、输出 $0.1、缓存读取 $0.1，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.148。共 7 家服务商参与排名。

**输出较长时，Gemma 4 31B IT 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.34、输出 $0.1、缓存读取 $0.1，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.184。共 7 家服务商参与排名。

**Gemma 4 31B IT 的上下文窗口有多大？**

7 家服务商标注的上下文窗口从 256,000 到 262,144 token 不等，具体见表格。

**Gemma 4 31B IT 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=gemma-4-31b-it&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/gemma-4-31b-it/ · This page as JSON: https://savingrabbit.com/prices/gemma-4-31b-it.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
