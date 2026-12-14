# SavingRabbit by BlockRun: what your AI coding spend shipped, and where to save

Free, open-source CLI (Apache 2.0). Your team pays Anthropic, OpenAI, Cursor and GitHub for AI. Each bill tells you what you spent; none tells you what it bought. SavingRabbit joins the bills to the pull requests that merged and prices every one.

```
git clone https://github.com/BlockRunAI/savingrabbit && cd savingrabbit
python3 savingrabbit.py pull-local --since 2026-11-01 --until 2026-11-30 --repo ~/code/app
python3 savingrabbit.py report
```

## How it works

1. **Measure**: cost per merged PR, by tool, model and team, from each vendor's own admin API and the Co-Authored-By trailers agents leave.
2. **Replay**: re-run real tasks on cheaper models through one BlockRun key and check each answer against the output your team accepted.
3. **Route**: pick the cheapest model that held your quality bar and write the settings for ClawRouter, the open-source router.

Sources: Claude Code, Claude API, Cursor, OpenAI/Codex, GitHub Copilot, your LLM proxy, BlockRun gateway, GitHub. One Python file, standard library only, read-only, reports by team and never by person.

## Open-model API prices

Which provider is cheapest for DeepSeek, Kimi, GLM, Qwen, MiniMax, gpt-oss, Gemma, Llama and Nemotron models: https://savingrabbit.com/prices/ · for agents: https://savingrabbit.com/llms.txt

---
Web page: https://savingrabbit.com/cli/ · Source: https://github.com/BlockRunAI/savingrabbit · Contact: hello@savingrabbit.com
SavingRabbit is run by BlockRun (https://blockrun.ai).
