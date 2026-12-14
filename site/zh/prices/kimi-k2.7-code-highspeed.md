# Kimi K2.7 Code HighSpeed API 价格：4 家服务商对比

截至 2026-12-08，Kimi K2.7 Code HighSpeed 的最低标价为每百万输入/输出 token $1.9/$8，由 Moonshot AI、NanoGPT和Vercel AI Gateway 提供；共 4 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `moonshotai/kimi-k2.7-code-highspeed`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Moonshot AI (最低价) | $1.9 | $8 | $0.38 | $3.425 | $1.446 | $5.865 | 262,144 | `https://api.moonshot.ai/v1` · `kimi-k2.7-code-highspeed` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.ai/docs/api/chat) | 2026-12-08 |
| 1 | NanoGPT (最低价) | $1.9 | $8 | $0.38 | $3.425 | $1.446 | $5.865 | 262,144 | `https://nano-gpt.com/api/v1` · `moonshotai/kimi-k2.7-code-highspeed` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | Vercel AI Gateway (最低价) | $1.9 | $8 | $0.38 | $3.425 | $1.446 | $5.865 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 4 | Moonshot AI (China) (中国区) | $1.9421 | $8.0673 | $0.3884 | $3.4734 | $1.467 | $5.9235 | 262,144 | `https://api.moonshot.cn/v1` · `kimi-k2.7-code-highspeed` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.com/docs/api/chat) | 2026-12-08 |

## FAQ

**Kimi K2.7 Code HighSpeed 哪家服务商最便宜？**

截至 2026-12-08，Moonshot AI、NanoGPT和Vercel AI Gateway：每百万 token 输入 $1.9、输出 $8、缓存读取 $0.38，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $3.425。共 4 家服务商参与排名。

**如何调用最便宜服务商的 Kimi K2.7 Code HighSpeed？**

Moonshot AI 支持 OpenAI 兼容请求：base URL https://api.moonshot.ai/v1，模型 id kimi-k2.7-code-highspeed，API key 放在 MOONSHOT_API_KEY（来源：https://platform.kimi.ai/docs/api/chat）。

**在使用提示缓存的编程 agent 场景下，Kimi K2.7 Code HighSpeed 哪家最便宜？**

截至 2026-12-08，Moonshot AI、NanoGPT和Vercel AI Gateway：每百万 token 输入 $1.9、输出 $8、缓存读取 $0.38，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $1.446。共 4 家服务商参与排名。

**输出较长时，Kimi K2.7 Code HighSpeed 哪家最便宜？**

截至 2026-12-08，Moonshot AI、NanoGPT和Vercel AI Gateway：每百万 token 输入 $1.9、输出 $8、缓存读取 $0.38，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $5.865。共 4 家服务商参与排名。

**Kimi K2.7 Code HighSpeed 的上下文窗口有多大？**

全部 4 家服务商标注为 262,144 token。

**Kimi K2.7 Code HighSpeed 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k2.7-code-highspeed&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/kimi-k2.7-code-highspeed/ · This page as JSON: https://savingrabbit.com/prices/kimi-k2.7-code-highspeed.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
