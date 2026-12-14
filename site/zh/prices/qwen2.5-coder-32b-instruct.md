# Qwen2.5-Coder-32B-Instruct API 价格：3 家服务商对比

截至 2026-12-08，Qwen2.5-Coder-32B-Instruct 的最低标价为每百万输入/输出 token $0.2006/$0.2006，由 NanoGPT 提供；共 3 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen2.5-coder-32b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (最低价) | $0.2006 | $0.2006 | $0.1003 | $0.2006 | $0.1304 | $0.2006 | 32,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen2.5-coder-32b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | Hugging Face | $0.66 | $1 | — | $0.745 | — | $0.881 | 32,768 | `https://router.huggingface.co/v1` · `Qwen/Qwen2.5-Coder-32B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.66 | $1 | — | $0.745 | — | $0.881 | 32,768 | `https://openrouter.ai/api/v1` · `qwen/qwen-2.5-coder-32b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Hugging Face、OpenRouter。

## FAQ

**Qwen2.5-Coder-32B-Instruct 哪家服务商最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.2006、输出 $0.2006、缓存读取 $0.1003，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.2006。共 3 家服务商参与排名。

**如何调用最便宜服务商的 Qwen2.5-Coder-32B-Instruct？**

NanoGPT 支持 OpenAI 兼容请求：base URL https://nano-gpt.com/api/v1，模型 id qwen/qwen2.5-coder-32b-instruct，API key 放在 NANO_GPT_API_KEY（来源：https://docs.nano-gpt.com）。

**在使用提示缓存的编程 agent 场景下，Qwen2.5-Coder-32B-Instruct 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.2006、输出 $0.2006、缓存读取 $0.1003，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.1304。共 3 家服务商参与排名。

**输出较长时，Qwen2.5-Coder-32B-Instruct 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.2006、输出 $0.2006、缓存读取 $0.1003，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.2006。共 3 家服务商参与排名。

**Qwen2.5-Coder-32B-Instruct 的上下文窗口有多大？**

3 家服务商标注的上下文窗口从 32,000 到 32,768 token 不等，具体见表格。

**Qwen2.5-Coder-32B-Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen2.5-coder-32b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen2.5-coder-32b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen2.5-coder-32b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
