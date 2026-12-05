-- D1 schema for the MediumMinds website chatbot.
-- Only public website text is stored here; no visitor messages are persisted.

-- One row per crawled public page.
CREATE TABLE IF NOT EXISTS pages (
  url             TEXT PRIMARY KEY,
  title           TEXT,
  content_hash    TEXT,
  chunk_count     INTEGER NOT NULL DEFAULT 0,
  status          TEXT NOT NULL DEFAULT 'pending',   -- pending | indexed | error | gone
  last_indexed_at INTEGER,                           -- epoch ms
  error           TEXT
);
CREATE INDEX IF NOT EXISTS idx_pages_status ON pages(status);

-- One row per text chunk; id is also the Vectorize vector id.
CREATE TABLE IF NOT EXISTS chunks (
  id       TEXT PRIMARY KEY,
  url      TEXT NOT NULL,
  title    TEXT,
  section  TEXT,
  text     TEXT NOT NULL,
  position INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_chunks_url ON chunks(url);

-- Small key/value store for crawler state (e.g. last discovery time).
CREATE TABLE IF NOT EXISTS kv (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Fixed-window rate-limit counters. key = bucket name + window; expired rows are purged by cron.
CREATE TABLE IF NOT EXISTS rate_limits (
  key        TEXT PRIMARY KEY,
  count      INTEGER NOT NULL,
  expires_at INTEGER NOT NULL                        -- epoch ms
);
CREATE INDEX IF NOT EXISTS idx_rate_limits_expires ON rate_limits(expires_at);
