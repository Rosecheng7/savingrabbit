# Qwen3-Next 80B-A3B Instruct API 价格：7 家服务商对比

截至 2026-12-08，Qwen3-Next 80B-A3B Instruct 的最低标价为每百万输入/输出 token $0.09/$1.1，由 DeepInfra、Hugging Face、NanoGPT和Vercel AI Gateway 提供；共 7 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3-next-80b-a3b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.09 | $1.1 | — | $0.3425 | — | $0.7465 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.09 | $1.1 | — | $0.3425 | — | $0.7465 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-Next-80B-A3B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (最低价) | $0.09 | $1.1 | $0.09 | $0.3425 | $0.191 | $0.7465 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-next-80b-a3b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | Vercel AI Gateway (最低价) | $0.09 | $1.1 | — | $0.3425 | — | $0.7465 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 5 | OpenRouter | $0.1 | $1.1 | $0.07 | $0.35 | $0.179 | $0.75 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-next-80b-a3b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.15 | $1.2 | — | $0.4125 | — | $0.8325 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | AI/ML API | $0.1587 | $1.2696 | — | $0.4364 | — | $0.8808 | 129,024 | `https://api.aimlapi.com/v1` · `alibaba/qwen3-next-80b-a3b-instruct` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Hugging Face、Vercel AI Gateway、Amazon Bedrock、AI/ML API。

## FAQ

**Qwen3-Next 80B-A3B Instruct 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face、NanoGPT和Vercel AI Gateway：每百万 token 输入 $0.09、输出 $1.1，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.3425。共 7 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3-Next 80B-A3B Instruct？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id Qwen/Qwen3-Next-80B-A3B-Instruct，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Qwen3-Next 80B-A3B Instruct 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.1、输出 $1.1、缓存读取 $0.07，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.179。共 7 家服务商参与排名。

**输出较长时，Qwen3-Next 80B-A3B Instruct 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face、NanoGPT和Vercel AI Gateway：每百万 token 输入 $0.09、输出 $1.1，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.7465。共 7 家服务商参与排名。

**Qwen3-Next 80B-A3B Instruct 的上下文窗口有多大？**

7 家服务商标注的上下文窗口从 129,024 到 262,144 token 不等，具体见表格。

**Qwen3-Next 80B-A3B Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-next-80b-a3b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3-next-80b-a3b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-next-80b-a3b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
