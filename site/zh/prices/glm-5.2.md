# GLM-5.2 API 价格：17 家服务商对比

截至 2026-12-08，GLM-5.2 的最低标价为每百万输入/输出 token $0.31/$2.4，由 AI/ML API 提供；共 17 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-5.2`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | AI/ML API (最低价) | $0.31 | $2.4 | $0.075 | $0.8325 | $0.3545 | $1.6685 | 1,000,000 | `https://api.aimlapi.com/v1` · `zhipu/glm-5.2` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 2 | DeepInfra | $0.5625 | $1.8 | $0.105 | $0.8719 | $0.366 | $1.3669 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.5625 | $1.8 | $0.105 | $0.8719 | $0.366 | $1.3669 | 1,048,576 | `https://router.huggingface.co/v1` · `zai-org/GLM-5.2` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 4 | OpenRouter | $0.007 | $5.8 | $0.006 | $1.4553 | $0.5856 | $3.7725 | 1,048,576 | `https://openrouter.ai/api/v1` · `z-ai/glm-5.2` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Alibaba Cloud (China) (中国区) | $1.1 | $3.851 | $0.275 | $1.7878 | $0.7976 | $2.8882 | 1,000,000 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `glm-5.2` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 6 | Zhipu AI (中国区) | $1.19516 | $4.18306 | $0.29879 | $1.9421 | $0.8665 | $3.1373 | 1,000,000 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5.2` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 7 | SiliconFlow (China) (中国区) | $1.19557982 | $4.18452938 | $0.29889496 | $1.9428 | $0.8668 | $3.1384 | 1,049,000 | `https://api.siliconflow.cn/v1` · `zai-org/GLM-5.2` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 8 | Requesty | $1.2 | $4.2 | $0.26 | $1.95 | $0.842 | $3.15 | 1,048,576 | `https://router.requesty.ai/v1` · `glm-5.2` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 9 | SiliconFlow | $1.302 | $4.092 | $0.26 | $1.9995 | $0.8516 | $3.1155 | 1,049,000 | `https://api.siliconflow.com/v1` · `zai-org/GLM-5.2` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 10 | Baseten | $1.4 | $4.4 | $0.14 | $2.15 | $0.818 | $3.35 | 1,048,576 | `https://inference.baseten.co/v1` · `zai-org/GLM-5.2` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 10 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/zai-glm-5.2) | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,000,000 | `https://api.blockrun.ai/v1` · `zai/glm-5.2` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 10 | Google Vertex AI | $1.4 | $4.4 | $0.14 | $2.15 | $0.818 | $3.35 | 1,000,000 | — | [models.dev](https://cloud.google.com/vertex-ai/generative-ai/docs/models) | 2026-12-08 |
| 10 | Nebius | $1.4 | $4.4 | $0.14 | $2.15 | $0.818 | $3.35 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `zai-org/GLM-5.2` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 10 | Novita AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,048,576 | `https://api.novita.ai/openai` · `zai-org/glm-5.2` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 10 | Together AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,048,575 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 10 | Vercel AI Gateway | $1.4 | $4.4 | $0.14 | $2.15 | $0.818 | $3.35 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 10 | Z.AI | $1.4 | $4.4 | $0.26 | $2.15 | $0.902 | $3.35 | 1,000,000 | `https://api.z.ai/api/paas/v4` · `glm-5.2` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

## FAQ

**GLM-5.2 哪家服务商最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.31、输出 $2.4、缓存读取 $0.075，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.8325。共 17 家服务商参与排名。

**如何调用最便宜服务商的 GLM-5.2？**

AI/ML API 支持 OpenAI 兼容请求：base URL https://api.aimlapi.com/v1，模型 id zhipu/glm-5.2，API key 放在 AIMLAPI_API_KEY（来源：https://docs.aimlapi.com）。

**在使用提示缓存的编程 agent 场景下，GLM-5.2 哪家最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.31、输出 $2.4、缓存读取 $0.075，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.3545。共 17 家服务商参与排名。

**输出较长时，GLM-5.2 哪家最便宜？**

截至 2026-12-08，DeepInfra和Hugging Face：每百万 token 输入 $0.5625、输出 $1.8、缓存读取 $0.105，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.3669。共 17 家服务商参与排名。

**GLM-5.2 的上下文窗口有多大？**

17 家服务商标注的上下文窗口从 1,000,000 到 1,049,000 token 不等，具体见表格。

**GLM-5.2 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-5.2&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-5.2/ · This page as JSON: https://savingrabbit.com/prices/glm-5.2.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
