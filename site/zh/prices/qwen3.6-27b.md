# Qwen3.6 27B API 价格：8 家服务商对比

截至 2026-12-08，Qwen3.6 27B 的最低标价为每百万输入/输出 token $0.25/$2.43，由 OpenRouter 提供；共 8 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3.6-27b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenRouter (最低价) | $0.25 | $2.43 | $0.025 | $0.795 | $0.3105 | $1.667 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.6-27b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | Alibaba Cloud (China) (中国区) | $0.449149 | $2.694894 | — | $1.0106 | — | $1.9089 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen3.6-27b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 3 | SiliconFlow (China) (中国区) | $0.44980438 | $2.69882628 | — | $1.0121 | — | $1.9117 | 262,144 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3.6-27B` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 4 | SiliconFlow | $0.3 | $3.2 | — | $1.025 | — | $2.185 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.6-27B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | DeepInfra | $0.32 | $3.2 | — | $1.04 | — | $2.192 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 5 | Hugging Face | $0.32 | $3.2 | — | $1.04 | — | $2.192 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3.6-27B` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 7 | Alibaba Cloud | $0.6 | $3.6 | — | $1.35 | — | $2.55 | 262,144 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen3.6-27b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 7 | Vercel AI Gateway | $0.6 | $3.6 | — | $1.35 | — | $2.55 | 256,000 | — | [models.dev](https://github.com/vercel/ai/tree/5eb85cc45a259553501f535b8ac79a77d0e79223/packages/gateway) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Alibaba Cloud (China)、SiliconFlow (China)、SiliconFlow、DeepInfra、Hugging Face、Alibaba Cloud、Vercel AI Gateway。

## FAQ

**Qwen3.6 27B 哪家服务商最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.25、输出 $2.43、缓存读取 $0.025，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.795。共 8 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3.6 27B？**

OpenRouter 支持 OpenAI 兼容请求：base URL https://openrouter.ai/api/v1，模型 id qwen/qwen3.6-27b，API key 放在 OPENROUTER_API_KEY（来源：https://openrouter.ai/docs/quickstart#using-the-openai-sdk）。

**在使用提示缓存的编程 agent 场景下，Qwen3.6 27B 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.25、输出 $2.43、缓存读取 $0.025，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.3105。共 8 家服务商参与排名。

**输出较长时，Qwen3.6 27B 哪家最便宜？**

截至 2026-12-08，OpenRouter：每百万 token 输入 $0.25、输出 $2.43、缓存读取 $0.025，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $1.667。共 8 家服务商参与排名。

**Qwen3.6 27B 的上下文窗口有多大？**

8 家服务商标注的上下文窗口从 256,000 到 262,144 token 不等，具体见表格。

**Qwen3.6 27B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.6-27b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3.6-27b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.6-27b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
