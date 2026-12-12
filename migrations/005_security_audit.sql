-- Audit log event keamanan
CREATE TABLE IF NOT EXISTS security_events (
  id BIGSERIAL PRIMARY KEY,
  event TEXT NOT NULL,            -- login_success | login_failed | register | verify_email | password_change
  email TEXT,
  user_id BIGINT,
  ip TEXT,
  user_agent TEXT,
  detail TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_security_events_email ON security_events (email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_security_events_event ON security_events (event, created_at DESC);