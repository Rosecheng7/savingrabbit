// Usage counts (lib/usage.mjs), then content negotiation (Accept: text/markdown / application/json), Link alternates and the
// data-version header. /mcp is counted by the MCP handler itself, per tool call. The OAuth discovery documents for MCP
// sign-in (/.well-known/oauth-*) are answered here, before the static files (lib/oauth_api.mjs).
import { middleware } from "../lib/prices_api.mjs";
import { wellKnown } from "../lib/oauth_api.mjs";
import { track } from "../lib/usage.mjs";

export async function onRequest(context) {
  const known = wellKnown(context.env, context.request);
  if (known) return known;
  if (new URL(context.request.url).pathname !== "/mcp") track(context.env, context.request);
  return middleware(context);
}
