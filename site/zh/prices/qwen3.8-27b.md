# Qwen3.8 27B API 价格：9 家服务商对比

截至 2026-12-08，Qwen3.8 27B 的最低标价为每百万输入/输出 token $0.04/$1.35，由 Hugging Face 提供；共 9 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3.8-27b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.04 | $1.35 | $0.018 | $0.3675 | $0.1556 | $0.8915 | 1,000,000 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.8-27B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.06 | $1.96 | $0.059 | $0.535 | $0.2493 | $1.295 | 1,024,000 | `https://openrouter.ai/api/v1` · `qwen/qwen3.8-27b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.15 | $1.875 | $0.0375 | $0.5813 | $0.2438 | $1.2713 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | SiliconFlow (China) (中国区) | $0.44980438 | $1.79921752 | — | $0.7872 | — | $1.3269 | 262,144 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3.8-27B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | Novita AI | $0.42 | $3 | $0.085 | $1.065 | $0.4435 | $2.097 | 1,000,000 | `https://api.novita.ai/openai` · `qwen/qwen3.8-27b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 6 | Nebius | $0.45 | $3 | $0.1 | $1.0875 | $0.46 | $2.1075 | 1,000,000 | `https://api.tokenfactory.nebius.com/v1` · `Qwen/Qwen3.8-27B` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.5 | $3 | $0.1 | $1.125 | $0.47 | $2.125 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | AI/ML API | $0.4761 | $3.3856 | — | $1.2035 | — | $2.3673 | 262,144 | `https://api.aimlapi.com/v1` · `alibaba/qwen3.8-27b` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 9 | Groq | $0.8 | $4 | — | $1.6 | — | $2.88 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：SiliconFlow (China)、AI/ML API、Groq。

## FAQ

**Qwen3.8 27B 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.04、输出 $1.35、缓存读取 $0.018，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.3675。共 9 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3.8 27B？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id Qwen/Qwen3.8-27B，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Qwen3.8 27B 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.04、输出 $1.35、缓存读取 $0.018，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.1556。共 9 家服务商参与排名。

**输出较长时，Qwen3.8 27B 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.04、输出 $1.35、缓存读取 $0.018，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.8915。共 9 家服务商参与排名。

**Qwen3.8 27B 的上下文窗口有多大？**

9 家服务商标注的上下文窗口从 131,072 到 1,024,000 token 不等，具体见表格。

**Qwen3.8 27B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.8-27b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3.8-27b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.8-27b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
