# Qwen3 VL 30B A3B Instruct API 价格：6 家服务商对比

截至 2026-12-08，Qwen3 VL 30B A3B Instruct 的最低标价为每百万输入/输出 token $0.10461323/$0.41845294，由 SiliconFlow (China) 提供；共 6 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3-vl-30b-a3b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (China) (中国区) (最低价) | $0.10461323 | $0.41845294 | — | $0.1831 | — | $0.3086 | 262,000 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3-VL-30B-A3B-Instruct` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | DeepInfra | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 262,144 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-VL-30B-A3B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | OpenRouter | $0.15 | $0.6 | — | $0.2625 | — | $0.4425 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-vl-30b-a3b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | Novita AI | $0.2 | $0.7 | — | $0.325 | — | $0.525 | 131,072 | `https://api.novita.ai/openai` · `qwen/qwen3-vl-30b-a3b-instruct` · `NOVITA_API_KEY` | [models.dev](https://novita.ai/docs/guides/introduction) | 2026-12-08 |
| 6 | SiliconFlow | $0.29 | $1 | — | $0.4675 | — | $0.7515 | 262,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-VL-30B-A3B-Instruct` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：SiliconFlow (China)、DeepInfra、Hugging Face、OpenRouter、Novita AI、SiliconFlow。

## FAQ

**Qwen3 VL 30B A3B Instruct 哪家服务商最便宜？**

截至 2026-12-08，SiliconFlow (China)：每百万 token 输入 $0.10461323、输出 $0.41845294，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1831。共 6 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3 VL 30B A3B Instruct？**

SiliconFlow (China) 支持 OpenAI 兼容请求：base URL https://api.siliconflow.cn/v1，模型 id Qwen/Qwen3-VL-30B-A3B-Instruct，API key 放在 SILICONFLOW_CN_API_KEY（来源：https://cloud.siliconflow.com/models）。

**在使用提示缓存的编程 agent 场景下，Qwen3 VL 30B A3B Instruct 哪家最便宜？**

截至 2026-12-08，没有服务商公布 Qwen3 VL 30B A3B Instruct 的缓存读取价格，因此无法按编程预设排名。

**输出较长时，Qwen3 VL 30B A3B Instruct 哪家最便宜？**

截至 2026-12-08，SiliconFlow (China)：每百万 token 输入 $0.10461323、输出 $0.41845294，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.3086。共 6 家服务商参与排名。

**Qwen3 VL 30B A3B Instruct 的上下文窗口有多大？**

6 家服务商标注的上下文窗口从 131,072 到 262,144 token 不等，具体见表格。

**Qwen3 VL 30B A3B Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-vl-30b-a3b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3-vl-30b-a3b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen3-vl-30b-a3b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
