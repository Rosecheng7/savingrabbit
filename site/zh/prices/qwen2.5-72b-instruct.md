# Qwen2.5 72B Instruct API 价格：5 家服务商对比

截至 2026-12-08，Qwen2.5 72B Instruct 的最低标价为每百万输入/输出 token $0.36/$0.4，由 DeepInfra、Hugging Face和OpenRouter 提供；共 5 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen2.5-72b-instruct`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DeepInfra (最低价) | $0.36 | $0.4 | — | $0.37 | — | $0.386 | 32,768 | — | [models.dev](https://deepinfra.com/models) | 2026-12-08 |
| 1 | Hugging Face (最低价) | $0.36 | $0.4 | — | $0.37 | — | $0.386 | 32,768 | `https://router.huggingface.co/v1` · `Qwen/Qwen2.5-72B-Instruct` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 1 | OpenRouter (最低价) | $0.36 | $0.4 | — | $0.37 | — | $0.386 | 32,768 | `https://openrouter.ai/api/v1` · `qwen/qwen-2.5-72b-instruct` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 4 | SiliconFlow | $0.59 | $0.59 | — | $0.59 | — | $0.59 | 33,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen2.5-72B-Instruct` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 5 | SiliconFlow (China) (中国区) | $0.61721808 | $0.61721808 | — | $0.6172 | — | $0.6172 | 33,000 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen2.5-72B-Instruct` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：DeepInfra、Hugging Face、OpenRouter、SiliconFlow、SiliconFlow (China)。

## FAQ

**Qwen2.5 72B Instruct 哪家服务商最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.36、输出 $0.4，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.37。共 5 家服务商参与排名。

**如何调用最便宜服务商的 Qwen2.5 72B Instruct？**

Hugging Face 支持 OpenAI 兼容请求：base URL https://router.huggingface.co/v1，模型 id Qwen/Qwen2.5-72B-Instruct，API key 放在 HF_TOKEN（来源：https://huggingface.co/docs/inference-providers）。

**在使用提示缓存的编程 agent 场景下，Qwen2.5 72B Instruct 哪家最便宜？**

截至 2026-12-08，没有服务商公布 Qwen2.5 72B Instruct 的缓存读取价格，因此无法按编程预设排名。

**输出较长时，Qwen2.5 72B Instruct 哪家最便宜？**

截至 2026-12-08，DeepInfra、Hugging Face和OpenRouter：每百万 token 输入 $0.36、输出 $0.4，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.386。共 5 家服务商参与排名。

**Qwen2.5 72B Instruct 的上下文窗口有多大？**

5 家服务商标注的上下文窗口从 32,768 到 33,000 token 不等，具体见表格。

**Qwen2.5 72B Instruct 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen2.5-72b-instruct&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen2.5-72b-instruct/ · This page as JSON: https://savingrabbit.com/prices/qwen2.5-72b-instruct.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
