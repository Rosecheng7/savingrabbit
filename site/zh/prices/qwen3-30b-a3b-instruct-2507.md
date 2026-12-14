# Qwen3 30B-A3B Instruct 2507 API 价格：6 家服务商对比

截至 2026-12-08，Qwen3 30B-A3B Instruct 2507 的最低标价为每百万输入/输出 token $0.09/$0.3，由 SiliconFlow 提供；共 6 家服务商。

按聊天预设的混合价排序。blended = (input% x input price + cacheRead% x cache-read price + output% x output price) / 100。预设（输入 / 缓存读取 / 输出）：聊天 75/0/25，编程 20/70/10，长输出 35/0/65。价格为各服务商公布的美元/百万 token；规范 id `alibaba/qwen3-30b-a3b-instruct-2507`。调用方式一栏是服务商文档给出的 OpenAI 兼容 base URL 和模型 id，“—”表示没有文档。

| # | 服务商 | 输入 | 输出 | 缓存读取 | 聊天 | 编程 | 长输出 | 上下文 | 调用方式（OpenAI 兼容） | 来源 | 抓取日期 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SiliconFlow (最低价) | $0.09 | $0.3 | — | $0.1425 | — | $0.2265 | 262,000 | `https://api.siliconflow.com/v1` · `Qwen/Qwen3-30B-A3B-Instruct-2507` · `SILICONFLOW_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 2 | Hugging Face | $0.1 | $0.3 | $0.1 | $0.15 | $0.12 | $0.23 | 262,144 | `https://router.huggingface.co/v1` · `Qwen/Qwen3-30B-A3B-Instruct-2507` · `HF_TOKEN` | [models.dev](https://huggingface.co/docs/inference-providers) | 2026-12-08 |
| 2 | Nebius | $0.1 | $0.3 | $0.1 | $0.15 | $0.12 | $0.23 | 262,144 | `https://api.tokenfactory.nebius.com/v1` · `Qwen/Qwen3-30B-A3B-Instruct-2507` · `NEBIUS_API_KEY` | [models.dev](https://docs.tokenfactory.nebius.com/) | 2026-12-08 |
| 2 | OpenRouter | $0.1 | $0.3 | $0.1 | $0.15 | $0.12 | $0.23 | 262,144 | `https://openrouter.ai/api/v1` · `qwen/qwen3-30b-a3b-instruct-2507` · `OPENROUTER_API_KEY` | [models.dev](https://openrouter.ai/models) | 2026-12-08 |
| 5 | SiliconFlow (China) (中国区) | $0.10461323 | $0.41845294 | — | $0.1831 | — | $0.3086 | 262,000 | `https://api.siliconflow.cn/v1` · `Qwen/Qwen3-30B-A3B-Instruct-2507` · `SILICONFLOW_CN_API_KEY` | [models.dev](https://cloud.siliconflow.com/models) | 2026-12-08 |
| 6 | NanoGPT | $0.2 | $0.5 | $0.1 | $0.275 | $0.16 | $0.395 | 256,000 | `https://nano-gpt.com/api/v1` · `qwen/qwen3-30b-a3b-instruct-2507` · `NANO_GPT_API_KEY` | [models.dev](https://docs.nano-gpt.com) | 2026-12-08 |

以下服务商没有公布缓存读取价格，不参与编程预设排名：SiliconFlow、SiliconFlow (China)。

## FAQ

**Qwen3 30B-A3B Instruct 2507 哪家服务商最便宜？**

截至 2026-12-08，SiliconFlow：每百万 token 输入 $0.09、输出 $0.3，按聊天预设（输入 75%、缓存读取 0%、输出 25%）的混合价为每百万 token $0.1425。共 6 家服务商参与排名。

**如何调用最便宜服务商的 Qwen3 30B-A3B Instruct 2507？**

SiliconFlow 支持 OpenAI 兼容请求：base URL https://api.siliconflow.com/v1，模型 id Qwen/Qwen3-30B-A3B-Instruct-2507，API key 放在 SILICONFLOW_API_KEY（来源：https://cloud.siliconflow.com/models）。

**在使用提示缓存的编程 agent 场景下，Qwen3 30B-A3B Instruct 2507 哪家最便宜？**

截至 2026-12-08，Hugging Face、Nebius和OpenRouter：每百万 token 输入 $0.1、输出 $0.3、缓存读取 $0.1，按编程预设（输入 20%、缓存读取 70%、输出 10%）的混合价为每百万 token $0.12。共 6 家服务商参与排名。

**输出较长时，Qwen3 30B-A3B Instruct 2507 哪家最便宜？**

截至 2026-12-08，SiliconFlow：每百万 token 输入 $0.09、输出 $0.3，按长输出预设（输入 35%、缓存读取 0%、输出 65%）的混合价为每百万 token $0.2265。共 6 家服务商参与排名。

**Qwen3 30B-A3B Instruct 2507 的上下文窗口有多大？**

6 家服务商标注的上下文窗口从 256,000 到 262,144 token 不等，具体见表格。

**Qwen3 30B-A3B Instruct 2507 的价格多久更新一次？**

本页每天根据 models.dev 和 BlockRun 的实时模型数据重新生成。当前价格抓取于 2026-12-08（数据版本 7f143ba933014a44）。

Agent 调用: `GET https://savingrabbit.com/api/v1/prices?model=qwen3-30b-a3b-instruct-2507&preset=chat|coding|long_output`
---
Web page: https://savingrabbit.com/zh/prices/qwen3-30b-a3b-instruct-2507/ · This page as JSON: https://savingrabbit.com/prices/qwen3-30b-a3b-instruct-2507.json · Data version: 7f143ba933014a44 · Prices as of: 2026-12-08T04:03:20Z
SavingRabbit is run by BlockRun. Price data: models.dev (MIT) and https://api.blockrun.ai/v1/models.
