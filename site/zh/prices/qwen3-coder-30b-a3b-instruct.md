# Qwen3-Coder 30B-A3B Instruct API 价格：6 家服务商对比

截至 2026-12-08，Qwen3-Coder 30B-A3B Instruct 的最低标价为每百万输入/输出 token $0.07/$0.28，由 OpenRouter和SiliconFlow 提供；共 6 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3-coder-30b-a3b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenRouter (最低价) | $0.07 | $0.28 | — | $0.1225 | — | $0.2065 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-coder-30b-a3b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 1 | SiliconFlow (最低价) | $0.07 | $0.28 | — | $0.1225 | — | $0.2065 | 262,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-Coder-30B-A3B-Instruct` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 3 | NanoGPT | $0.1 | $0.4 | $0.05 | $0.175 | $0.095 | $0.295 | 128,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-coder-30b-a3b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Amazon Bedrock | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 4 | Hugging Face | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-Coder-30B-A3B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 4 | Vercel AI Gateway | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：OpenRouter、SiliconFlow、Amazon Bedrock、Hugging Face、Vercel AI Gateway。

## FAQ

**Qwen3-Coder 30B-A3B Instruct 哪家服务商最便宜？**

截至 2026-12-08，OpenRouter和SiliconFlow：每百万 token 输入 $0.07、输出 $0.28，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1225。共 6 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3-Coder 30B-A3B Instruct？**

OpenRouter 支持 OpenAI 兼容请求：base URL https://openrouter.ai/api/v1，模型 id qwen/qwen3-coder-30b-a3b-instruct，API key 放在 OPENROUTER_API_KEY（来源：https://openrouter.ai/docs/quickstart#using-the-openai-sdk）。

**在使用提示缓存的编程 agent 场景下，Qwen3-Coder 30B-A3B Instruct 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.1、输出 $0.4、缓存读取 $0.05，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.095。共 6 家服务商参与排名。

**输出较长时，Qwen3-Coder 30B-A3B Instruct 哪家最便宜？**

截至 2026-12-08，OpenRouter和SiliconFlow：每百万 token 输入 $0.07、输出 $0.28，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.2065。共 6 家服务商参与排名。

**Qwen3-Coder 30B-A3B Instruct 的上下文窗口有多大？**

6 家服务商标注的上下文窗口从 128,000 到 262,144 token 不等，具体见表格。

**Qwen3-Coder 30B-A3B Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-coder-30b-a3b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3-coder-30b-a3b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-coder-30b-a3b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
