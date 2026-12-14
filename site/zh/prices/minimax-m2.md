# MiniMax-M2 API 价格：4 家服务商对比

截至 2026-12-08，MiniMax-M2 的最低标价为每百万输入/输出 token $0.17/$1.53，由 NanoGPT 提供；共 4 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `minimax/MiniMax-M2`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (最低价) | $0.17 | $1.53 | $0.085 | $0.51 | $0.2465 | $1.054 | 200,000 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m2` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | Amazon Bedrock | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 204,608 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 2 | MiniMax | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 204,800 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 4 | MiniMax (China) (中国区) | $0.3137 | $1.2549 | $0.0314 | $0.549 | $0.2102 | $0.9255 | 204,800 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Amazon Bedrock、MiniMax。

## FAQ

**MiniMax-M2 哪家服务商最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.17、输出 $1.53、缓存读取 $0.085，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.51。共 4 家服务商参与排名。

**如何调用最便宜服务商的 MiniMax-M2？**

NanoGPT 支持 OpenAI 兼容请求：base URL https://nano-gpt.com/api/v1，模型 id minimax/minimax-m2，API key 放在 NANO_GPT_API_KEY（来源：https://docs.nano-gpt.com）。

**在使用提示缓存的编程 agent 场景下，MiniMax-M2 哪家最便宜？**

截至 2026-12-08，MiniMax (China)：每百万 token 输入 $0.3137、输出 $1.2549、缓存读取 $0.0314，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.2102。共 4 家服务商参与排名。

**输出较长时，MiniMax-M2 哪家最便宜？**

截至 2026-12-08，Amazon Bedrock和MiniMax：每百万 token 输入 $0.3、输出 $1.2，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.885。共 4 家服务商参与排名。

**MiniMax-M2 的上下文窗口有多大？**

4 家服务商标注的上下文窗口从 200,000 到 204,800 token 不等，具体见表格。

**MiniMax-M2 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m2&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/minimax-m2/ · This page as JSON: https://savingrabbit.com/prices/minimax-m2.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
