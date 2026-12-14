# MiniMax-M2.5 API 价格：10 家服务商对比

截至 2026-12-08，MiniMax-M2.5 的最低标价为每百万输入/输出 token $0.3/$1.2，由 Alibaba Cloud (China)、Amazon Bedrock、Hugging Face、MiniMax、NanoGPT、Novita AI、OpenRouter、SiliconFlow和Vercel AI Gateway 提供；共 10 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `minimax/MiniMax-M2.5`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (中国区) (最低价) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 204,800 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `MiniMax-M2.5` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 1 | Amazon Bedrock (最低价) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 196,608 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 65,536 | `https://router.huggingface.co/v1` · `MiniMaxAI/MiniMax-M2.5` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | MiniMax (最低价) | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 204,800 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 1 | NanoGPT (最低价) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 204,800 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m2.5` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | Novita AI (最低价) | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 204,800 | `https://api.novita.ai/openai` · `minimax/minimax-m2.5` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 65,536 | `https://openrouter.ai/api/v1` · `minimax/minimax-m2.5` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 1 | SiliconFlow (最低价) | $0.3 | $1.2 | $0.03 | $0.525 | $0.201 | $0.885 | 197,000 | `https://api.siliconflow.com/v1` · `MiniMaxAI/MiniMax-M2.5` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 1 | Vercel AI Gateway (最低价) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 10 | MiniMax (China) (中国区) | $0.3137 | $1.2549 | $0.0314 | $0.549 | $0.2102 | $0.9255 | 204,800 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Alibaba Cloud (China)、Amazon Bedrock、Vercel AI Gateway。

## FAQ

**MiniMax-M2.5 哪家服务商最便宜？**

截至 2026-12-08，Alibaba Cloud (China)、Amazon Bedrock、Hugging Face、MiniMax、NanoGPT、Novita AI、OpenRouter、SiliconFlow和Vercel AI Gateway：每百万 token 输入 $0.3、输出 $1.2，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.525。共 10 家服务商参与排名。

**如何调用最便宜服务商的 MiniMax-M2.5？**

Alibaba Cloud (China) 支持 OpenAI 兼容请求：base URL https://dashscope.aliyuncs.com/compatible-mode/v1，模型 id MiniMax-M2.5，API key 放在 DASHSCOPE_API_KEY（来源：https://www.alibabacloud.com/help/en/model-studio/models）。

**在使用提示缓存的编程 agent 场景下，MiniMax-M2.5 哪家最便宜？**

截至 2026-12-08，MiniMax、Novita AI和SiliconFlow：每百万 token 输入 $0.3、输出 $1.2、缓存读取 $0.03，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.201。共 10 家服务商参与排名。

**输出较长时，MiniMax-M2.5 哪家最便宜？**

截至 2026-12-08，Alibaba Cloud (China)、Amazon Bedrock、Hugging Face、MiniMax、NanoGPT、Novita AI、OpenRouter、SiliconFlow和Vercel AI Gateway：每百万 token 输入 $0.3、输出 $1.2，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.885。共 10 家服务商参与排名。

**MiniMax-M2.5 的上下文窗口有多大？**

10 家服务商标注的上下文窗口从 65,536 到 1,000,000 token 不等，具体见表格。

**MiniMax-M2.5 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m2.5&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/minimax-m2.5/ · This page as JSON: https://savingrabbit.com/prices/minimax-m2.5.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
