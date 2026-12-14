# GPT OSS 120B API 价格：12 家服务商对比

截至 2026-12-08，GPT OSS 120B 的最低标价为每百万输入/输出 token $0.03/$0.15，由 Hugging Face 提供；共 12 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `openai/gpt-oss-120b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.03 | $0.15 | $0.03 | $0.06 | $0.042 | $0.108 | 131,072 | `https://router.huggingface.co/v1` · `openai/gpt-oss-120b` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | DeepInfra | $0.037 | $0.17 | $0.0185 | $0.0703 | $0.0374 | $0.1235 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | SiliconFlow | $0.05 | $0.45 | — | $0.15 | — | $0.31 | 131,000 | `https://api.siliconflow.com/v1` · `openai/gpt-oss-120b` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 4 | Google Vertex AI | $0.09 | $0.36 | — | $0.1575 | — | $0.2655 | 131,072 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 4 | OpenRouter | $0.09 | $0.36 | — | $0.1575 | — | $0.2655 | 131,072 | `https://openrouter.ai/api/v1` · `openai/gpt-oss-120b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Baseten | $0.1 | $0.5 | $0.1 | $0.2 | $0.14 | $0.36 | 128,072 | `https://inference.baseten.co/v1` · `openai/gpt-oss-120b` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.1 | $0.5 | $0.1 | $0.2 | $0.14 | $0.36 | 131,072 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | Azure | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 131,072 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 8 | Nebius | $0.15 | $0.6 | $0.1 | $0.2625 | $0.16 | $0.4425 | 131,072 | `https://api.tokenfactory.nebius.com/v1` · `openai/gpt-oss-120b` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 8 | Together AI | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 131,072 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 11 | Groq | $0.33 | $0.71 | $0.17 | $0.425 | $0.256 | $0.577 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |
| 12 | AI/ML API | $0.3703 | $1.0051 | $0.3703 | $0.529 | $0.4338 | $0.7829 | 131,000 | `https://api.aimlapi.com/v1` · `openai/gpt-oss-120b` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：SiliconFlow、Google Vertex AI、OpenRouter、Azure、Together AI。

## FAQ

**GPT OSS 120B 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.03、输出 $0.15、缓存读取 $0.03，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.06。共 12 家服务商参与排名。

**如何调用最便宜服务商的 GPT OSS 120B？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id openai/gpt-oss-120b，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，GPT OSS 120B 哪家最便宜？**

截至 2026-12-08，DeepInfra：每百万 token 输入 $0.037、输出 $0.17、缓存读取 $0.0185，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0374。共 12 家服务商参与排名。

**输出较长时，GPT OSS 120B 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.03、输出 $0.15、缓存读取 $0.03，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.108。共 12 家服务商参与排名。

**GPT OSS 120B 的上下文窗口有多大？**

12 家服务商标注的上下文窗口从 128,072 到 131,072 token 不等，具体见表格。

**GPT OSS 120B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=gpt-oss-120b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/gpt-oss-120b/ · This page as JSON: https://savingrabbit.com/prices/gpt-oss-120b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
