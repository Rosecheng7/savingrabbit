# GLM-5.3-Flash API 价格：18 家服务商对比

截至 2026-12-08，GLM-5.3-Flash 的最低标价为每百万输入/输出 token $0.0399/$0.0784，由 Hugging Face和OpenRouter 提供；共 18 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-5.3-flash`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.0399 | $0.0784 | $0.03 | $0.0495 | $0.0368 | $0.0649 | 1,048,576 | `https://router.huggingface.co/v1` · `zai-org/GLM-5.3-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.0399 | $0.0784 | $0.03 | $0.0495 | $0.0368 | $0.0649 | 1,048,576 | `https://openrouter.ai/api/v1` · `z-ai/glm-5.3-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | AI/ML API | $0.12 | $0.4 | $0.024 | $0.19 | $0.0808 | $0.302 | 1,048,576 | `https://api.aimlapi.com/v1` · `z-ai/glm-5.3-flash` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 4 | Zhipu AI (中国区) | $0.11952 | $0.41831 | $0.03436 | $0.1942 | $0.0898 | $0.3137 | 1,000,000 | `https://open.bigmodel.cn/api/paas/v4` · `glm-5.3-flash` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |
| 5 | Alibaba Cloud (China) (中国区) | $0.11985 | $0.419476 | $0.034457 | $0.1948 | $0.09 | $0.3146 | 1,048,576 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `ZHIPU/GLM-5.3-Flash` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 6 | SiliconFlow (China) (中国区) | $0.11994783 | $0.41981742 | $0.034485 | $0.1949 | $0.0901 | $0.3149 | 1,048,576 | `https://api.siliconflow.cn/v1` · `zai-org/GLM-5.3-Flash` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 7 | Baseten | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,048,576 | `https://inference.baseten.co/v1` · `zai-org/GLM-5.3-Flash` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 7 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/zai-glm-5.3-flash) | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,000,000 | `https://api.blockrun.ai/v1` · `zai/glm-5.3-flash` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 7 | DeepInfra | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 7 | Fireworks AI | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,048,573 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/glm-5p3-flash` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 7 | Nebius | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,024,000 | `https://api.tokenfactory.nebius.com/v1` · `zai-org/GLM-5.3-Flash` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 7 | Novita AI | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,048,576 | `https://api.novita.ai/openai` · `zai-org/glm-5.3-flash` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 7 | SiliconFlow | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,049,000 | `https://api.siliconflow.com/v1` · `zai-org/GLM-5.3-Flash` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 7 | Together AI | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,048,575 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 7 | Z.AI | $0.15 | $0.5 | $0.03 | $0.2375 | $0.101 | $0.3775 | 1,000,000 | `https://api.z.ai/api/paas/v4` · `glm-5.3-flash` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |
| 17 | Azure | $0.188 | $0.625 | $0.038 | $0.2973 | $0.1267 | $0.4721 | 1,048,576 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 18 | Requesty | $0.2 | $0.6 | $0.07 | $0.3 | $0.149 | $0.46 | 1,000,000 | `https://router.requesty.ai/v1` · `glm-5.3-flash` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

标注“免费”的行是 $0 的免费额度。它们是真实的标价，但不和付费行一起排名。全部免费额度：免费开源模型 API（英文）。

- **NVIDIA** (免费) · `z-ai/glm-5.3-flash` · 上下文 1,000,000 · `https://integrate.api.nvidia.com/v1` · `z-ai/glm-5.3-flash` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/

https://savingrabbit.com/prices/free/

## FAQ

**GLM-5.3-Flash 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.0399、输出 $0.0784、缓存读取 $0.03，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.0495。共 18 家服务商参与排名。

**如何调用最便宜服务商的 GLM-5.3-Flash？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id zai-org/GLM-5.3-Flash，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，GLM-5.3-Flash 哪家最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.0399、输出 $0.0784、缓存读取 $0.03，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0368。共 18 家服务商参与排名。

**输出较长时，GLM-5.3-Flash 哪家最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.0399、输出 $0.0784、缓存读取 $0.03，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.0649。共 18 家服务商参与排名。

**GLM-5.3-Flash 的上下文窗口有多大？**

18 家服务商标注的上下文窗口从 1,000,000 到 1,049,000 token 不等，具体见表格。

**GLM-5.3-Flash 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-5.3-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-5.3-flash/ · This page as JSON: https://savingrabbit.com/prices/glm-5.3-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
