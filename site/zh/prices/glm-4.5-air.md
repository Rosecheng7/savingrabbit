# GLM-4.5-Air API 价格：8 家服务商对比

截至 2026-12-08，GLM-4.5-Air 的最低标价为每百万输入/输出 token $0.13/$0.85，由 NanoGPT和Novita AI 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-4.5-air`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (最低价) | $0.13 | $0.85 | $0.025 | $0.31 | $0.1285 | $0.598 | 128,000 | `https://nano-gpt.com/api/v1` · `z-ai/GLM-4.5-Air` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | Novita AI (最低价) | $0.13 | $0.85 | $0.025 | $0.31 | $0.1285 | $0.598 | 131,072 | `https://api.novita.ai/openai` · `zai-org/glm-4.5-air` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 3 | Zhipu AI (中国区) | $0.11952 | $0.89637 | $0.0239 | $0.3137 | $0.1303 | $0.6245 | 131,072 | `https://open.bigmodel.cn/api/paas/v4` · `glm-4.5-air` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 4 | SiliconFlow | $0.14 | $0.86 | — | $0.32 | — | $0.608 | 131,000 | `https://api.siliconflow.com/v1` · `zai-org/GLM-4.5-Air` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | SiliconFlow (China) (中国区) | $0.14944748 | $0.89668487 | — | $0.3363 | — | $0.6352 | 131,000 | `https://api.siliconflow.cn/v1` · `zai-org/GLM-4.5-Air` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | OpenRouter | $0.2 | $1.1 | $0.03 | $0.425 | $0.171 | $0.785 | 131,072 | `https://openrouter.ai/api/v1` · `z-ai/glm-4.5-air` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.2 | $1.1 | $0.03 | $0.425 | $0.171 | $0.785 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | Z.AI | $0.2 | $1.1 | $0.03 | $0.425 | $0.171 | $0.785 | 131,072 | `https://api.z.ai/api/paas/v4` · `glm-4.5-air` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：SiliconFlow、SiliconFlow (China)。

## FAQ

**GLM-4.5-Air 哪家服务商最便宜？**

截至 2026-12-08，NanoGPT和Novita AI：每百万 token 输入 $0.13、输出 $0.85、缓存读取 $0.025，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.31。共 8 家服务商参与排名。

**如何调用最便宜服务商的 GLM-4.5-Air？**

NanoGPT 支持 OpenAI 兼容请求：base URL https://nano-gpt.com/api/v1，模型 id z-ai/GLM-4.5-Air，API key 放在 NANO_GPT_API_KEY（来源：https://docs.nano-gpt.com）。

**在使用提示缓存的编程 agent 场景下，GLM-4.5-Air 哪家最便宜？**

截至 2026-12-08，NanoGPT和Novita AI：每百万 token 输入 $0.13、输出 $0.85、缓存读取 $0.025，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.1285。共 8 家服务商参与排名。

**输出较长时，GLM-4.5-Air 哪家最便宜？**

截至 2026-12-08，NanoGPT和Novita AI：每百万 token 输入 $0.13、输出 $0.85、缓存读取 $0.025，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.598。共 8 家服务商参与排名。

**GLM-4.5-Air 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 128,000 到 131,072 token 不等，具体见表格。

**GLM-4.5-Air 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.5-air&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-4.5-air/ · This page as JSON: https://savingrabbit.com/prices/glm-4.5-air.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
