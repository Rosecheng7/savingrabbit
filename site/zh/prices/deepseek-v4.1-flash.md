# DeepSeek V4.1 Flash API 价格：13 家服务商对比

截至 2026-12-08，DeepSeek V4.1 Flash 的最低标价为每百万输入/输出 token $0.0675/$0.27，由 AI/ML API 提供；共 13 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `deepseek/deepseek-v4.1-flash`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | AI/ML API (最低价) | $0.0675 | $0.27 | $0.00135 | $0.1181 | $0.0414 | $0.1991 | 1,048,576 | `https://api.aimlapi.com/v1` · `deepseek/deepseek-v4.1-flash` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 2 | Hugging Face | $0.0503 | $0.48 | $0.018 | $0.1577 | $0.0707 | $0.3296 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4.1-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.0503 | $0.48 | $0.018 | $0.1577 | $0.0707 | $0.3296 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4.1-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/deepseek-deepseek-v4.1-flash) | $0.14 | $0.28 | $0.006 | $0.175 | $0.0602 | $0.231 | 1,048,576 | `https://api.blockrun.ai/v1` · `deepseek/deepseek-v4.1-flash` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 5 | DeepInfra | $0.14 | $0.42 | $0.0042 | $0.21 | $0.0729 | $0.322 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 6 | Azure | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,000,000 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 6 | Baseten | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | `https://inference.baseten.co/v1` · `deepseek-ai/DeepSeek-V4.1-Flash` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 6 | Fireworks AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/deepseek-v4p1-flash` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 6 | Google Vertex AI | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 1,000,000 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 6 | Novita AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.novita.ai/openai` · `deepseek/deepseek-v4.1-flash` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 6 | Together AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 13 | Requesty | $0.5 | $1.5 | $0.05 | $0.75 | $0.285 | $1.15 | 1,048,576 | `https://router.requesty.ai/v1` · `deepseek-v4.1-flash` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

## FAQ

**DeepSeek V4.1 Flash 哪家服务商最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.0675、输出 $0.27、缓存读取 $0.00135，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1181。共 13 家服务商参与排名。

**如何调用最便宜服务商的 DeepSeek V4.1 Flash？**

AI/ML API 支持 OpenAI 兼容请求：base URL https://api.aimlapi.com/v1，模型 id deepseek/deepseek-v4.1-flash，API key 放在 AIMLAPI_API_KEY（来源：https://docs.aimlapi.com）。

**在使用提示缓存的编程 agent 场景下，DeepSeek V4.1 Flash 哪家最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.0675、输出 $0.27、缓存读取 $0.00135，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0414。共 13 家服务商参与排名。

**输出较长时，DeepSeek V4.1 Flash 哪家最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.0675、输出 $0.27、缓存读取 $0.00135，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.1991。共 13 家服务商参与排名。

**DeepSeek V4.1 Flash 的上下文窗口有多大？**

13 家服务商标注的上下文窗口从 1,000,000 到 1,048,576 token 不等，具体见表格。

**DeepSeek V4.1 Flash 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4.1-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/deepseek-v4.1-flash/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4.1-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
