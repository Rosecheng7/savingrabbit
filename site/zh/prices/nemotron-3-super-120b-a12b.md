# Nemotron 3 Super 120B A12B API 价格：8 家服务商对比

截至 2026-12-08，Nemotron 3 Super 120B A12B 的最低标价为每百万输入/输出 token $0.05/$0.25，由 NanoGPT 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `nvidia/nemotron-3-super-120b-a12b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NanoGPT (最低价) | $0.05 | $0.25 | $0.025 | $0.1 | $0.0525 | $0.18 | 262,144 | `https://nano-gpt.com/api/v1` · `nvidia/nemotron-3-super-120b-a12b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 2 | DeepInfra | $0.075 | $0.4 | — | $0.1563 | — | $0.2863 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.075 | $0.4 | — | $0.1563 | — | $0.2863 | 262,144 | `https://router.huggingface.co/v1` · `nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-FP8` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.075 | $0.4 | — | $0.1563 | — | $0.2863 | 262,144 | `https://openrouter.ai/api/v1` · `nvidia/nemotron-3-super-120b-a12b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Requesty | $0.1 | $0.5 | — | $0.2 | — | $0.36 | 262,144 | `https://router.requesty.ai/v1` · `nvidia-nemotron-3-super-120b-a12b` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Amazon Bedrock | $0.15 | $0.65 | — | $0.275 | — | $0.475 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.15 | $0.65 | — | $0.275 | — | $0.475 | 256,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | Nebius | $0.3 | $0.9 | $0.06 | $0.45 | $0.192 | $0.69 | 262,144 | `https://api.tokenfactory.nebius.com/v1` · `nvidia/nemotron-3-super-120b-a12b` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Hugging Face、OpenRouter、Requesty、Amazon Bedrock、Vercel AI Gateway。

## FAQ

**Nemotron 3 Super 120B A12B 哪家服务商最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.05、输出 $0.25、缓存读取 $0.025，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1。共 8 家服务商参与排名。

**如何调用最便宜服务商的 Nemotron 3 Super 120B A12B？**

NanoGPT 支持 OpenAI 兼容请求：base URL https://nano-gpt.com/api/v1，模型 id nvidia/nemotron-3-super-120b-a12b，API key 放在 NANO_GPT_API_KEY（来源：https://docs.nano-gpt.com）。

**在使用提示缓存的编程 agent 场景下，Nemotron 3 Super 120B A12B 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.05、输出 $0.25、缓存读取 $0.025，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0525。共 8 家服务商参与排名。

**输出较长时，Nemotron 3 Super 120B A12B 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.05、输出 $0.25、缓存读取 $0.025，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.18。共 8 家服务商参与排名。

**Nemotron 3 Super 120B A12B 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 256,000 到 262,144 token 不等，具体见表格。

**Nemotron 3 Super 120B A12B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=nemotron-3-super-120b-a12b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/nemotron-3-super-120b-a12b/ · This page as JSON: https://savingrabbit.com/prices/nemotron-3-super-120b-a12b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
