# Qwen3.5 122B-A10B API 价格：6 家服务商对比

截至 2026-12-08，Qwen3.5 122B-A10B 的最低标价为每百万输入/输出 token $0.119773/$0.958184，由 Alibaba Cloud (China) 提供；共 6 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3.5-122b-a10b`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Alibaba Cloud (China) (中国区) (最低价) | $0.119773 | $0.958184 | — | $0.3294 | — | $0.6647 | 262,144 | `https://dashscope.aliyuncs.com/compatible-mode/v1` · `qwen3.5-122b-a10b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 2 | OpenRouter | $0.26 | $2.08 | — | $0.715 | — | $1.443 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3.5-122b-a10b` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 2 | SiliconFlow | $0.26 | $2.08 | — | $0.715 | — | $1.443 | 262,144 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3.5-122B-A10B` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 4 | Alibaba Cloud | $0.4 | $3.2 | — | $1.1 | — | $2.22 | 262,144 | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` · `qwen3.5-122b-a10b` · `DASHSCOPE_API_KEY` | [models.dev](https://www.alibabacloud.com/help/en/model-studio/models) | 2026-12-08 |
| 4 | NanoGPT | $0.4 | $3.2 | $0.2 | $1.1 | $0.54 | $2.22 | 131,072 | `https://nano-gpt.com/api/v1` · `qwen/qwen3.5-122b-a10b` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |
| 4 | Novita AI | $0.4 | $3.2 | — | $1.1 | — | $2.22 | 262,144 | `https://api.novita.ai/openai` · `qwen/qwen3.5-122b-a10b` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：Alibaba Cloud (China)、OpenRouter、SiliconFlow、Alibaba Cloud、Novita AI。

## FAQ

**Qwen3.5 122B-A10B 哪家服务商最便宜？**

截至 2026-12-08，Alibaba Cloud (China)：每百万 token 输入 $0.119773、输出 $0.958184，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.3294。共 6 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3.5 122B-A10B？**

Alibaba Cloud (China) 支持 OpenAI 兼容请求：base URL https://dashscope.aliyuncs.com/compatible-mode/v1，模型 id qwen3.5-122b-a10b，API key 放在 DASHSCOPE_API_KEY（来源：https://www.alibabacloud.com/help/en/model-studio/models）。

**在使用提示缓存的编程 agent 场景下，Qwen3.5 122B-A10B 哪家最便宜？**

截至 2026-12-08，NanoGPT：每百万 token 输入 $0.4、输出 $3.2、缓存读取 $0.2，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.54。共 6 家服务商参与排名。

**输出较长时，Qwen3.5 122B-A10B 哪家最便宜？**

截至 2026-12-08，Alibaba Cloud (China)：每百万 token 输入 $0.119773、输出 $0.958184，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.6647。共 6 家服务商参与排名。

**Qwen3.5 122B-A10B 的上下文窗口有多大？**

6 家服务商标注的上下文窗口从 131,072 到 262,144 token 不等，具体见表格。

**Qwen3.5 122B-A10B 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3.5-122b-a10b&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3.5-122b-a10b/ · This page as JSON: https://savingrabbit.com/prices/qwen3.5-122b-a10b.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
