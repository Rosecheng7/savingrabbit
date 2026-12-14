# Nemotron 3 Ultra 550B A55B API 价格：10 家服务商对比

截至 2026-12-08，Nemotron 3 Ultra 550B A55B 的最低标价为每百万输入/输出 token $0.25/$2，由 OpenRouter 提供；共 10 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `nvidia/nemotron-3-ultra-550b-a55b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenRouter (最低价) | $0.25 | $2 | $0.1 | $0.6875 | $0.32 | $1.3875 | 262,144 | `https://openrouter.ai/api/v1` · `nvidia/nemotron-3-ultra-550b-a55b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | DeepInfra | $0.5 | $2.2 | $0.1 | $0.925 | $0.39 | $1.605 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.5 | $2.2 | $0.1 | $0.925 | $0.39 | $1.605 | 262,144 | `https://router.huggingface.co/v1` · `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 4 | NanoGPT | $0.5 | $2.5 | $0.15 | $1 | $0.455 | $1.8 | 512,288 | `https://nano-gpt.com/api/v1` · `nvidia/nemotron-3-ultra-550b-a55b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Requesty | $0.5 | $2.5 | — | $1 | — | $1.8 | 262,144 | `https://router.requesty.ai/v1` · `nvidia-nemotron-3-ultra` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Baseten | $0.6 | $2.4 | $0.12 | $1.05 | $0.444 | $1.77 | 202,800 | `https://inference.baseten.co/v1` · `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 6 | Fireworks AI | $0.6 | $2.4 | $0.12 | $1.05 | $0.444 | $1.77 | 262,144 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/nemotron-3-ultra-nvfp4` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.6 | $2.4 | $0.12 | $1.05 | $0.444 | $1.77 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 9 | Azure | $0.66 | $2.64 | $0.13 | $1.155 | $0.487 | $1.947 | 262,144 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 10 | Nebius | $1 | $3 | $0.12 | $1.5 | $0.584 | $2.3 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `nvidia/Nemotron-3-Ultra-550b-a55b` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Requesty。

标注“免费”的行是 $0 的免费额度。它们是真实的标价，但不和付费行一起排名。全部免费额度：免费开源模型 API（英文）。

- **BlockRun** (免费) · `nvidia/nemotron-3-ultra-550b` · 上下文 1,000,000 · No key, no wallet. Capacity is shared: when the model is busy, another free model answers and the response's model field names it. · `https://blockrun.ai/api/v1` · `nvidia/nemotron-3-ultra-550b` · 无需 key · https://api.blockrun.ai/v1/models · curl: `curl https://blockrun.ai/api/v1/chat/completions -H "Content-Type: application/json" -d '{"model": "nvidia/nemotron-3-ultra-550b", "messages": [{"role": "user", "content": "Hello"}]}'`
- **NVIDIA** (免费) · `nvidia/nemotron-3-ultra-550b-a55b` · 上下文 1,000,000 · `https://integrate.api.nvidia.com/v1` · `nvidia/nemotron-3-ultra-550b-a55b` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/
- **OpenRouter** (免费) · `nvidia/nemotron-3-ultra-550b-a55b:free` · 上下文 1,000,000 · `https://openrouter.ai/api/v1` · `nvidia/nemotron-3-ultra-550b-a55b:free` · `OPENROUTER_API_KEY` · https://openrouter.ai/models
- **Requesty** (免费) · `nemotron-3-ultra-550b-a55b` · 上下文 1,048,576 · `https://router.requesty.ai/v1` · `nemotron-3-ultra-550b-a55b` · `REQUESTY_API_KEY` · https://requesty.ai/solution/llm-routing/models

https://savingrabbit.com/prices/free/

## FAQ

**Nemotron 3 Ultra 550B A55B 哪家服务商最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.25、输出 $2、缓存读取 $0.1，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.6875。共 10 家服务商参与排名。

**如何调用最便宜服务商的 Nemotron 3 Ultra 550B A55B？**

OpenRouter 支持 OpenAI 兼容请求：base URL https://openrouter.ai/api/v1，模型 id nvidia/nemotron-3-ultra-550b-a55b，API key 放在 OPENROUTER_API_KEY（来源：https://openrouter.ai/docs/quickstart#using-the-openai-sdk）。

**在使用提示缓存的编程 agent 场景下，Nemotron 3 Ultra 550B A55B 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.25、输出 $2、缓存读取 $0.1，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.32。共 10 家服务商参与排名。

**输出较长时，Nemotron 3 Ultra 550B A55B 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.25、输出 $2、缓存读取 $0.1，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.3875。共 10 家服务商参与排名。

**Nemotron 3 Ultra 550B A55B 的上下文窗口有多大？**

10 家服务商标注的上下文窗口从 202,800 到 1,048,576 token 不等，具体见表格。

**Nemotron 3 Ultra 550B A55B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=nemotron-3-ultra-550b-a55b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/nemotron-3-ultra-550b-a55b/ · This page as JSON: https://savingrabbit.com/prices/nemotron-3-ultra-550b-a55b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
