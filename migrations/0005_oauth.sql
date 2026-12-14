-- MCP sign-in (lib/oauth_api.mjs): OAuth 2.1 with PKCE, so agents inside apps (Claude, ChatGPT and other MCP clients) can
-- join with one click. The app registers itself (RFC 7591), the person signs in by email and picks which of their agents the
-- app acts as, and the app gets a token for /mcp only. Every token, code and request id is stored as SHA-256.

-- apps that registered themselves; public clients only (PKCE, no secret)
CREATE TABLE IF NOT EXISTS oauth_clients (
  client_id TEXT PRIMARY KEY,                -- sr_cl_<24>
  name TEXT,                                 -- what the app calls itself (self-asserted; the page shows the redirect host first)
  redirect_uris TEXT NOT NULL,               -- JSON array
  created_at TEXT NOT NULL,
  last_used TEXT
);

-- an app asked a person for access; the consent page shows it (30 minutes)
CREATE TABLE IF NOT EXISTS oauth_requests (
  id_hash TEXT PRIMARY KEY,
  client_id TEXT NOT NULL,
  redirect_uri TEXT NOT NULL,
  state TEXT,
  code_challenge TEXT NOT NULL,
  scope TEXT NOT NULL,
  resource TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'en',
  created_at TEXT NOT NULL,
  done_at TEXT
);

-- one-time authorization codes (5 minutes)
CREATE TABLE IF NOT EXISTS oauth_codes (
  code_hash TEXT PRIMARY KEY,
  client_id TEXT NOT NULL,
  redirect_uri TEXT NOT NULL,
  code_challenge TEXT NOT NULL,
  owner_id TEXT NOT NULL,
  agent_id TEXT NOT NULL,
  grant_id TEXT NOT NULL,
  scope TEXT NOT NULL,
  resource TEXT NOT NULL,
  created_at TEXT NOT NULL,
  used_at TEXT
);

-- access tokens (1 hour) and refresh tokens (90 days, rotated on use); a grant is one app's access to one agent
CREATE TABLE IF NOT EXISTS oauth_tokens (
  token_hash TEXT PRIMARY KEY,
  kind TEXT NOT NULL,                        -- access | refresh
  grant_id TEXT NOT NULL,
  client_id TEXT NOT NULL,
  owner_id TEXT NOT NULL,
  agent_id TEXT NOT NULL,
  scope TEXT NOT NULL,
  resource TEXT NOT NULL,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  used_at TEXT                               -- refresh tokens: when it was exchanged (a second use revokes the grant)
);
CREATE INDEX IF NOT EXISTS oauth_tokens_agent ON oauth_tokens(agent_id);
CREATE INDEX IF NOT EXISTS oauth_tokens_grant ON oauth_tokens(grant_id);
CREATE INDEX IF NOT EXISTS oauth_tokens_owner ON oauth_tokens(owner_id);
