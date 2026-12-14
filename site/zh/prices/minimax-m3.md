# MiniMax-M3 API 价格：14 家服务商对比

截至 2026-12-08，MiniMax-M3 的最低标价为每百万输入/输出 token $0.23/$0.96，由 Hugging Face 提供；共 14 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `minimax/MiniMax-M3`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.23 | $0.96 | $0.05 | $0.4125 | $0.177 | $0.7045 | 1,048,576 | `https://router.huggingface.co/v1` · `MiniMaxAI/MiniMax-M3` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | DeepInfra | $0.28 | $1.1 | $0.056 | $0.485 | $0.2052 | $0.813 | 524,288 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/minimax-minimax-m3) | $0.3 | $1.2 | — | $0.525 | — | $0.885 | 1,048,576 | `https://api.blockrun.ai/v1` · `minimax/minimax-m3` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 3 | Fireworks AI | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 512,000 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/minimax-m3` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 3 | MiniMax | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,000,000 | — | [models.dev](https://platform.minimax.io/docs/guides/quickstart) | 2026-12-08 |
| 3 | NanoGPT | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 512,000 | `https://nano-gpt.com/api/v1` · `minimax/minimax-m3` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 3 | Nebius | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `MiniMaxAI/MiniMax-M3` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 3 | Novita AI | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,000,000 | `https://api.novita.ai/openai` · `minimax/minimax-m3` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 3 | OpenRouter | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,048,576 | `https://openrouter.ai/api/v1` · `minimax/minimax-m3` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | Requesty | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 512,000 | `https://router.requesty.ai/v1` · `minimax-m3` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 3 | SiliconFlow | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,048,576 | `https://api.siliconflow.com/v1` · `MiniMaxAI/MiniMax-M3` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 3 | Vercel AI Gateway | $0.3 | $1.2 | $0.06 | $0.525 | $0.222 | $0.885 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 13 | MiniMax (China) (中国区) | $0.3137 | $1.2549 | $0.0627 | $0.549 | $0.2321 | $0.9255 | 1,000,000 | — | [models.dev](https://platform.minimax.cn/docs/guides/quickstart-preparation) | 2026-12-08 |
| 14 | Alibaba Cloud (China) (中国区) | $0.314607 | $1.258428 | $0.062921 | $0.5506 | $0.2328 | $0.9281 | 1,048,576 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `MiniMax/MiniMax-M3` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：BlockRun。

## FAQ

**MiniMax-M3 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.23、输出 $0.96、缓存读取 $0.05，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.4125。共 14 家服务商参与排名。

**如何调用最便宜服务商的 MiniMax-M3？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id MiniMaxAI/MiniMax-M3，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，MiniMax-M3 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.23、输出 $0.96、缓存读取 $0.05，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.177。共 14 家服务商参与排名。

**输出较长时，MiniMax-M3 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.23、输出 $0.96、缓存读取 $0.05，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.7045。共 14 家服务商参与排名。

**MiniMax-M3 的上下文窗口有多大？**

14 家服务商标注的上下文窗口从 512,000 到 1,048,576 token 不等，具体见表格。

**MiniMax-M3 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=minimax-m3&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/minimax-m3/ · This page as JSON: https://savingrabbit.com/prices/minimax-m3.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
