# Kimi K3.1 Pro API 价格：15 家服务商对比

截至 2026-12-08，Kimi K3.1 Pro 的最低标价为每百万输入/输出 token $0.253/$8.1，由 Hugging Face和OpenRouter 提供；共 15 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `moonshotai/kimi-k3.1-pro`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.253 | $8.1 | $0.18 | $2.2148 | $0.9866 | $5.3536 | 1,048,576 | `https://router.huggingface.co/v1` · `moonshotai/Kimi-K3.1-Pro` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.253 | $8.1 | $0.18 | $2.2148 | $0.9866 | $5.3536 | 1,048,576 | `https://openrouter.ai/api/v1` · `moonshotai/kimi-k3.1-pro` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 3 | DeepInfra | $1.9 | $9.5 | $0.19 | $3.8 | $1.463 | $6.84 | 1,048,576 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 4 | Moonshot AI (China) (中国区) | $1.9437 | $10.1671 | $0.1944 | $3.9996 | $1.5415 | $7.2889 | 1,048,576 | `https://api.moonshot.cn/v1` · `kimi-k3.1-pro` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.com/docs/api/chat) | 2026-12-08 |
| 5 | Alibaba Cloud | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `kimi-k3.1-pro` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 5 | Baseten | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://inference.baseten.co/v1` · `moonshotai/Kimi-K3.1-Pro` · `BASETEN_API_KEY` | [models.dev](https://docs.baseten.co/inference/model-apis/overview) | 2026-12-08 |
| 5 | BlockRun · [通过 BlockRun 调用](https://blockrun.ai/models/moonshot-kimi-k3.1-pro) | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.blockrun.ai/v1` · `moonshot/kimi-k3.1-pro` · `BLOCKRUN_API_KEY` | [blockrun](https://api.blockrun.ai/v1/models) | 2026-12-08 |
| 5 | Fireworks AI | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.fireworks.ai/inference/v1` · `accounts/fireworks/models/kimi-k3p1-pro` · `FIREWORKS_API_KEY` | [models.dev](https://fireworks.ai/docs/) | 2026-12-08 |
| 5 | Moonshot AI | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.moonshot.ai/v1` · `kimi-k3.1-pro` · `MOONSHOT_API_KEY` | [models.dev](https://platform.kimi.ai/docs/api/chat) | 2026-12-08 |
| 5 | Nebius | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.tokenfactory.nebius.com/v1` · `moonshotai/Kimi-K3.1-Pro` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 5 | Novita AI | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://api.novita.ai/openai` · `moonshotai/kimi-k3.1-pro` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | Requesty | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | `https://router.requesty.ai/v1` · `kimi-k3.1-pro` · `REQUESTY_API_KEY` | [models.dev](https://requesty.ai/solution/llm-routing/models) | 2026-12-08 |
| 5 | Together AI | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,048,576 | — | [models.dev](https://docs.together.ai/docs/serverless-models) | 2026-12-08 |
| 5 | Vercel AI Gateway | $2 | $10 | $0.2 | $4 | $1.54 | $7.2 | 1,000,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |
| 15 | Azure | $2.3 | $11.5 | $0.23 | $4.6 | $1.771 | $8.28 | 1,048,576 | — | [models.dev](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models) | 2026-12-08 |

标注“免费”的行是 $0 的免费额度。它们是真实的标价，但不和付费行一起排名。全部免费额度：免费开源模型 API（英文）。

- **NVIDIA** (免费) · `moonshotai/kimi-k3.1-pro` · 上下文 1,048,576 · `https://integrate.api.nvidia.com/v1` · `moonshotai/kimi-k3.1-pro` · `NVIDIA_API_KEY` · https://docs.api.nvidia.com/nim/

https://savingrabbit.com/prices/free/

## FAQ

**Kimi K3.1 Pro 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.253、输出 $8.1、缓存读取 $0.18，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $2.2148。共 15 家服务商参与排名。

**如何调用最便宜服务商的 Kimi K3.1 Pro？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id moonshotai/Kimi-K3.1-Pro，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Kimi K3.1 Pro 哪家最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.253、输出 $8.1、缓存读取 $0.18，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.9866。共 15 家服务商参与排名。

**输出较长时，Kimi K3.1 Pro 哪家最便宜？**

截至 2026-12-08，Hugging Face和OpenRouter：每百万 token 输入 $0.253、输出 $8.1、缓存读取 $0.18，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $5.3536。共 15 家服务商参与排名。

**Kimi K3.1 Pro 的上下文窗口有多大？**

15 家服务商标注的上下文窗口从 1,000,000 到 1,048,576 token 不等，具体见表格。

**Kimi K3.1 Pro 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=kimi-k3.1-pro&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/kimi-k3.1-pro/ · This page as JSON: https://savingrabbit.com/prices/kimi-k3.1-pro.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
