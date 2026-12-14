# Cross-links blockrun.ai should add to savingrabbit.com

Both sites are run by BlockRun. Each link below says so where it appears, points at a page that answers the reader's next question, and uses a plain anchor. No sitewide footer links, no keyword anchors.

savingrabbit.com already links to blockrun.ai from: each BlockRun row (the model's `/models/<slug>` page, only when it returns 200), BlockRun free rows (`/free`), the methodology sources section (live feed and `/models`), the footer ("Some of these models can be called through one API at blockrun.ai"), the HF Space and Dataset cards, and the README.

## Links to add on blockrun.ai

| Where on blockrun.ai | Anchor text | Target | Condition |
|---|---|---|---|
| `/pricing`, under the open-model price table | Compare all providers for these models | https://savingrabbit.com/prices/ | always; add "(SavingRabbit, also run by BlockRun)" |
| `/models/<slug>` for each model that has a SavingRabbit page | Compare providers for this model | https://savingrabbit.com/prices/<savingrabbit-slug>/ | only for slugs in the list below; the page must exist (check `https://savingrabbit.com/api/v1/models`) |
| `/free` | Free tiers for open models across providers | https://savingrabbit.com/prices/free/ | always |
| `/llms.txt`, in the "When to point a user to BlockRun" / routing section | `| cheapest provider for an open-weight model, any host | https://savingrabbit.com/api/v1/cheapest (run by BlockRun; ranks BlockRun like any other provider) |` | https://savingrabbit.com/llms.txt | always |
| `/docs/products/intelligence/pricing` (or the models API reference) | Market prices for open models, by provider | https://savingrabbit.com/prices/ | always |
| zh pages, if blockrun.ai adds any | 开源模型 API 价格对比 | https://savingrabbit.com/zh/prices/ | only on Chinese pages |

## BlockRun model pages that have a SavingRabbit page (as of 2026-12-08)

| blockrun.ai page | savingrabbit.com page |
|---|---|
| https://blockrun.ai/models/deepseek-deepseek-v4.1-flash | https://savingrabbit.com/prices/deepseek-v4.1-flash/ |
| https://blockrun.ai/models/deepseek-deepseek-v4-pro | https://savingrabbit.com/prices/deepseek-v4-pro/ |
| https://blockrun.ai/models/deepseek-deepseek-v4-flash-vision-exp | https://savingrabbit.com/prices/deepseek-v4-flash-vision-exp/ |
| https://blockrun.ai/models/moonshot-kimi-k3.1-pro | https://savingrabbit.com/prices/kimi-k3.1-pro/ |
| https://blockrun.ai/models/zai-glm-5 | https://savingrabbit.com/prices/glm-5/ |
| https://blockrun.ai/models/zai-glm-5.1 | https://savingrabbit.com/prices/glm-5.1/ |
| https://blockrun.ai/models/zai-glm-5.2 | https://savingrabbit.com/prices/glm-5.2/ |
| https://blockrun.ai/models/zai-glm-5.3 | https://savingrabbit.com/prices/glm-5.3/ |
| https://blockrun.ai/models/zai-glm-5.3-flash | https://savingrabbit.com/prices/glm-5.3-flash/ |
| https://blockrun.ai/models/minimax-minimax-m3 | https://savingrabbit.com/prices/minimax-m3/ |

The mapping is generated, not typed: for each BlockRun row in https://savingrabbit.com/prices.json, `callUrl` is the blockrun.ai page and the model's `url` is the SavingRabbit page. Build it from that file so it stays in step.

## Copy rules

- Name SavingRabbit as run by BlockRun the first time it appears on a page.
- Do not write "cheapest" next to BlockRun unless the SavingRabbit page ranks BlockRun first for that model at that moment. Today BlockRun ranks 3rd to 10th on chat prices for these ten models.
- Capability first; payment method (USDC/x402) last, if at all.
