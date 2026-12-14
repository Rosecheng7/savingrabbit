// Usage counts (lib/usage.mjs), then content negotiation (Accept: text/markdown / application/json), Link alternates and the
// data-version header. /mcp is counted by the MCP handler itself, per tool call.
import { middleware } from "../lib/prices_api.mjs";
import { track } from "../lib/usage.mjs";

export async function onRequest(context) {
  if (new URL(context.request.url).pathname !== "/mcp") track(context.env, context.request);
  return middleware(context);
}
