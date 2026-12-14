# GPT OSS 20B API 价格：8 家服务商对比

截至 2026-12-08，GPT OSS 20B 的最低标价为每百万输入/输出 token $0.018/$0.09，由 Hugging Face 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `openai/gpt-oss-20b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.018 | $0.09 | $0.009 | $0.036 | $0.0189 | $0.0648 | 131,072 | `https://router.huggingface.co/v1` · `openai/gpt-oss-20b` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.03 | $0.13 | $0.03 | $0.055 | $0.04 | $0.095 | 131,072 | `https://openrouter.ai/api/v1` · `openai/gpt-oss-20b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.03 | $0.14 | $0.015 | $0.0575 | $0.0305 | $0.1015 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | NanoGPT | $0.03 | $0.14 | $0.015 | $0.0575 | $0.0305 | $0.1015 | 131,072 | `https://nano-gpt.com/api/v1` · `openai/gpt-oss-20b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | Vercel AI Gateway | $0.03 | $0.14 | — | $0.0575 | — | $0.1015 | 131,072 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | SiliconFlow | $0.04 | $0.18 | — | $0.075 | — | $0.131 | 131,000 | `https://api.siliconflow.com/v1` · `openai/gpt-oss-20b` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 7 | AI/ML API | $0.07935 | $0.3174 | $0.039675 | $0.1389 | $0.0754 | $0.2341 | 131,000 | `https://api.aimlapi.com/v1` · `openai/gpt-oss-20b` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 8 | Groq | $0.17 | $0.36 | $0.09 | $0.2175 | $0.133 | $0.2935 | 131,072 | — | [models.dev](https://console.groq.com/docs/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Vercel AI Gateway、SiliconFlow。

## FAQ

**GPT OSS 20B 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.018、输出 $0.09、缓存读取 $0.009，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.036。共 8 家服务商参与排名。

**如何调用最便宜服务商的 GPT OSS 20B？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id openai/gpt-oss-20b，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，GPT OSS 20B 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.018、输出 $0.09、缓存读取 $0.009，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0189。共 8 家服务商参与排名。

**输出较长时，GPT OSS 20B 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.018、输出 $0.09、缓存读取 $0.009，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.0648。共 8 家服务商参与排名。

**GPT OSS 20B 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 131,000 到 131,072 token 不等，具体见表格。

**GPT OSS 20B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=gpt-oss-20b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/gpt-oss-20b/ · This page as JSON: https://savingrabbit.com/prices/gpt-oss-20b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
