---
license: mit
pretty_name: SavingRabbit open-model LLM API prices
language: [en]
size_categories: [n<1K]
task_categories: [other]
tags: [llm, pricing, api, open-weights, inference-providers]
configs:
- config_name: default
  data_files: data/prices.csv
---

# SavingRabbit open-model LLM API prices

What each provider charges for open-weight models (DeepSeek, Kimi, GLM, Qwen, MiniMax, gpt-oss, Gemma, Llama, Nemotron), plus every free ($0) tier listed for an open-weight model.

- **Data version:** `7f143ba933014a44`, fetched 2026-12-08T04:03:20Z
- **Rows:** 680 (636 paid listings across 78 models, 44 free listings across 25 models)
- **Methodology:** https://savingrabbit.com/prices/methodology/
- **Live tables:** [savingrabbit.com/prices](https://savingrabbit.com/prices/) · free tiers https://savingrabbit.com/prices/free/ · JSON https://savingrabbit.com/prices.json · API and MCP https://savingrabbit.com/llms.txt
- **Call recipes:** every row on the site and in the JSON carries the provider's OpenAI-compatible base URL and model id where one is documented
- **Maintained by:** [BlockRun](https://blockrun.ai), which runs savingrabbit.com

## Columns

| Column | Meaning |
|---|---|
| `input_usd_per_1m`, `output_usd_per_1m`, `cache_read_usd_per_1m` | Listed price in USD per 1M tokens, as a decimal string; empty = not listed |
| `blended_chat`, `blended_coding`, `blended_long_output` | (input% x input + cache-read% x cache read + output% x output) / 100 with presets 75/0/25, 20/70/10, 35/0/65 |
| `rank_*` | Competition rank among paid providers on that preset (ties share a rank); empty = not ranked (free row, or no cache-read price for coding) |
| `is_free` | A $0 listing. Free rows are never ranked against paid rows |
| `limits` | Free-tier limits where the provider documents them |
| `source_dataset`, `source_url`, `fetched_at` | Where each price came from and when it was fetched |

## How rows are matched

A provider listing attaches to a model only by models.dev's `canonical_model_id` or by an exact normalized id; nothing is matched by similarity. Different checkpoints are different models. Full rules: https://savingrabbit.com/prices/methodology/

## Sources and license

Provider prices come from [models.dev](https://models.dev) (MIT). BlockRun's rows come from its public model feed (https://api.blockrun.ai/v1/models). SavingRabbit is run by BlockRun; BlockRun's listing is ranked by the same formula as every other provider. Listed prices are not a bill.
