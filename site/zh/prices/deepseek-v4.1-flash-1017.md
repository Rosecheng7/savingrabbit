# DeepSeek V4.1 Flash 1017 API 价格：12 家服务商对比

截至 2026-12-08，DeepSeek V4.1 Flash 1017 的最低标价为每百万输入/输出 token $0.02/$0.2，由 Hugging Face和OpenRouter 提供；共 12 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `deepseek/deepseek-v4.1-flash-1017`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.02 | $0.2 | $0.001 | $0.065 | $0.0247 | $0.137 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4.1-Flash-1017` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.02 | $0.2 | $0.001 | $0.065 | $0.0247 | $0.137 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4.1-flash-1017` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.098 | $0.294 | $0.00294 | $0.147 | $0.0511 | $0.2254 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | DeepSeek | $0.15 | $0.6 | $0.003 | $0.2625 | $0.0921 | $0.4425 | 1,048,576 | `https://api.deepseek.com` · `deepseek-flash` · `DEEPSEEK_API_KEY` | [models.dev](https://api-docs.deepseek.com/quick_start/pricing) | 2026-12-08 |
| 5 | Baseten | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | `https://inference.baseten.co/v1` · `deepseek-ai/DeepSeek-V4.1-Flash-1017` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 5 | Fireworks AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/deepseek-v4p1-flash-1017` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 5 | Google Vertex AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,000,000 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 5 | Nebius | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `deepseek-ai/DeepSeek-V4.1-Flash-1017` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 5 | Novita AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | `https://api.novita.ai/openai` · `deepseek/deepseek-v4.1-flash-1017` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Together AI | $0.3 | $1.2 | $0.006 | $0.525 | $0.1842 | $0.885 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 12 | Requesty | $0.35 | $1.32 | $0.03 | $0.5925 | $0.223 | $0.9805 | 1,048,576 | `https://router.requesty.ai/v1` · `deepseek-v4.1-flash-1017` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

## FAQ

**DeepSeek V4.1 Flash 1017 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.02、输出 $0.2、缓存读取 $0.001，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.065。共 12 家服务商参与排名。

**如何调用最便宜服务商的 DeepSeek V4.1 Flash 1017？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id deepseek-ai/DeepSeek-V4.1-Flash-1017，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，DeepSeek V4.1 Flash 1017 哪家最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.02、输出 $0.2、缓存读取 $0.001，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0247。共 12 家服务商参与排名。

**输出较长时，DeepSeek V4.1 Flash 1017 哪家最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.02、输出 $0.2、缓存读取 $0.001，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.137。共 12 家服务商参与排名。

**DeepSeek V4.1 Flash 1017 的上下文窗口有多大？**

12 家服务商标注的上下文窗口从 1,000,000 到 1,048,576 token 不等，具体见表格。

**DeepSeek V4.1 Flash 1017 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4.1-flash-1017&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/deepseek-v4.1-flash-1017/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4.1-flash-1017.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
