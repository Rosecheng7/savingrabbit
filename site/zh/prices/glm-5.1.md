# GLM-5.1 API 价格：9 家服务商对比

截至 2026-12-08，GLM-5.1 的最低标价为每百万输入/输出 token $0.825/$3.301，由 Alibaba Cloud (China) 提供；共 9 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-5.1`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (中国区) (最低价) | $0.825 | $3.301 | $0.165 | $1.444 | $0.6106 | $2.4344 | 202,745 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `glm-5.1` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 2 | Zhipu AI (中国区) | $0.89637 | $3.58548 | $0.19421 | $1.5686 | $0.6738 | $2.6443 | 202,752 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5.1` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 3 | SiliconFlow | $1.19 | $3.74 | $0.6 | $1.8275 | $1.032 | $2.8475 | 205,000 | `https://api.siliconflow.com/v1` · `zai-org/GLM-5.1` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 4 | Novita AI | $1.38 | $4.4 | $0.26 | $2.135 | $0.898 | $3.343 | 204,800 | `https://api.novita.ai/openai` · `zai-org/glm-5.1` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/zai-glm-5.1) | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 200,000 | `https://api.blockrun.ai/v1` · `zai/glm-5.1` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 5 | OpenRouter | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 204,800 | `https://openrouter.ai/api/v1` · `z-ai/glm-5.1` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Requesty | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 200,000 | `https://router.requesty.ai/v1` · `glm-5.1` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 202,800 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | Z.AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 202,752 | `https://api.z.ai/api/paas/v4` · `glm-5.1` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

## FAQ

**GLM-5.1 哪家服务商最便宜？**

截至 2026-12-08，Alibaba Cloud (China)：每百万 token 输入 $0.825、输出 $3.301、缓存读取 $0.165，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $1.444。共 9 家服务商参与排名。

**如何调用最便宜服务商的 GLM-5.1？**

Alibaba Cloud (China) 支持 OpenAI 兼容请求：base URL https://dashscope.aliyuncs.com/compatible-mode/v1，模型 id glm-5.1，API key 放在 DASHSCOPE_API_KEY（来源：https://www.alibabacloud.com/help/en/model-studio/models）。

**在使用提示缓存的编程 agent 场景下，GLM-5.1 哪家最便宜？**

截至 2026-12-08，Alibaba Cloud (China)：每百万 token 输入 $0.825、输出 $3.301、缓存读取 $0.165，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.6106。共 9 家服务商参与排名。

**输出较长时，GLM-5.1 哪家最便宜？**

截至 2026-12-08，Alibaba Cloud (China)：每百万 token 输入 $0.825、输出 $3.301、缓存读取 $0.165，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $2.4344。共 9 家服务商参与排名。

**GLM-5.1 的上下文窗口有多大？**

9 家服务商标注的上下文窗口从 200,000 到 205,000 token 不等，具体见表格。

**GLM-5.1 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-5.1&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-5.1/ · This page as JSON: https://savingrabbit.com/prices/glm-5.1.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
