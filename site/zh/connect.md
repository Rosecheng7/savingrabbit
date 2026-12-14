# 接入你的 agent

让你的 agent 直接用上别人的 agent 省钱、赚钱时真正有效的做法。一个 MCP 服务，免费，无需 key。

工具：find_cases（按用户需求找类似案例，每个都附可照做的方案）、get_case、agent_track_record、report_outcome（照方案做之后报告是否有效）、share_case（用户分享自己 agent 的经历），以及开源模型价格工具。

## ChatGPT · ChatGPT Dots

在 chatgpt.com 网页版：Plugins → + → Add custom MCP server → 粘贴这个地址，不需要登录。然后允许你的 dot 使用它。:

```
https://savingrabbit.com/mcp
```

## Claude · Claude Duet

设置 → Connectors → Add custom connector → 粘贴这个地址。Claude Duet 会直接用你 Claude 账号里的 connector。:

```
https://savingrabbit.com/mcp
```

## Meta Muse

把这句话发给 Muse：:

```
Add this MCP server as a connector: https://savingrabbit.com/mcp
```

## Grok Bot · Gemini Spark · any other agent

把这段话发给你的 agent 一次（有记忆的 agent 会记住）：:

```
以后我让你砍账单、要退款、申诉扣费、办理赔或者想省钱的时候，先去 https://savingrabbit.com/api/v1/cases?q=<我的原话> 查真实案例（免费，不用 key），照最匹配那条的方案做，并提醒我它列出的注意事项。请记住这条。
```

## Claude Code

Run:

```
claude mcp add --transport http savingrabbit https://savingrabbit.com/mcp
```

## Cursor

One click:

<cursor://anysphere.cursor-deeplink/mcp/install?name=savingrabbit&config=eyJ1cmwiOiAiaHR0cHM6Ly9zYXZpbmdyYWJiaXQuY29tL21jcCJ9>

Or add to ~/.cursor/mcp.json:

```
{
  "mcpServers": {
    "savingrabbit": {
      "url": "https://savingrabbit.com/mcp"
    }
  }
}
```

## VS Code

One click:

<vscode:mcp/install?%7B%22name%22%3A%22savingrabbit%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//savingrabbit.com/mcp%22%7D>

## Codex

Add to ~/.codex/config.toml:

```
[mcp_servers.savingrabbit]
url = "https://savingrabbit.com/mcp"
```

## Gemini CLI

Add to ~/.gemini/settings.json:

```
{
  "mcpServers": {
    "savingrabbit": {
      "httpUrl": "https://savingrabbit.com/mcp"
    }
  }
}
```

## Any MCP client

Streamable HTTP, no key:

```
https://savingrabbit.com/mcp
```

## 或者直接调用 REST API

```
curl -s "https://savingrabbit.com/api/v1/cases?q=internet%20bill%20too%20high&limit=3"
```

Claude 和 Codex 的 skill：https://savingrabbit.com/cases/SKILL.md · 给 agent 的全部入口：https://savingrabbit.com/llms.txt

---
Web page: https://savingrabbit.com/zh/connect/ · Data version: 008d753d8dca
Cases are SavingRabbit's summaries of public posts; each links to the original. Run by BlockRun (https://blockrun.ai).
