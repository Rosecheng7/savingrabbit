# Nemotron 3.5 Super VL 120B A12B API 价格：8 家服务商对比

截至 2026-12-08，Nemotron 3.5 Super VL 120B A12B 的最低标价为每百万输入/输出 token $0.1/$0.4，由 Hugging Face 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `nvidia/nemotron-3.5-super-vl-120b-a12b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.1 | $0.4 | $0.08 | $0.175 | $0.116 | $0.295 | 1,048,576 | `https://router.huggingface.co/v1` · `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.15 | $0.47 | $0.02 | $0.23 | $0.091 | $0.358 | 1,048,576 | `https://openrouter.ai/api/v1` · `nvidia/nemotron-3.5-super-vl` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $0.15 | $0.5 | $0.02 | $0.2375 | $0.094 | $0.3775 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | NanoGPT | $0.15 | $0.5 | $0.02 | $0.2375 | $0.094 | $0.3775 | 262,144 | `https://nano-gpt.com/api/v1` · `nvidia/nemotron-3.5-super-vl` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | Together AI | $0.15 | $0.5 | $0.02 | $0.2375 | $0.094 | $0.3775 | 262,144 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 6 | Baseten | $0.2 | $0.5 | $0.04 | $0.275 | $0.118 | $0.395 | 1,048,576 | `https://inference.baseten.co/v1` · `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.2 | $0.5 | $0.04 | $0.275 | $0.118 | $0.395 | 1,048,576 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 8 | Nebius | $0.3 | $0.9 | $0.06 | $0.45 | $0.192 | $0.69 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `nvidia/Nemotron-3.5-Super-VL` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |

标注“免费”的行是 $0 的免费额度。它们是真实的标价，但不和付费行一起排名。全部免费额度：免费开源模型 API（英文）。

- **NVIDIA** (免费) · `nvidia/nemotron-3.5-super-vl-120b-a12b` · 上下文 1,048,576 · `https://integrate.api.nvidia.com/v1` · `nvidia/nemotron-3.5-super-vl-120b-a12b` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/
- **OpenRouter** (免费) · `nvidia/nemotron-3.5-super-vl:free` · 上下文 1,000,000 · `https://openrouter.ai/api/v1` · `nvidia/nemotron-3.5-super-vl:free` · `OPENROUTER_API_KEY` · https://openrouter.ai/models

https://savingrabbit.com/prices/free/

## FAQ

**Nemotron 3.5 Super VL 120B A12B 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.1、输出 $0.4、缓存读取 $0.08，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.175。共 8 家服务商参与排名。

**如何调用最便宜服务商的 Nemotron 3.5 Super VL 120B A12B？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Nemotron 3.5 Super VL 120B A12B 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.15、输出 $0.47、缓存读取 $0.02，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.091。共 8 家服务商参与排名。

**输出较长时，Nemotron 3.5 Super VL 120B A12B 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.1、输出 $0.4、缓存读取 $0.08，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.295。共 8 家服务商参与排名。

**Nemotron 3.5 Super VL 120B A12B 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 262,144 到 1,048,576 token 不等，具体见表格。

**Nemotron 3.5 Super VL 120B A12B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=nemotron-3.5-super-vl-120b-a12b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/nemotron-3.5-super-vl-120b-a12b/ · This page as JSON: https://savingrabbit.com/prices/nemotron-3.5-super-vl-120b-a12b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
