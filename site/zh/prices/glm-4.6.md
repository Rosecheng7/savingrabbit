# GLM-4.6 API 价格：8 家服务商对比

截至 2026-12-08，GLM-4.6 的最低标价为每百万输入/输出 token $0.5/$2，由 DeepInfra、Hugging Face和OpenRouter 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `zhipuai/glm-4.6`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.5 | $2 | $0.1 | $0.875 | $0.37 | $1.475 | 202,752 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.5 | $2 | $0.1 | $0.875 | $0.37 | $1.475 | 202,752 | `https://router.huggingface.co/v1` · `zai-org/GLM-4.6` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.5 | $2 | $0.1 | $0.875 | $0.37 | $1.475 | 202,752 | `https://openrouter.ai/api/v1` · `z-ai/glm-4.6` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | NanoGPT | $0.55 | $2.2 | $0.11 | $0.9625 | $0.407 | $1.6225 | 200,000 | `https://nano-gpt.com/api/v1` · `z-ai/glm-4.6` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Novita AI | $0.55 | $2.2 | $0.11 | $0.9625 | $0.407 | $1.6225 | 204,800 | `https://api.novita.ai/openai` · `zai-org/glm-4.6` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.6 | $2.2 | $0.11 | $1 | $0.417 | $1.64 | 200,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | Z.AI | $0.6 | $2.2 | $0.11 | $1 | $0.417 | $1.64 | 202,752 | `https://api.z.ai/api/paas/v4` · `glm-4.6` · `ZHIPU_API_KEY` | [models.dev](https://docs.z.ai/guides/overview/pricing) | 2026-12-08 |
| 6 | Zhipu AI (中国区) | $0.6 | $2.2 | $0.11 | $1 | $0.417 | $1.64 | 202,752 | `https://open.bigmodel.cn/api/paas/v4` · `glm-4.6` · `ZHIPU_API_KEY` | [models.dev](https://docs.bigmodel.cn/cn/guide/start/pricing) | 2026-12-08 |

## FAQ

**GLM-4.6 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.5、输出 $2、缓存读取 $0.1，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.875。共 8 家服务商参与排名。

**如何调用最便宜服务商的 GLM-4.6？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id zai-org/GLM-4.6，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，GLM-4.6 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.5、输出 $2、缓存读取 $0.1，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.37。共 8 家服务商参与排名。

**输出较长时，GLM-4.6 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.5、输出 $2、缓存读取 $0.1，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.475。共 8 家服务商参与排名。

**GLM-4.6 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 200,000 到 204,800 token 不等，具体见表格。

**GLM-4.6 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=glm-4.6&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/glm-4.6/ · This page as JSON: https://savingrabbit.com/prices/glm-4.6.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
