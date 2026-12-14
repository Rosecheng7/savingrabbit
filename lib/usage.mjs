// Usage counts for people and agents, in Cloudflare Workers Analytics Engine (binding USAGE, dataset savingrabbit_usage).
// One data point per request: what kind of thing was asked for, which client asked, the path (never the query string:
// share-link and search queries can carry a person's words), the MCP tool if any, and the country Cloudflare reports.
// No IP, no cookie, no user id. Without the binding nothing is recorded and nothing fails.
//
// blob1 kind · blob2 client · blob3 path · blob4 MCP tool · blob5 country; double1 = 1; index1 = kind.
// Weekly report: python3 usage_report.py (Analytics Engine SQL API).

const CLIENTS = [
  [/chatgpt-user/i, "chatgpt-user"], [/oai-searchbot/i, "oai-searchbot"], [/gptbot/i, "gptbot"],
  [/claude-user/i, "claude-user"], [/claude-searchbot/i, "claude-searchbot"], [/claudebot|anthropic-ai|claude-web/i, "claudebot"],
  [/claude-code|claudecode/i, "claude-code"], [/perplexity-user/i, "perplexity-user"], [/perplexitybot/i, "perplexitybot"],
  [/meta-externalagent|meta-externalfetcher|facebookexternalhit/i, "meta"], [/google-extended|googleother|google-agent/i, "google-ai"],
  [/googlebot/i, "googlebot"], [/bingbot/i, "bingbot"], [/applebot/i, "applebot"], [/bytespider/i, "bytespider"],
  [/amazonbot/i, "amazonbot"], [/duckassistbot/i, "duckassistbot"], [/mistralai-user/i, "mistral"], [/cohere/i, "cohere"],
  [/cursor/i, "cursor"], [/openai/i, "openai"], [/mcp|modelcontextprotocol/i, "mcp-client"],
  [/python-requests|aiohttp|httpx|python-urllib/i, "python"], [/node-fetch|undici|axios|node\b/i, "node"], [/curl\//i, "curl"],
  [/bot|crawler|spider|fetch/i, "other-bot"], [/mozilla/i, "browser"],
];
const ASSET = /\.(?:css|js|mjs|jpe?g|png|gif|svg|ico|webp|avif|woff2?|ttf|map|txt\.gz)$/i;
const AGENT_FILES = new Set(["/llms.txt", "/llms-full.txt", "/AGENTS.md", "/SKILL.md", "/skill.md", "/zh/skill.md", "/prices/SKILL.md", "/cases/SKILL.md", "/auth.md", "/openapi.json", "/robots.txt",
  "/cases/llms.txt", "/opensearch.xml", "/sitemap.xml"]);

export function clientOf(ua) {
  const s = String(ua || "");
  if (!s) return "none";
  for (const [re, name] of CLIENTS) if (re.test(s)) return name;
  return "other";
}

export function kindOf(pathname, accept) {
  if (pathname === "/mcp") return "mcp";
  if (pathname.startsWith("/api/v1/")) return "api";
  if (pathname === "/api/feedback") return "feedback";
  if (pathname === "/api/submit") return "submit";
  if (pathname.startsWith("/.well-known/") || AGENT_FILES.has(pathname)) return "agent-file";
  if (pathname.endsWith(".md") || /text\/markdown/i.test(accept || "")) return "markdown";
  if (pathname.endsWith(".json") || /^application\/json/i.test(accept || "")) return "json";
  return "page";
}

/** Record one request (no-op without the binding, or for static assets). extra.tool: the MCP tool name. */
export function track(env, request, extra = {}) {
  if (!env || !env.USAGE || typeof env.USAGE.writeDataPoint !== "function") return;
  try {
    const url = new URL(request.url);
    if (ASSET.test(url.pathname)) return;
    const kind = extra.kind || kindOf(url.pathname, request.headers.get("accept"));
    env.USAGE.writeDataPoint({
      blobs: [kind, clientOf(request.headers.get("user-agent")), url.pathname.slice(0, 200), String(extra.tool || "").slice(0, 60),
              String((request.cf && request.cf.country) || "").slice(0, 2)],
      doubles: [1],
      indexes: [kind],
    });
  } catch { /* counting must never break a response */ }
}
