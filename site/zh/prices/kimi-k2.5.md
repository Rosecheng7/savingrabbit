# Kimi K2.5 API 价格：9 家服务商对比

截至 2026-12-08，Kimi K2.5 的最低标价为每百万输入/输出 token $0.45/$2.25，由 SiliconFlow 提供；共 9 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `moonshotai/kimi-k2.5`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (最低价) | $0.45 | $2.25 | $0.07 | $0.9 | $0.364 | $1.62 | 262,000 | `https://api.siliconflow.com/v1` · `moonshotai/Kimi-K2.5` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | OpenRouter | $0.5 | $2.5 | $0.15 | $1 | $0.455 | $1.8 | 262,144 | `https://openrouter.ai/api/v1` · `moonshotai/kimi-k2.5` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | NanoGPT | $0.557 | $2.832 | $0.0912 | $1.1258 | $0.4584 | $2.0358 | 256,000 | `https://nano-gpt.com/api/v1` · `moonshotai/kimi-k2.5` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Alibaba Cloud (China) (中国区) | $0.574 | $3.011 | $0.1148 | $1.1833 | $0.4963 | $2.1581 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `kimi-k2.5` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | Amazon Bedrock | $0.6 | $3 | — | $1.2 | — | $2.16 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 5 | Azure | $0.6 | $3 | $0.1 | $1.2 | $0.49 | $2.16 | 262,144 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 5 | Hugging Face | $0.6 | $3 | — | $1.2 | — | $2.16 | 262,144 | `https://router.huggingface.co/v1` · `moonshotai/Kimi-K2.5` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.6 | $3 | — | $1.2 | — | $2.16 | 256,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 9 | Requesty | $0.72 | $3.6 | $0.72 | $1.44 | $1.008 | $2.592 | 128,000 | `https://router.requesty.ai/v1` · `kimi-k2.5@eu` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Amazon Bedrock、Hugging Face、Vercel AI Gateway。

## FAQ

**Kimi K2.5 哪家服务商最便宜？**

截至 2026-12-08，SiliconFlow：每百万 token 输入 $0.45、输出 $2.25、缓存读取 $0.07，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.9。共 9 家服务商参与排名。

**如何调用最便宜服务商的 Kimi K2.5？**

SiliconFlow 支持 OpenAI 兼容请求：base URL https://api.siliconflow.com/v1，模型 id moonshotai/Kimi-K2.5，API key 放在 SILICONFLOW_API_KEY（来源：https://cloud.siliconflow.com/models）。

**在使用提示缓存的编程 agent 场景下，Kimi K2.5 哪家最便宜？**

截至 2026-12-08，SiliconFlow：每百万 token 输入 $0.45、输出 $2.25、缓存读取 $0.07，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.364。共 9 家服务商参与排名。

**输出较长时，Kimi K2.5 哪家最便宜？**

截至 2026-12-08，SiliconFlow：每百万 token 输入 $0.45、输出 $2.25、缓存读取 $0.07，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.62。共 9 家服务商参与排名。

**Kimi K2.5 的上下文窗口有多大？**

9 家服务商标注的上下文窗口从 128,000 到 262,144 token 不等，具体见表格。

**Kimi K2.5 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k2.5&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/kimi-k2.5/ · This page as JSON: https://savingrabbit.com/prices/kimi-k2.5.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
