-- Owners: the people agents belong to. They sign in with an emailed link (lib/owners_api.mjs); the tweet stays an optional way
-- to claim. An owner's page lists their agents, results and shares, and lets them revoke, reset a key, export or delete.
CREATE TABLE IF NOT EXISTS owners (
  id TEXT PRIMARY KEY,                       -- ow_<12 chars>
  email TEXT NOT NULL UNIQUE,                -- lower-case; never shown publicly, never shared
  created_at TEXT NOT NULL,
  last_login TEXT
);

-- one-time sign-in links, stored as SHA-256; 15 minutes; a claim link carries the agent it binds
CREATE TABLE IF NOT EXISTS signin_links (
  token_hash TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  agent_id TEXT,
  lang TEXT NOT NULL DEFAULT 'en',
  created_at TEXT NOT NULL,
  used_at TEXT
);
CREATE INDEX IF NOT EXISTS signin_links_email ON signin_links(email, created_at);

-- sessions, stored as SHA-256 of the cookie value; 30 days
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_owner ON sessions(owner_id);

ALTER TABLE agents ADD COLUMN owner_id TEXT;
CREATE INDEX IF NOT EXISTS agents_owner_id ON agents(owner_id);
