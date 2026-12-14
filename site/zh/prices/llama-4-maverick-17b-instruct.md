# Llama 4 Maverick API 价格：6 家服务商对比

截至 2026-12-08，Llama 4 Maverick 的最低标价为每百万输入/输出 token $0.24/$0.97，由 Amazon Bedrock和Vercel AI Gateway 提供；共 6 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `meta/llama-4-maverick-17b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Amazon Bedrock (最低价) | $0.24 | $0.97 | — | $0.4225 | — | $0.7145 | 1,000,000 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 1 | Vercel AI Gateway (最低价) | $0.24 | $0.97 | — | $0.4225 | — | $0.7145 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 3 | Hugging Face | $0.35 | $1 | $0.17 | $0.5125 | $0.289 | $0.7725 | 524,288 | `https://router.huggingface.co/v1` · `meta-llama/Llama-4-Maverick-17B-128E-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | NanoGPT | $0.35 | $1 | $0.17 | $0.5125 | $0.289 | $0.7725 | 1,048,576 | `https://nano-gpt.com/api/v1` · `meta-llama/llama-4-maverick` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | OpenRouter | $0.35 | $1 | $0.17 | $0.5125 | $0.289 | $0.7725 | 524,288 | `https://openrouter.ai/api/v1` · `meta-llama/llama-4-maverick` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Google Vertex AI | $0.35 | $1.15 | — | $0.55 | — | $0.87 | 524,288 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Amazon Bedrock、Vercel AI Gateway、Google Vertex AI。

## FAQ

**Llama 4 Maverick 哪家服务商最便宜？**

截至 2026-12-08，Amazon Bedrock和Vercel AI Gateway：每百万 token 输入 $0.24、输出 $0.97，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.4225。共 6 家服务商参与排名。

**在使用提示缓存的编程 agent 场景下，Llama 4 Maverick 哪家最便宜？**

截至 2026-12-08，Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.35、输出 $1、缓存读取 $0.17，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.289。共 6 家服务商参与排名。

**输出较长时，Llama 4 Maverick 哪家最便宜？**

截至 2026-12-08，Amazon Bedrock和Vercel AI Gateway：每百万 token 输入 $0.24、输出 $0.97，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.7145。共 6 家服务商参与排名。

**Llama 4 Maverick 的上下文窗口有多大？**

6 家服务商标注的上下文窗口从 128,000 到 1,048,576 token 不等，具体见表格。

**Llama 4 Maverick 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=llama-4-maverick-17b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/llama-4-maverick-17b-instruct/ · This page as JSON: https://savingrabbit.com/prices/llama-4-maverick-17b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
