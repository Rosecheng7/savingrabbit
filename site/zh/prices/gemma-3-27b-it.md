# Gemma 3 27B IT API 价格：7 家服务商对比

截至 2026-12-08，Gemma 3 27B IT 的最低标价为每百万输入/输出 token $0.08/$0.16，由 DeepInfra、Hugging Face和OpenRouter 提供；共 7 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `google/gemma-3-27b-it`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.08 | $0.16 | — | $0.1 | — | $0.132 | 131,072 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.08 | $0.16 | — | $0.1 | — | $0.132 | 131,072 | `https://router.huggingface.co/v1` · `google/gemma-3-27b-it` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.08 | $0.16 | — | $0.1 | — | $0.132 | 131,072 | `https://openrouter.ai/api/v1` · `google/gemma-3-27b-it` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Nebius | $0.1 | $0.3 | $0.04 | $0.15 | $0.078 | $0.23 | 110,000 | `https://api.tokenfactory.nebius.com/v1` · `google/gemma-3-27b-it` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 5 | AI/ML API | $0.1587 | $0.48668 | $0.07935 | $0.2407 | $0.136 | $0.3719 | 128,000 | `https://api.aimlapi.com/v1` · `google/gemma-3-27b-it` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.23 | $0.38 | — | $0.2675 | — | $0.3275 | 131,072 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | NanoGPT | $0.2992 | $0.2992 | $0.1496 | $0.2992 | $0.1945 | $0.2992 | 128,000 | `https://nano-gpt.com/api/v1` · `unsloth/gemma-3-27b-it` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Hugging Face、OpenRouter、Amazon Bedrock。

## FAQ

**Gemma 3 27B IT 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.08、输出 $0.16，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1。共 7 家服务商参与排名。

**如何调用最便宜服务商的 Gemma 3 27B IT？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id google/gemma-3-27b-it，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Gemma 3 27B IT 哪家最便宜？**

截至 2026-12-08，Nebius：每百万 token 输入 $0.1、输出 $0.3、缓存读取 $0.04，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.078。共 7 家服务商参与排名。

**输出较长时，Gemma 3 27B IT 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.08、输出 $0.16，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.132。共 7 家服务商参与排名。

**Gemma 3 27B IT 的上下文窗口有多大？**

7 家服务商标注的上下文窗口从 110,000 到 131,072 token 不等，具体见表格。

**Gemma 3 27B IT 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=gemma-3-27b-it&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/gemma-3-27b-it/ · This page as JSON: https://savingrabbit.com/prices/gemma-3-27b-it.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
