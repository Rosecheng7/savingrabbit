# DeepSeek V4 Pro API 价格：11 家服务商对比

截至 2026-12-08，DeepSeek V4 Pro 的最低标价为每百万输入/输出 token $0.66/$1.98，由 AI/ML API 提供；共 11 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `deepseek/deepseek-v4-pro`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | AI/ML API (最低价) | $0.66 | $1.98 | $0.022 | $0.99 | $0.3454 | $1.518 | 1,000,000 | `https://api.aimlapi.com/v1` · `deepseek/deepseek-v4-pro` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 2 | OpenRouter | $0.89 | $1.5069 | $0.2 | $1.0442 | $0.4687 | $1.291 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4-pro` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Hugging Face | $0.89 | $1.5357 | $0.2 | $1.0514 | $0.4716 | $1.3097 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4-Pro` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 4 | DeepInfra | $1.3 | $2.6 | $0.1 | $1.625 | $0.59 | $2.145 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 5 | SiliconFlow | $1.50162 | $3.135 | $0.135 | $1.91 | $0.7083 | $2.5633 | 1,000,000 | `https://api.siliconflow.com/v1` · `deepseek-ai/DeepSeek-V4-Pro` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/deepseek-deepseek-v4-pro) | $1.32 | $3.96 | $0.21 | $1.98 | $0.807 | $3.036 | 1,048,576 | `https://api.blockrun.ai/v1` · `deepseek/deepseek-v4-pro` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 6 | Requesty | $1.32 | $3.96 | $0.044 | $1.98 | $0.6908 | $3.036 | 1,000,000 | `https://router.requesty.ai/v1` · `deepseek-v4-pro` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Vercel AI Gateway | $1.32 | $3.96 | $0.132 | $1.98 | $0.7524 | $3.036 | 1,048,600 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 9 | Novita AI | $1.6 | $3.2 | $0.135 | $2 | $0.7345 | $2.64 | 1,048,576 | `https://api.novita.ai/openai` · `deepseek/deepseek-v4-pro` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 10 | Azure | $1.74 | $3.48 | $0.145 | $2.175 | $0.7975 | $2.871 | 1,000,000 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 11 | SiliconFlow (China) (中国区) | $1.79336973 | $3.58673947 | $0.14944748 | $2.2417 | $0.822 | $2.9591 | 1,049,000 | `https://api.siliconflow.cn/v1` · `deepseek-ai/DeepSeek-V4-Pro` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**DeepSeek V4 Pro 哪家服务商最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.66、输出 $1.98、缓存读取 $0.022，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.99。共 11 家服务商参与排名。

**如何调用最便宜服务商的 DeepSeek V4 Pro？**

AI/ML API 支持 OpenAI 兼容请求：base URL https://api.aimlapi.com/v1，模型 id deepseek/deepseek-v4-pro，API key 放在 AIMLAPI_API_KEY（来源：https://docs.aimlapi.com）。

**在使用提示缓存的编程 agent 场景下，DeepSeek V4 Pro 哪家最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.66、输出 $1.98、缓存读取 $0.022，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.3454。共 11 家服务商参与排名。

**输出较长时，DeepSeek V4 Pro 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.89、输出 $1.5069、缓存读取 $0.2，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.291。共 11 家服务商参与排名。

**DeepSeek V4 Pro 的上下文窗口有多大？**

11 家服务商标注的上下文窗口从 1,000,000 到 1,049,000 token 不等，具体见表格。

**DeepSeek V4 Pro 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4-pro&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/deepseek-v4-pro/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4-pro.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
