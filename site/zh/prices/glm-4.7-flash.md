# GLM 4.7 Flash API 价格：6 家服务商对比

截至 2026-12-08，GLM 4.7 Flash 的最低标价为每百万输入/输出 token $0.0605/$0.4，由 Hugging Face、NanoGPT和OpenRouter 提供；共 6 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-4.7-flash`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.0605 | $0.4 | — | $0.1454 | — | $0.2812 | 131,072 | `https://router.huggingface.co/v1` · `zai-org/GLM-4.7-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (最低价) | $0.0605 | $0.4 | $0.0605 | $0.1454 | $0.0945 | $0.2812 | 200,000 | `https://nano-gpt.com/api/v1` · `z-ai/glm-4.7-flash` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.0605 | $0.4 | — | $0.1454 | — | $0.2812 | 131,072 | `https://openrouter.ai/api/v1` · `z-ai/glm-4.7-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Amazon Bedrock | $0.07 | $0.4 | — | $0.1525 | — | $0.2845 | 202,752 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 4 | Vercel AI Gateway | $0.07 | $0.4 | — | $0.1525 | — | $0.2845 | 200,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | AI/ML API | $0.13225 | $0.529 | $0.01058 | $0.2314 | $0.0868 | $0.3901 | 202,752 | `https://api.aimlapi.com/v1` · `z-ai/glm-4.7-flash` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Hugging Face、OpenRouter、Amazon Bedrock、Vercel AI Gateway。

标注“免费”的行是 $0 的免费额度。它们是真实的标价，但不和付费行一起排名。全部免费额度：免费开源模型 API（英文）。

- **Z.AI** (免费) · `glm-4.7-flash` · 上下文 202,752 · `https://api.z.ai/api/paas/v4` · `glm-4.7-flash` · `ZHIPU_API_KEY` · https://docs.z.ai/guides/overview/pricing
- **Zhipu AI** (中国区) (免费) · `glm-4.7-flash` · 上下文 202,752 · `https://open.bigmodel.cn/api/paas/v4` · `glm-4.7-flash` · `ZHIPU_API_KEY` · https://docs.bigmodel.cn/cn/guide/start/pricing

https://savingrabbit.com/prices/free/

## FAQ

**GLM 4.7 Flash 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.0605、输出 $0.4，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1454。共 6 家服务商参与排名。

**如何调用最便宜服务商的 GLM 4.7 Flash？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id zai-org/GLM-4.7-Flash，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，GLM 4.7 Flash 哪家最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.13225、输出 $0.529、缓存读取 $0.01058，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0868。共 6 家服务商参与排名。

**输出较长时，GLM 4.7 Flash 哪家最便宜？**

截至 2026-12-08，Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.0605、输出 $0.4，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.2812。共 6 家服务商参与排名。

**GLM 4.7 Flash 的上下文窗口有多大？**

6 家服务商标注的上下文窗口从 131,072 到 202,752 token 不等，具体见表格。

**GLM 4.7 Flash 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.7-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-4.7-flash/ · This page as JSON: https://savingrabbit.com/prices/glm-4.7-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
