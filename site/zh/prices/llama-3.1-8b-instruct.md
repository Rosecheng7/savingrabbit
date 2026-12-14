# Llama-3.1-8B-Instruct API 价格：8 家服务商对比

截至 2026-12-08，Llama-3.1-8B-Instruct 的最低标价为每百万输入/输出 token $0.02/$0.04，由 DeepInfra、Hugging Face和NanoGPT 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `meta/llama-3.1-8b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.02 | $0.04 | — | $0.025 | — | $0.033 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.02 | $0.04 | — | $0.025 | — | $0.033 | 131,072 | `https://router.huggingface.co/v1` · `meta-llama/Llama-3.1-8B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (最低价) | $0.02 | $0.04 | $0.01 | $0.025 | $0.015 | $0.033 | 131,072 | `https://nano-gpt.com/api/v1` · `meta-llama/llama-3.1-8b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Novita AI | $0.02 | $0.05 | — | $0.0275 | — | $0.0395 | 16,384 | `https://api.novita.ai/openai` · `meta-llama/llama-3.1-8b-instruct` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Groq | $0.05 | $0.08 | — | $0.0575 | — | $0.0695 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |
| 5 | OpenRouter | $0.05 | $0.08 | $0.025 | $0.0575 | $0.0355 | $0.0695 | 131,072 | `https://openrouter.ai/api/v1` · `meta-llama/llama-3.1-8b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 7 | Amazon Bedrock | $0.22 | $0.22 | — | $0.22 | — | $0.22 | 128,000 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.22 | $0.22 | — | $0.22 | — | $0.22 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Hugging Face、Novita AI、Groq、Amazon Bedrock、Vercel AI Gateway。

## FAQ

**Llama-3.1-8B-Instruct 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和NanoGPT：每百万 token 输入 $0.02、输出 $0.04，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.025。共 8 家服务商参与排名。

**如何调用最便宜服务商的 Llama-3.1-8B-Instruct？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id meta-llama/Llama-3.1-8B-Instruct，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Llama-3.1-8B-Instruct 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.02、输出 $0.04、缓存读取 $0.01，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.015。共 8 家服务商参与排名。

**输出较长时，Llama-3.1-8B-Instruct 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和NanoGPT：每百万 token 输入 $0.02、输出 $0.04，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.033。共 8 家服务商参与排名。

**Llama-3.1-8B-Instruct 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 16,384 到 131,072 token 不等，具体见表格。

**Llama-3.1-8B-Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=llama-3.1-8b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/llama-3.1-8b-instruct/ · This page as JSON: https://savingrabbit.com/prices/llama-3.1-8b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
