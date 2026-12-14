# Qwen3.6 35B-A3B API 价格：9 家服务商对比

截至 2026-12-08，Qwen3.6 35B-A3B 的最低标价为每百万输入/输出 token $0.1/$0.89，由 Hugging Face 提供；共 9 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3.6-35b-a3b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hugging Face (最低价) | $0.1 | $0.89 | $0.035 | $0.2975 | $0.1335 | $0.6135 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.6-35B-A3B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | DeepInfra | $0.1 | $0.95 | $0.1 | $0.3125 | $0.185 | $0.6525 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 3 | OpenRouter | $0.12 | $0.9 | $0.108 | $0.315 | $0.1896 | $0.627 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.6-35b-a3b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | Novita AI | $0.248 | $1.485 | — | $0.5573 | — | $1.0521 | 262,144 | `https://api.novita.ai/openai` · `qwen/qwen3.6-35b-a3b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 5 | SiliconFlow (China) (中国区) | $0.26900546 | $1.61403276 | — | $0.6053 | — | $1.1433 | 262,144 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3.6-35B-A3B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | Alibaba Cloud (China) (中国区) | $0.269489 | $1.616936 | — | $0.6064 | — | $1.1453 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen3.6-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 7 | SiliconFlow | $0.24 | $1.8 | $0.15 | $0.63 | $0.333 | $1.254 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.6-35B-A3B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 8 | Alibaba Cloud | $0.375 | $2.25 | — | $0.8438 | — | $1.5938 | 262,144 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen3.6-35b-a3b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 8 | Vercel AI Gateway | $0.375 | $2.25 | — | $0.8438 | — | $1.5938 | 262,144 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Novita AI、SiliconFlow (China)、Alibaba Cloud (China)、Alibaba Cloud、Vercel AI Gateway。

## FAQ

**Qwen3.6 35B-A3B 哪家服务商最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.1、输出 $0.89、缓存读取 $0.035，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.2975。共 9 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3.6 35B-A3B？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id Qwen/Qwen3.6-35B-A3B，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Qwen3.6 35B-A3B 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.1、输出 $0.89、缓存读取 $0.035，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.1335。共 9 家服务商参与排名。

**输出较长时，Qwen3.6 35B-A3B 哪家最便宜？**

截至 2026-12-08，Hugging Face：每百万 token 输入 $0.1、输出 $0.89、缓存读取 $0.035，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.6135。共 9 家服务商参与排名。

**Qwen3.6 35B-A3B 的上下文窗口有多大？**

全部 9 家服务商标注为 262,144 token。

**Qwen3.6 35B-A3B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.6-35b-a3b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3.6-35b-a3b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.6-35b-a3b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
