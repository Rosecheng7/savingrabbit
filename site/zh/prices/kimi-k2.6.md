# Kimi K2.6 API 价格：12 家服务商对比

截至 2026-12-08，Kimi K2.6 的最低标价为每百万输入/输出 token $0.57/$2.4，由 Hugging Face 提供；共 12 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `moonshotai/kimi-k2.6`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.57 | $2.4 | $0.114 | $1.0275 | $0.4338 | $1.7595 | 262,144 | `https://router.huggingface.co/v1` · `moonshotai/Kimi-K2.6` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | SiliconFlow | $0.77 | $3.4 | $0.14 | $1.4275 | $0.592 | $2.4795 | 262,000 | `https://api.siliconflow.com/v1` · `moonshotai/Kimi-K2.6` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 3 | DeepInfra | $0.75 | $3.5 | $0.15 | $1.4375 | $0.605 | $2.5375 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | Novita AI | $0.8 | $3.4 | $0.16 | $1.45 | $0.612 | $2.49 | 262,144 | `https://api.novita.ai/openai` · `moonshotai/kimi-k2.6` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Alibaba Cloud (China) (中国区) | $0.929 | $3.858 | $0.1858 | $1.6613 | $0.7017 | $2.8329 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `kimi-k2.6` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 6 | Azure | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,144 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |
| 6 | Moonshot AI | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,144 | `https://api.moonshot.ai/v1` · `kimi-k2.6` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.ai/docs/api/chat) | 2026-12-08 |
| 6 | OpenRouter | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,144 | `https://openrouter.ai/api/v1` · `moonshotai/kimi-k2.6` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 6 | Requesty | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,144 | `https://router.requesty.ai/v1` · `kimi-k2.6` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 6 | Vercel AI Gateway | $0.95 | $4 | $0.16 | $1.7125 | $0.702 | $2.9325 | 262,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 11 | Moonshot AI (China) (中国区) | $0.9711 | $4.0337 | $0.1643 | $1.7368 | $0.7126 | $2.9618 | 262,144 | `https://api.moonshot.cn/v1` · `kimi-k2.6` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.com/docs/api/chat) | 2026-12-08 |
| 12 | SiliconFlow (China) (中国区) | $0.97140861 | $4.0350819 | $0.16439223 | $1.7373 | $0.7129 | $2.9628 | 262,000 | `https://api.siliconflow.cn/v1` · `Pro/moonshotai/Kimi-K2.6` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

## FAQ

**Kimi K2.6 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.57、输出 $2.4、缓存读取 $0.114，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $1.0275。共 12 家服务商参与排名。

**如何调用最便宜服务商的 Kimi K2.6？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id moonshotai/Kimi-K2.6，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Kimi K2.6 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.57、输出 $2.4、缓存读取 $0.114，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.4338。共 12 家服务商参与排名。

**输出较长时，Kimi K2.6 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.57、输出 $2.4、缓存读取 $0.114，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.7595。共 12 家服务商参与排名。

**Kimi K2.6 的上下文窗口有多大？**

12 家服务商标注的上下文窗口从 262,000 到 262,144 token 不等，具体见表格。

**Kimi K2.6 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k2.6&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/kimi-k2.6/ · This page as JSON: https://savingrabbit.com/prices/kimi-k2.6.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
