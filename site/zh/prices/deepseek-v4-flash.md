# DeepSeek V4 Flash API 价格：10 家服务商对比

截至 2026-12-08，DeepSeek V4 Flash 的最低标价为每百万输入/输出 token $0.09/$0.18，由 DeepInfra、Hugging Face和OpenRouter 提供；共 10 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `deepseek/deepseek-v4-flash`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.09 | $0.18 | $0.018 | $0.1125 | $0.0486 | $0.1485 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.09 | $0.18 | $0.018 | $0.1125 | $0.0486 | $0.1485 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.09 | $0.18 | $0.018 | $0.1125 | $0.0486 | $0.1485 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Vercel AI Gateway | $0.13 | $0.26 | $0.028 | $0.1625 | $0.0716 | $0.2145 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | SiliconFlow | $0.13 | $0.28 | $0.028 | $0.1675 | $0.0736 | $0.2275 | 1,000,000 | `https://api.siliconflow.com/v1` · `deepseek-ai/DeepSeek-V4-Flash` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | NanoGPT | $0.14 | $0.28 | $0.028 | $0.175 | $0.0756 | $0.231 | 1,048,576 | `https://nano-gpt.com/api/v1` · `deepseek/deepseek-v4-flash` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 7 | AI/ML API | $0.15 | $0.6 | $0.003 | $0.2625 | $0.0921 | $0.4425 | 1,000,000 | `https://api.aimlapi.com/v1` · `deepseek/deepseek-v4-flash` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 8 | Azure | $0.19 | $0.51 | $0.028 | $0.27 | $0.1086 | $0.398 | 1,000,000 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 9 | Requesty | $0.28 | $0.56 | $0.07 | $0.35 | $0.161 | $0.462 | 1,048,576 | `https://router.requesty.ai/v1` · `deepseek-v4-flash` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 10 | SiliconFlow (China) (中国区) | $0.44834243 | $1.3450273 | $0.04483424 | $0.6725 | $0.2556 | $1.0312 | 1,000,000 | `https://api.siliconflow.cn/v1` · `deepseek-ai/DeepSeek-V4-Flash` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**DeepSeek V4 Flash 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.09、输出 $0.18、缓存读取 $0.018，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1125。共 10 家服务商参与排名。

**如何调用最便宜服务商的 DeepSeek V4 Flash？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id deepseek-ai/DeepSeek-V4-Flash，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，DeepSeek V4 Flash 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.09、输出 $0.18、缓存读取 $0.018，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0486。共 10 家服务商参与排名。

**输出较长时，DeepSeek V4 Flash 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.09、输出 $0.18、缓存读取 $0.018，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.1485。共 10 家服务商参与排名。

**DeepSeek V4 Flash 的上下文窗口有多大？**

10 家服务商标注的上下文窗口从 1,000,000 到 1,048,576 token 不等，具体见表格。

**DeepSeek V4 Flash 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/deepseek-v4-flash/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
