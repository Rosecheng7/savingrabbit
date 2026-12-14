# Qwen3 235B-A22B Instruct 2507 API 价格：5 家服务商对比

截至 2026-12-08，Qwen3 235B-A22B Instruct 2507 的最低标价为每百万输入/输出 token $0.09/$0.55，由 DeepInfra和Hugging Face 提供；共 5 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3-235b-a22b-instruct-2507`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.09 | $0.55 | — | $0.205 | — | $0.389 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.09 | $0.55 | — | $0.205 | — | $0.389 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-235B-A22B-Instruct-2507` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | NanoGPT | $0.09495 | $0.58025 | $0.047475 | $0.2163 | $0.1102 | $0.4104 | 262,144 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-235b-a22b-instruct-2507` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | OpenRouter | $0.14 | $0.8 | $0.05 | $0.305 | $0.143 | $0.569 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-235b-a22b-2507` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Amazon Bedrock | $0.22 | $0.88 | — | $0.385 | — | $0.649 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Hugging Face、Amazon Bedrock。

## FAQ

**Qwen3 235B-A22B Instruct 2507 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra和Hugging Face：每百万 token 输入 $0.09、输出 $0.55，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.205。共 5 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3 235B-A22B Instruct 2507？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id Qwen/Qwen3-235B-A22B-Instruct-2507，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Qwen3 235B-A22B Instruct 2507 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.09495、输出 $0.58025、缓存读取 $0.047475，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.1102。共 5 家服务商参与排名。

**输出较长时，Qwen3 235B-A22B Instruct 2507 哪家最便宜？**

截至 2026-12-08，DeepInfra和Hugging Face：每百万 token 输入 $0.09、输出 $0.55，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.389。共 5 家服务商参与排名。

**Qwen3 235B-A22B Instruct 2507 的上下文窗口有多大？**

全部 5 家服务商标注为 262,144 token。

**Qwen3 235B-A22B Instruct 2507 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-235b-a22b-instruct-2507&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3-235b-a22b-instruct-2507/ · This page as JSON: https://savingrabbit.com/prices/qwen3-235b-a22b-instruct-2507.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
