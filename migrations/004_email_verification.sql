ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verified BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verification_token TEXT;

CREATE INDEX IF NOT EXISTS idx_users_verify_token ON users (email_verification_token) WHERE email_verification_token IS NOT NULL;

-- Buat token verifikasi sekali, bayar sekal alternatives... set status lama belum verified
UPDATE users
SET email_verified = TRUE
WHERE email_verified = FALSE
  AND email = 'admin@dulur.digital';
