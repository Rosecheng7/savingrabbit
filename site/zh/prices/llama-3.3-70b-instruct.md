# Llama-3.3-70B-Instruct API 价格：9 家服务商对比

截至 2026-12-08，Llama-3.3-70B-Instruct 的最低标价为每百万输入/输出 token $0.1/$0.32，由 DeepInfra、Hugging Face和NanoGPT 提供；共 9 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `meta/llama-3.3-70b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.1 | $0.32 | — | $0.155 | — | $0.243 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.1 | $0.32 | — | $0.155 | — | $0.243 | 131,072 | `https://router.huggingface.co/v1` · `meta-llama/Llama-3.3-70B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (最低价) | $0.1 | $0.32 | $0.1 | $0.155 | $0.122 | $0.243 | 131,072 | `https://nano-gpt.com/api/v1` · `meta-llama/llama-3.3-70b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Groq | $0.59 | $0.79 | — | $0.64 | — | $0.72 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |
| 4 | OpenRouter | $0.59 | $0.79 | $0.295 | $0.64 | $0.4035 | $0.72 | 131,072 | `https://openrouter.ai/api/v1` · `meta-llama/llama-3.3-70b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Azure | $0.71 | $0.71 | — | $0.71 | — | $0.71 | 128,000 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 7 | Amazon Bedrock | $0.72 | $0.72 | — | $0.72 | — | $0.72 | 128,000 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.72 | $0.72 | — | $0.72 | — | $0.72 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 9 | AI/ML API | $0.76176 | $2.383674 | — | $1.1672 | — | $1.816 | 128,000 | `https://api.aimlapi.com/v1` · `meta-llama/Llama-3.3-70B-Instruct-Turbo` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Hugging Face、Groq、Azure、Amazon Bedrock、Vercel AI Gateway、AI/ML API。

## FAQ

**Llama-3.3-70B-Instruct 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和NanoGPT：每百万 token 输入 $0.1、输出 $0.32，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.155。共 9 家服务商参与排名。

**如何调用最便宜服务商的 Llama-3.3-70B-Instruct？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id meta-llama/Llama-3.3-70B-Instruct，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Llama-3.3-70B-Instruct 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.1、输出 $0.32、缓存读取 $0.1，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.122。共 9 家服务商参与排名。

**输出较长时，Llama-3.3-70B-Instruct 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和NanoGPT：每百万 token 输入 $0.1、输出 $0.32，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.243。共 9 家服务商参与排名。

**Llama-3.3-70B-Instruct 的上下文窗口有多大？**

9 家服务商标注的上下文窗口从 128,000 到 131,072 token 不等，具体见表格。

**Llama-3.3-70B-Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=llama-3.3-70b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/llama-3.3-70b-instruct/ · This page as JSON: https://savingrabbit.com/prices/llama-3.3-70b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
