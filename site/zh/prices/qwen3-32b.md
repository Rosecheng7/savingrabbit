# Qwen3 32B API 价格：8 家服务商对比

截至 2026-12-08，Qwen3 32B 的最低标价为每百万输入/输出 token $0.08/$0.28，由 DeepInfra、Hugging Face、NanoGPT和OpenRouter 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3-32b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.08 | $0.28 | — | $0.13 | — | $0.21 | 40,960 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.08 | $0.28 | — | $0.13 | — | $0.21 | 40,960 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-32B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | NanoGPT (最低价) | $0.08 | $0.28 | $0.08 | $0.13 | $0.1 | $0.21 | 41,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-32b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.08 | $0.28 | — | $0.13 | — | $0.21 | 131,072 | `https://openrouter.ai/api/v1` · `qwen/qwen3-32b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | SiliconFlow | $0.14 | $0.57 | — | $0.2475 | — | $0.4195 | 131,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-32B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | SiliconFlow (China) (中国区) | $0.14944748 | $0.59778991 | — | $0.2615 | — | $0.4409 | 131,000 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3-32B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 7 | Amazon Bedrock | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 32,768 | — | [models.dev](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 128,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Hugging Face、OpenRouter、SiliconFlow、SiliconFlow (China)、Amazon Bedrock、Vercel AI Gateway。

## FAQ

**Qwen3 32B 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.08、输出 $0.28，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.13。共 8 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3 32B？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id Qwen/Qwen3-32B，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Qwen3 32B 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.08、输出 $0.28、缓存读取 $0.08，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.1。共 8 家服务商参与排名。

**输出较长时，Qwen3 32B 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face、NanoGPT和OpenRouter：每百万 token 输入 $0.08、输出 $0.28，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.21。共 8 家服务商参与排名。

**Qwen3 32B 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 32,768 到 131,072 token 不等，具体见表格。

**Qwen3 32B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-32b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3-32b/ · This page as JSON: https://savingrabbit.com/prices/qwen3-32b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
