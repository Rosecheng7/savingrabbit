# Qwen3 VL 235B A22B Instruct API 价格：5 家服务商对比

截至 2026-12-08，Qwen3 VL 235B A22B Instruct 的最低标价为每百万输入/输出 token $0.2/$0.88，由 DeepInfra和Hugging Face 提供；共 5 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3-vl-235b-a22b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.2 | $0.88 | $0.11 | $0.37 | $0.205 | $0.642 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.2 | $0.88 | $0.11 | $0.37 | $0.205 | $0.642 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-VL-235B-A22B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | OpenRouter | $0.21 | $1.9 | $0.1 | $0.6325 | $0.302 | $1.3085 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-vl-235b-a22b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | NanoGPT | $0.3 | $1.9 | $0.15 | $0.7 | $0.355 | $1.34 | 131,072 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-vl-235b-a22b-instruct` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 5 | Amazon Bedrock | $0.53 | $2.66 | — | $1.0625 | — | $1.9145 | 262,144 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Amazon Bedrock。

## FAQ

**Qwen3 VL 235B A22B Instruct 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra和Hugging Face：每百万 token 输入 $0.2、输出 $0.88、缓存读取 $0.11，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.37。共 5 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3 VL 235B A22B Instruct？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id Qwen/Qwen3-VL-235B-A22B-Instruct，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Qwen3 VL 235B A22B Instruct 哪家最便宜？**

截至 2026-12-08，DeepInfra和Hugging Face：每百万 token 输入 $0.2、输出 $0.88、缓存读取 $0.11，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.205。共 5 家服务商参与排名。

**输出较长时，Qwen3 VL 235B A22B Instruct 哪家最便宜？**

截至 2026-12-08，DeepInfra和Hugging Face：每百万 token 输入 $0.2、输出 $0.88、缓存读取 $0.11，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.642。共 5 家服务商参与排名。

**Qwen3 VL 235B A22B Instruct 的上下文窗口有多大？**

5 家服务商标注的上下文窗口从 131,072 到 262,144 token 不等，具体见表格。

**Qwen3 VL 235B A22B Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-vl-235b-a22b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3-vl-235b-a22b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-vl-235b-a22b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
