# GLM-5.3-FlashX API 价格：6 家服务商对比

截至 2026-12-08，GLM-5.3-FlashX 的最低标价为每百万输入/输出 token $0.29879/$1.04577，由 Zhipu AI 提供；共 6 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-5.3-flashx`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Zhipu AI (中国区) (最低价) | $0.29879 | $1.04577 | $0.08516 | $0.4855 | $0.2239 | $0.7843 | 1,000,000 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5.3-flashx` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 2 | Alibaba Cloud (China) (中国区) | $0.299373 | $1.047805 | $0.085321 | $0.4865 | $0.2244 | $0.7859 | 1,048,576 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `ZHIPU/GLM-5.3-FlashX` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 3 | Novita AI | $0.37 | $1.25 | $0.075 | $0.59 | $0.2515 | $0.942 | 1,048,576 | `https://api.novita.ai/openai` · `zai-org/glm-5.3-flashX` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 3 | OpenRouter | $0.37 | $1.25 | $0.075 | $0.59 | $0.2515 | $0.942 | 1,048,576 | `https://openrouter.ai/api/v1` · `z-ai/glm-5.3-flashx` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Vercel AI Gateway | $0.37 | $1.25 | $0.075 | $0.59 | $0.2515 | $0.942 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 3 | Z.AI | $0.37 | $1.25 | $0.075 | $0.59 | $0.2515 | $0.942 | 1,000,000 | `https://api.z.ai/api/paas/v4` · `glm-5.3-flashx` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

## FAQ

**GLM-5.3-FlashX 哪家服务商最便宜？**

截至 2026-12-08，Zhipu AI：每百万 token 输入 $0.29879、输出 $1.04577、缓存读取 $0.08516，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.4855。共 6 家服务商参与排名。

**如何调用最便宜服务商的 GLM-5.3-FlashX？**

Zhipu AI 支持 OpenAI 兼容请求：base URL https://open.bigmodel.cn/api/paas/v4，模型 id glm-5.3-flashx，API key 放在 ZHIPU_API_KEY（来源：https://docs.bigmodel.cn/cn/guide/start/pricing）。

**在使用提示缓存的编程 agent 场景下，GLM-5.3-FlashX 哪家最便宜？**

截至 2026-12-08，Zhipu AI：每百万 token 输入 $0.29879、输出 $1.04577、缓存读取 $0.08516，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.2239。共 6 家服务商参与排名。

**输出较长时，GLM-5.3-FlashX 哪家最便宜？**

截至 2026-12-08，Zhipu AI：每百万 token 输入 $0.29879、输出 $1.04577、缓存读取 $0.08516，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.7843。共 6 家服务商参与排名。

**GLM-5.3-FlashX 的上下文窗口有多大？**

6 家服务商标注的上下文窗口从 1,000,000 到 1,048,576 token 不等，具体见表格。

**GLM-5.3-FlashX 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-5.3-flashx&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-5.3-flashx/ · This page as JSON: https://savingrabbit.com/prices/glm-5.3-flashx.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
