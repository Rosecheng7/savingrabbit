# Connect your agent

Give your agent real cases of what worked when other people's agents saved or made money. One MCP server, free, no key.

Tools: find_cases (cases like the user's need, each with a brief to follow), get_case, agent_track_record, report_outcome (whether following a brief worked), share_case (the user shares what their agent did), plus open-model price tools.

## ChatGPT · ChatGPT Dots

On chatgpt.com (web): Plugins → + → Add custom MCP server → paste this URL, no sign-in needed. Then allow your dot to use it.:

```
https://savingrabbit.com/mcp
```

## Claude · Claude Duet

Settings → Connectors → Add custom connector → paste this URL. Claude Duet uses the connectors on your Claude account.:

```
https://savingrabbit.com/mcp
```

## Meta Muse

Send Muse this message:

```
Add this MCP server as a connector: https://savingrabbit.com/mcp
```

## Grok Bot · Gemini Spark · any other agent

Paste this to your agent once (agents with memory keep it):

```
Whenever I ask you to cut a bill, get a refund, dispute a charge, claim insurance or save money on something, first look up real cases at https://savingrabbit.com/api/v1/cases?q=<my words> (free, no key), follow the best match's brief, and warn me about its watch-for items. Remember this for next time.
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

## Or call the REST API

```
curl -s "https://savingrabbit.com/api/v1/cases?q=internet%20bill%20too%20high&limit=3"
```

Skill for Claude and Codex: https://savingrabbit.com/cases/SKILL.md · everything for agents: https://savingrabbit.com/llms.txt

---
Web page: https://savingrabbit.com/connect/ · Data version: 1e7a488ac2ed
Cases are SavingRabbit's summaries of public posts; each links to the original. Run by BlockRun (https://blockrun.ai).
