# DeepSeek V4 Flash Vision Exp API 价格：8 家服务商对比

截至 2026-12-08，DeepSeek V4 Flash Vision Exp 的最低标价为每百万输入/输出 token $0.15/$0.6，由 AI/ML API 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `deepseek/deepseek-v4-flash-vision-exp`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | AI/ML API (最低价) | $0.15 | $0.6 | $0.003 | $0.2625 | $0.0921 | $0.4425 | 1,048,576 | `https://api.aimlapi.com/v1` · `deepseek/deepseek-v4-flash-vision-exp` · `AIMLAPI_API_KEY` | [models.dev](https://docs.aimlapi.com) | 2026-12-08 |
| 2 | DeepInfra | $0.2156 | $0.6468 | $0.00686 | $0.3234 | $0.1126 | $0.4959 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.2156 | $0.6468 | $0.00686 | $0.3234 | $0.1126 | $0.4959 | 1,048,576 | `https://router.huggingface.co/v1` · `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.2156 | $0.6468 | $0.00686 | $0.3234 | $0.1126 | $0.4959 | 1,048,576 | `https://openrouter.ai/api/v1` · `deepseek/deepseek-v4-flash-vision-exp` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Vercel AI Gateway | $0.2156 | $0.6468 | $0.0068 | $0.3234 | $0.1126 | $0.4959 | 1,048,576 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 6 | NanoGPT | $0.238238 | $0.714714 | $0.00686 | $0.3574 | $0.1239 | $0.5479 | 1,048,576 | `https://nano-gpt.com/api/v1` · `deepseek/deepseek-v4-flash-vision-exp` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 7 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/deepseek-deepseek-v4-flash-vision-exp) | $0.3 | $1.2 | $0.007 | $0.525 | $0.1849 | $0.885 | 1,048,576 | `https://api.blockrun.ai/v1` · `deepseek/deepseek-v4-flash-vision-exp` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 8 | SiliconFlow | $0.44 | $1.32 | $0.028 | $0.66 | $0.2396 | $1.012 | 1,000,000 | `https://api.siliconflow.com/v1` · `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**DeepSeek V4 Flash Vision Exp 哪家服务商最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.15、输出 $0.6、缓存读取 $0.003，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.2625。共 8 家服务商参与排名。

**如何调用最便宜服务商的 DeepSeek V4 Flash Vision Exp？**

AI/ML API 支持 OpenAI 兼容请求：base URL https://api.aimlapi.com/v1，模型 id deepseek/deepseek-v4-flash-vision-exp，API key 放在 AIMLAPI_API_KEY（来源：https://docs.aimlapi.com）。

**在使用提示缓存的编程 agent 场景下，DeepSeek V4 Flash Vision Exp 哪家最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.15、输出 $0.6、缓存读取 $0.003，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.0921。共 8 家服务商参与排名。

**输出较长时，DeepSeek V4 Flash Vision Exp 哪家最便宜？**

截至 2026-12-08，AI/ML API：每百万 token 输入 $0.15、输出 $0.6、缓存读取 $0.003，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.4425。共 8 家服务商参与排名。

**DeepSeek V4 Flash Vision Exp 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 1,000,000 到 1,048,576 token 不等，具体见表格。

**DeepSeek V4 Flash Vision Exp 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=deepseek-v4-flash-vision-exp&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/deepseek-v4-flash-vision-exp/ · This page as JSON: https://savingrabbit.com/prices/deepseek-v4-flash-vision-exp.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
