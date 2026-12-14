# DeepSeek V4 Flash 0731 API 价格：11 家服务商对比

截至 2026-12-08，DeepSeek V4 Flash 0731 的最低标价为每百万输入/输出 token $0.06/$0.18，由 DeepInfra、Hugging Face、NanoGPT和OpenRouter 提供；共 11 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `deepseek/deepseek-v4-flash-0731`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.06 | $0.18 | $0.015 | $0.09 | $0.0405 | $0.138 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.06 | $0.18 | $0.015 | $0.09 | $0.0405 | $0.138 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4-Flash-0731` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (最低价) | $0.06 | $0.18 | $0.015 | $0.09 | $0.0405 | $0.138 | 1,048,576 | `https://nano-gpt.com/api/v1` · `deepseek/deepseek-v4-flash-0731` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.06 | $0.18 | $0.015 | $0.09 | $0.0405 | $0.138 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4-flash-0731` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Baseten | $0.13 | $0.26 | $0.028 | $0.1625 | $0.0716 | $0.2145 | 1,048,576 | `https://inference.baseten.co/v1` · `deepseek-ai/DeepSeek-V4-Flash-0731` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.13 | $0.26 | $0.028 | $0.1625 | $0.0716 | $0.2145 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 7 | SiliconFlow | $0.22 | $0.66 | $0.014 | $0.33 | $0.1198 | $0.506 | 1,000,000 | `https://api.siliconflow.com/v1` · `deepseek-ai/DeepSeek-V4-Flash-0731` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 8 | Requesty | $0.28 | $0.56 | $0.07 | $0.35 | $0.161 | $0.462 | 1,048,576 | `https://router.requesty.ai/v1` · `deepseek-v4-flash-0731` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 9 | Alibaba Cloud | $0.44 | $1.32 | $0.044 | $0.66 | $0.2508 | $1.012 | 1,000,000 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `deepseek-v4-flash-0731` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 9 | Novita AI | $0.44 | $1.32 | $0.028 | $0.66 | $0.2396 | $1.012 | 1,048,576 | `https://api.novita.ai/openai` · `deepseek/deepseek-v4-flash-0731` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 11 | Alibaba Cloud (China) (中国区) | $0.449149 | $1.347447 | — | $0.6737 | — | $1.033 | 1,000,000 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `deepseek-v4-flash-0731` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Alibaba Cloud (China)。

## FAQ

**DeepSeek V4 Flash 0731 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.06、输出 $0.18、缓存读取 $0.015，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.09。共 11 家服务商参与排名。

**如何调用最便宜服务商的 DeepSeek V4 Flash 0731？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id deepseek-ai/DeepSeek-V4-Flash-0731，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，DeepSeek V4 Flash 0731 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.06、输出 $0.18、缓存读取 $0.015，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0405。共 11 家服务商参与排名。

**输出较长时，DeepSeek V4 Flash 0731 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.06、输出 $0.18、缓存读取 $0.015，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.138。共 11 家服务商参与排名。

**DeepSeek V4 Flash 0731 的上下文窗口有多大？**

11 家服务商标注的上下文窗口从 1,000,000 到 1,048,576 token 不等，具体见表格。

**DeepSeek V4 Flash 0731 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4-flash-0731&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/deepseek-v4-flash-0731/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4-flash-0731.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
