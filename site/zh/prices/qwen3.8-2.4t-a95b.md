# Qwen3.8 2.4T A95B API 价格：8 家服务商对比

截至 2026-12-08，Qwen3.8 2.4T A95B 的最低标价为每百万输入/输出 token $2/$6，由 Fireworks AI、Hugging Face、Novita AI、OpenRouter、Requesty、SiliconFlow和Vercel AI Gateway 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3.8-2.4t-a95b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Fireworks AI (最低价) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 262,144 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/qwen3p8-2p4t-a95b` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 1,000,000 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.8-2.4T-A95B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | Novita AI (最低价) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 1,000,000 | `https://api.novita.ai/openai` · `qwen/qwen3.8-2.4t-a95b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 1,000,000 | `https://openrouter.ai/api/v1` · `qwen/qwen3.8-2.4t-a95b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 1 | Requesty (最低价) | $2 | $6 | $0.2 | $3 | $1.14 | $4.6 | 262,144 | `https://router.requesty.ai/v1` · `qwen3.8-2.4T-A95B` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 1 | SiliconFlow (最低价) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 1,049,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.8-2.4T-A95B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 1 | Vercel AI Gateway (最低价) | $2 | $6 | $0.25 | $3 | $1.175 | $4.6 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | AI/ML API | $2.645 | $6.6125 | $0.529 | $3.6369 | $1.5606 | $5.2239 | 262,144 | `https://api.aimlapi.com/v1` · `alibaba/qwen3.8-2.4t-a95b` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

## FAQ

**Qwen3.8 2.4T A95B 哪家服务商最便宜？**

截至 2026-12-08，Fireworks AI、Hugging Face、Novita AI、OpenRouter、Requesty、SiliconFlow和Vercel AI Gateway：每百万 token 输入 $2、输出 $6、缓存读取 $0.25，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $3。共 8 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3.8 2.4T A95B？**

Fireworks AI 支持 OpenAI 兼容请求：base URL https://api.fireworks.ai/inference/v1，模型 id accounts/fireworks/models/qwen3p8-2p4t-a95b，API key 放在 FIREWORKS_API_KEY（来源：https://fireworks.ai/docs/）。

**在使用提示缓存的编程 agent 场景下，Qwen3.8 2.4T A95B 哪家最便宜？**

截至 2026-12-08，Requesty：每百万 token 输入 $2、输出 $6、缓存读取 $0.2，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $1.14。共 8 家服务商参与排名。

**输出较长时，Qwen3.8 2.4T A95B 哪家最便宜？**

截至 2026-12-08，Fireworks AI、Hugging Face、Novita AI、OpenRouter、Requesty、SiliconFlow和Vercel AI Gateway：每百万 token 输入 $2、输出 $6、缓存读取 $0.25，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $4.6。共 8 家服务商参与排名。

**Qwen3.8 2.4T A95B 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 262,144 到 1,049,000 token 不等，具体见表格。

**Qwen3.8 2.4T A95B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.8-2.4t-a95b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3.8-2.4t-a95b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.8-2.4t-a95b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
