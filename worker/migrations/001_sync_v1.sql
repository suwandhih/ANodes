-- Apply explicitly to the selected Turso database. This migration never touches legacy sinkron.
BEGIN;

CREATE TABLE IF NOT EXISTS anodes_v1_invite (
  email TEXT PRIMARY KEY NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0, 1)),
  account_enabled INTEGER NOT NULL DEFAULT 1 CHECK (account_enabled IN (0, 1)),
  account_id TEXT UNIQUE,
  issuer TEXT,
  subject TEXT,
  CHECK ((account_id IS NULL AND issuer IS NULL AND subject IS NULL)
      OR (account_id IS NOT NULL AND issuer IS NOT NULL AND subject IS NOT NULL)),
  UNIQUE (issuer, subject)
);

CREATE TABLE IF NOT EXISTS anodes_v1_login (
  state TEXT PRIMARY KEY NOT NULL,
  browser_hash TEXT NOT NULL,
  origin TEXT NOT NULL,
  nonce TEXT NOT NULL,
  verifier TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS anodes_v1_login_expiry ON anodes_v1_login(expires_at);

CREATE TABLE IF NOT EXISTS anodes_v1_login_limit (
  bucket TEXT PRIMARY KEY NOT NULL,
  expires_at INTEGER NOT NULL,
  attempts INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS anodes_v1_limit_expiry ON anodes_v1_login_limit(expires_at);

CREATE TABLE IF NOT EXISTS anodes_v1_session (
  token_hash TEXT PRIMARY KEY NOT NULL,
  account_id TEXT NOT NULL REFERENCES anodes_v1_invite(account_id),
  origin TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER
);
CREATE INDEX IF NOT EXISTS anodes_v1_session_account ON anodes_v1_session(account_id);
CREATE INDEX IF NOT EXISTS anodes_v1_session_expiry ON anodes_v1_session(expires_at);

CREATE TRIGGER IF NOT EXISTS anodes_v1_revoke_sessions
AFTER UPDATE OF enabled, account_enabled ON anodes_v1_invite
WHEN NEW.enabled = 0 OR NEW.account_enabled = 0
BEGIN
  UPDATE anodes_v1_session SET revoked_at = unixepoch() * 1000
  WHERE account_id = OLD.account_id AND revoked_at IS NULL;
END;

CREATE TABLE IF NOT EXISTS anodes_v1_note (
  account_id TEXT NOT NULL REFERENCES anodes_v1_invite(account_id),
  id TEXT NOT NULL,
  waktu INTEGER NOT NULL,
  hapus INTEGER NOT NULL CHECK (hapus IN (0, 1)),
  body TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  PRIMARY KEY (account_id, id)
) WITHOUT ROWID;

COMMIT;
