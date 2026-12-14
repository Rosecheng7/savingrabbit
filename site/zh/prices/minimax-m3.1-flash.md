# MiniMax-M3.1-Flash API 价格：12 家服务商对比

截至 2026-12-08，MiniMax-M3.1-Flash 的最低标价为每百万输入/输出 token $0.075/$0.3，由 OpenRouter 提供；共 12 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `minimax/MiniMax-M3.1-Flash`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenRouter (最低价) | $0.075 | $0.3 | $0.0075 | $0.1313 | $0.0503 | $0.2213 | 1,048,576 | `https://openrouter.ai/api/v1` · `minimax/minimax-m3.1-flash` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Hugging Face | $0.13125 | $0.525 | $0.013125 | $0.2297 | $0.0879 | $0.3872 | 1,048,576 | `https://router.huggingface.co/v1` · `MiniMaxAI/MiniMax-M3.1-Flash` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 3 | MiniMax (China) (中国区) | $0.1494 | $0.5976 | $0.0149 | $0.2615 | $0.1001 | $0.4407 | 1,000,000 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |
| 4 | Alibaba Cloud (China) (中国区) | $0.149813 | $0.599252 | $0.014981 | $0.2622 | $0.1004 | $0.4419 | 1,000,000 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `MiniMax/MiniMax-M3.1-Flash` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | Fireworks AI | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/minimax-m3p1-flash` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 5 | MiniMax | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,000,000 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 5 | NanoGPT | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,048,576 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m3.1-flash` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 5 | Nebius | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `MiniMaxAI/MiniMax-M3.1-Flash` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 5 | Novita AI | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,000,000 | `https://api.novita.ai/openai` · `minimax/minimax-m3.1-flash` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Together AI | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $0.15 | $0.6 | $0.015 | $0.2625 | $0.1005 | $0.4425 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 12 | Requesty | $0.3 | $1.2 | $0.07 | $0.525 | $0.229 | $0.885 | 1,048,576 | `https://router.requesty.ai/v1` · `minimax-m3.1-flash` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |

标注“免费”的行是 $0 的免费额度。它们是真实的标价，但不和付费行一起排名。全部免费额度：免费开源模型 API（英文）。

- **BlockRun** (免费) · `nvidia/minimax-m3.1-flash` · 上下文 1,048,576 · No key, no wallet. Capacity is shared: when the model is busy, another free model answers and the response's model field names it. · `https://blockrun.ai/api/v1` · `nvidia/minimax-m3.1-flash` · 无需 key · https://api.blockrun.ai/v1/models · curl: `curl https://blockrun.ai/api/v1/chat/completions -H "Content-Type: application/json" -d '{"model": "nvidia/minimax-m3.1-flash", "messages": [{"role": "user", "content": "Hello"}]}'`
- **NVIDIA** (免费) · `minimaxai/minimax-m3.1-flash` · 上下文 262,144 · `https://integrate.api.nvidia.com/v1` · `minimaxai/minimax-m3.1-flash` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/

https://savingrabbit.com/prices/free/

## FAQ

**MiniMax-M3.1-Flash 哪家服务商最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.075、输出 $0.3、缓存读取 $0.0075，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1313。共 12 家服务商参与排名。

**如何调用最便宜服务商的 MiniMax-M3.1-Flash？**

OpenRouter 支持 OpenAI 兼容请求：base URL https://openrouter.ai/api/v1，模型 id minimax/minimax-m3.1-flash，API key 放在 OPENROUTER_API_KEY（来源：https://openrouter.ai/docs/quickstart#using-the-openai-sdk）。

**在使用提示缓存的编程 agent 场景下，MiniMax-M3.1-Flash 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.075、输出 $0.3、缓存读取 $0.0075，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0503。共 12 家服务商参与排名。

**输出较长时，MiniMax-M3.1-Flash 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.075、输出 $0.3、缓存读取 $0.0075，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.2213。共 12 家服务商参与排名。

**MiniMax-M3.1-Flash 的上下文窗口有多大？**

12 家服务商标注的上下文窗口从 1,000,000 到 1,048,576 token 不等，具体见表格。

**MiniMax-M3.1-Flash 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m3.1-flash&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/minimax-m3.1-flash/ · This page as JSON: https://savingrabbit.com/prices/minimax-m3.1-flash.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
