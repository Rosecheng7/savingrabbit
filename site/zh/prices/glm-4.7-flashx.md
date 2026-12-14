# GLM-4.7-FlashX API 价格：3 家服务商对比

截至 2026-12-08，GLM-4.7-FlashX 的最低标价为每百万输入/输出 token $0.06/$0.4，由 Vercel AI Gateway 提供；共 3 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-4.7-flashx`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Vercel AI Gateway (最低价) | $0.06 | $0.4 | $0.01 | $0.145 | $0.059 | $0.281 | 200,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 2 | Z.AI | $0.07 | $0.4 | $0.01 | $0.1525 | $0.061 | $0.2845 | 202,752 | `https://api.z.ai/api/paas/v4` · `glm-4.7-flashx` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |
| 3 | Zhipu AI (中国区) | $0.0747 | $0.44819 | $0.01494 | $0.1681 | $0.0702 | $0.3175 | 202,752 | `https://open.bigmodel.cn/api/paas/v4` · `glm-4.7-flashx` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |

## FAQ

**GLM-4.7-FlashX 哪家服务商最便宜？**

截至 2026-12-08，Vercel AI Gateway：每百万 token 输入 $0.06、输出 $0.4、缓存读取 $0.01，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.145。共 3 家服务商参与排名。

**在使用提示缓存的编程 agent 场景下，GLM-4.7-FlashX 哪家最便宜？**

截至 2026-12-08，Vercel AI Gateway：每百万 token 输入 $0.06、输出 $0.4、缓存读取 $0.01，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.059。共 3 家服务商参与排名。

**输出较长时，GLM-4.7-FlashX 哪家最便宜？**

截至 2026-12-08，Vercel AI Gateway：每百万 token 输入 $0.06、输出 $0.4、缓存读取 $0.01，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.281。共 3 家服务商参与排名。

**GLM-4.7-FlashX 的上下文窗口有多大？**

3 家服务商标注的上下文窗口从 200,000 到 202,752 token 不等，具体见表格。

**GLM-4.7-FlashX 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.7-flashx&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-4.7-flashx/ · This page as JSON: https://savingrabbit.com/prices/glm-4.7-flashx.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
