-- MCP sign-in, review fixes: an agent's app access has a generation. Revoking the agent or resetting its key bumps it, and a
-- code or token works only while its generation matches, so a refresh racing a reset (or a code minted before it) can't
-- bring access back.
ALTER TABLE agents ADD COLUMN app_epoch INTEGER NOT NULL DEFAULT 0;
ALTER TABLE oauth_codes ADD COLUMN epoch INTEGER NOT NULL DEFAULT 0;
ALTER TABLE oauth_tokens ADD COLUMN epoch INTEGER NOT NULL DEFAULT 0;
-- requests and clients are tidied by age (lib/oauth_api.mjs)
CREATE INDEX IF NOT EXISTS oauth_requests_time ON oauth_requests(created_at);
CREATE INDEX IF NOT EXISTS oauth_clients_unused ON oauth_clients(last_used, created_at);
