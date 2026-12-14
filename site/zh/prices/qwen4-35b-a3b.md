# Qwen4 35B-A3B API 价格：7 家服务商对比

截至 2026-12-08，Qwen4 35B-A3B 的最低标价为每百万输入/输出 token $0.0225/$0.15，由 NanoGPT 提供；共 7 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen4-35b-a3b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (最低价) | $0.0225 | $0.15 | $0.01 | $0.0544 | $0.0265 | $0.1054 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen4-35b-a3b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | Hugging Face | $0.04 | $0.3 | — | $0.105 | — | $0.209 | 1,048,576 | `https://router.huggingface.co/v1` · `Qwen/Qwen4-35B-A3B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | Novita AI | $0.057 | $0.339 | $0.02 | $0.1275 | $0.0593 | $0.2403 | 1,000,000 | `https://api.novita.ai/openai` · `qwen/qwen4-35b-a3b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 4 | Alibaba Cloud (China) (中国区) | $0.059939 | $0.359633 | $0.002997 | $0.1349 | $0.05 | $0.2547 | 1,000,000 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen4-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | Alibaba Cloud | $0.06 | $0.36 | $0.003 | $0.135 | $0.0501 | $0.255 | 1,000,000 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen4-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | OpenRouter | $0.06 | $0.36 | $0.003 | $0.135 | $0.0501 | $0.255 | 1,048,576 | `https://openrouter.ai/api/v1` · `qwen/qwen4-35b-a3b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.06 | $0.36 | $0.003 | $0.135 | $0.0501 | $0.255 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Hugging Face。

## FAQ

**Qwen4 35B-A3B 哪家服务商最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.0225、输出 $0.15、缓存读取 $0.01，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.0544。共 7 家服务商参与排名。

**如何调用最便宜服务商的 Qwen4 35B-A3B？**

NanoGPT 支持 OpenAI 兼容请求：base URL https://nano-gpt.com/api/v1，模型 id qwen/qwen4-35b-a3b，API key 放在 NANO_GPT_API_KEY（来源：https://docs.nano-gpt.com）。

**在使用提示缓存的编程 agent 场景下，Qwen4 35B-A3B 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.0225、输出 $0.15、缓存读取 $0.01，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0265。共 7 家服务商参与排名。

**输出较长时，Qwen4 35B-A3B 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.0225、输出 $0.15、缓存读取 $0.01，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.1054。共 7 家服务商参与排名。

**Qwen4 35B-A3B 的上下文窗口有多大？**

7 家服务商标注的上下文窗口从 262,144 到 1,048,576 token 不等，具体见表格。

**Qwen4 35B-A3B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen4-35b-a3b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen4-35b-a3b/ · This page as JSON: https://savingrabbit.com/prices/qwen4-35b-a3b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
