# GLM-5 API 价格：11 家服务商对比

截至 2026-12-08，GLM-5 的最低标价为每百万输入/输出 token $0.573/$2.58，由 Alibaba Cloud (China) 提供；共 11 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-5`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (中国区) (最低价) | $0.573 | $2.58 | — | $1.0748 | — | $1.8776 | 202,752 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `glm-5` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 2 | Zhipu AI (中国区) | $0.59758 | $2.68911 | $0.1494 | $1.1205 | $0.493 | $1.9571 | 202,752 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 3 | NanoGPT | $0.86 | $2.74 | $0.17 | $1.33 | $0.565 | $2.082 | 200,000 | `https://nano-gpt.com/api/v1` · `z-ai/glm-5` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | SiliconFlow | $0.95 | $2.55 | $0.2 | $1.35 | $0.585 | $1.99 | 205,000 | `https://api.siliconflow.com/v1` · `zai-org/GLM-5` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | Amazon Bedrock | $1 | $3.2 | — | $1.55 | — | $2.43 | 202,752 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 5 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/zai-glm-5) | $1 | $3.2 | $0.2 | $1.55 | $0.66 | $2.43 | 200,000 | `https://api.blockrun.ai/v1` · `zai/glm-5` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 5 | Hugging Face | $1 | $3.2 | — | $1.55 | — | $2.43 | 202,752 | `https://router.huggingface.co/v1` · `zai-org/GLM-5` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 5 | Novita AI | $1 | $3.2 | $0.2 | $1.55 | $0.66 | $2.43 | 202,800 | `https://api.novita.ai/openai` · `zai-org/glm-5` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | OpenRouter | $1 | $3.2 | $0.2 | $1.55 | $0.66 | $2.43 | 204,800 | `https://openrouter.ai/api/v1` · `z-ai/glm-5` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $1 | $3.2 | — | $1.55 | — | $2.43 | 202,800 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | Z.AI | $1 | $3.2 | $0.2 | $1.55 | $0.66 | $2.43 | 202,752 | `https://api.z.ai/api/paas/v4` · `glm-5` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Alibaba Cloud (China)、Amazon Bedrock、Hugging Face、Vercel AI Gateway。

## FAQ

**GLM-5 哪家服务商最便宜？**

截至 2026-12-08，Alibaba Cloud (China)：每百万 token 输入 $0.573、输出 $2.58，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $1.0748。共 11 家服务商参与排名。

**如何调用最便宜服务商的 GLM-5？**

Alibaba Cloud (China) 支持 OpenAI 兼容请求：base URL https://dashscope.aliyuncs.com/compatible-mode/v1，模型 id glm-5，API key 放在 DASHSCOPE_API_KEY（来源：https://www.alibabacloud.com/help/en/model-studio/models）。

**在使用提示缓存的编程 agent 场景下，GLM-5 哪家最便宜？**

截至 2026-12-08，Zhipu AI：每百万 token 输入 $0.59758、输出 $2.68911、缓存读取 $0.1494，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.493。共 11 家服务商参与排名。

**输出较长时，GLM-5 哪家最便宜？**

截至 2026-12-08，Alibaba Cloud (China)：每百万 token 输入 $0.573、输出 $2.58，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.8776。共 11 家服务商参与排名。

**GLM-5 的上下文窗口有多大？**

11 家服务商标注的上下文窗口从 200,000 到 205,000 token 不等，具体见表格。

**GLM-5 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-5&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-5/ · This page as JSON: https://savingrabbit.com/prices/glm-5.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
