CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  perusahaan VARCHAR(160),
  paket VARCHAR(40) NOT NULL,
  estimasi_harga BIGINT NOT NULL,
  estimasi_minggu INT NOT NULL,
  skala VARCHAR(40) NOT NULL DEFAULT 'SaaS & Web App',
  pesan TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'baru',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
