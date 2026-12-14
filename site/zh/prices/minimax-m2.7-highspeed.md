# MiniMax-M2.7-highspeed API 价格：3 家服务商对比

截至 2026-12-08，MiniMax-M2.7-highspeed 的最低标价为每百万输入/输出 token $0.6/$2.4，由 MiniMax和Novita AI 提供；共 3 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `minimax/MiniMax-M2.7-highspeed`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | MiniMax (最低价) | $0.6 | $2.4 | $0.06 | $1.05 | $0.402 | $1.77 | 204,800 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 1 | Novita AI (最低价) | $0.6 | $2.4 | $0.06 | $1.05 | $0.402 | $1.77 | 204,800 | `https://api.novita.ai/openai` · `minimax/minimax-m2.7-highspeed` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 3 | MiniMax (China) (中国区) | $0.6275 | $2.5098 | $0.0627 | $1.0981 | $0.4204 | $1.851 | 204,800 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |

## FAQ

**MiniMax-M2.7-highspeed 哪家服务商最便宜？**

截至 2026-12-08，MiniMax和Novita AI：每百万 token 输入 $0.6、输出 $2.4、缓存读取 $0.06，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $1.05。共 3 家服务商参与排名。

**如何调用最便宜服务商的 MiniMax-M2.7-highspeed？**

Novita AI 支持 OpenAI 兼容请求：base URL https://api.novita.ai/openai，模型 id minimax/minimax-m2.7-highspeed，API key 放在 NOVITA_API_KEY（来源：https://novita.ai/docs/guides/introduction）。

**在使用提示缓存的编程 agent 场景下，MiniMax-M2.7-highspeed 哪家最便宜？**

截至 2026-12-08，MiniMax和Novita AI：每百万 token 输入 $0.6、输出 $2.4、缓存读取 $0.06，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.402。共 3 家服务商参与排名。

**输出较长时，MiniMax-M2.7-highspeed 哪家最便宜？**

截至 2026-12-08，MiniMax和Novita AI：每百万 token 输入 $0.6、输出 $2.4、缓存读取 $0.06，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.77。共 3 家服务商参与排名。

**MiniMax-M2.7-highspeed 的上下文窗口有多大？**

全部 3 家服务商标注为 204,800 token。

**MiniMax-M2.7-highspeed 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m2.7-highspeed&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/minimax-m2.7-highspeed/ · This page as JSON: https://savingrabbit.com/prices/minimax-m2.7-highspeed.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
