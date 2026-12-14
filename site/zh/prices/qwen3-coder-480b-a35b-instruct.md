# Qwen3-Coder 480B-A35B Instruct API 价格：6 家服务商对比

截至 2026-12-08，Qwen3-Coder 480B-A35B Instruct 的最低标价为每百万输入/输出 token $0.25/$1，由 SiliconFlow 提供；共 6 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3-coder-480b-a35b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (最低价) | $0.25 | $1 | — | $0.4375 | — | $0.7375 | 262,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-Coder-480B-A35B-Instruct` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | DeepInfra | $0.3 | $1 | $0.1 | $0.475 | $0.23 | $0.755 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.3 | $1 | $0.1 | $0.475 | $0.23 | $0.755 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-Coder-480B-A35B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | NanoGPT | $0.3 | $1 | $0.1 | $0.475 | $0.23 | $0.755 | 262,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-coder` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | OpenRouter | $0.3 | $1 | $0.1 | $0.475 | $0.23 | $0.755 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-coder` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.45 | $1.8 | — | $0.7875 | — | $1.3275 | 131,072 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：SiliconFlow、Amazon Bedrock。

## FAQ

**Qwen3-Coder 480B-A35B Instruct 哪家服务商最便宜？**

截至 2026-12-08，SiliconFlow：每百万 token 输入 $0.25、输出 $1，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.4375。共 6 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3-Coder 480B-A35B Instruct？**

SiliconFlow 支持 OpenAI 兼容请求：base URL https://api.siliconflow.com/v1，模型 id Qwen/Qwen3-Coder-480B-A35B-Instruct，API key 放在 SILICONFLOW_API_KEY（来源：https://cloud.siliconflow.com/models）。

**在使用提示缓存的编程 agent 场景下，Qwen3-Coder 480B-A35B Instruct 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.3、输出 $1、缓存读取 $0.1，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.23。共 6 家服务商参与排名。

**输出较长时，Qwen3-Coder 480B-A35B Instruct 哪家最便宜？**

截至 2026-12-08，SiliconFlow：每百万 token 输入 $0.25、输出 $1，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.7375。共 6 家服务商参与排名。

**Qwen3-Coder 480B-A35B Instruct 的上下文窗口有多大？**

6 家服务商标注的上下文窗口从 131,072 到 262,144 token 不等，具体见表格。

**Qwen3-Coder 480B-A35B Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-coder-480b-a35b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3-coder-480b-a35b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-coder-480b-a35b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
