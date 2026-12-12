# Arsitektur — Dulur Digital

Dokumentasi teknis project. Untuk info layanan & kontak, lihat [`README.md`](./README.md).

## Ringkasan
Nuxt 3 SSR (Nitro) + PostgreSQL 18 + Redis 7, di balik Nginx gateway. Orkestrasi Docker Compose. CI/CD GitLab.

## Komponen

| Service | Image | Peran |
|---|---|---|
| `db` | postgres:18-alpine | Database utama (volume `pgdata`) |
| `redis` | redis:7-alpine | Cache / rate-limit / session |
| `app` | build lokal (Node 20 Alpine) | Nuxt SSR + server API |
| `gateway` | nginx:1.27-alpine | Reverse proxy, security headers, rate-limit |

## Alur Request

```
Browser
  │ HTTPS/HTTP
  ▼
Nginx Gateway (:8080)
  │  - rate-limit (limit_req_zone)
  │  - security headers (CSP, HSTS, XFO, XCTO)
  ▼
Nuxt/Nitro App (:3000)
  │  - SSR pages (pages/, components/, layouts/)
  │  - Server API (server/api/*)
  │  - Middleware security (server/middleware/security.ts)
  │  - Plugin fail-fast JWT secret (server/plugins/validate-secret.ts)
  ├──► PostgreSQL (:5432)  data, migrations, security_events
  └──► Redis (:6379)       rate-limit, session/cache
```

## Alur Auth (ringkas)
1. `POST /api/auth/register` → validasi → hash bcrypt (cost 12) → simpan user.
2. `POST /api/auth/login` → verifikasi password → terbitkan access JWT (15 mnt) + refresh JWT (7 hari) → cookie HttpOnly, `sameSite: strict`, `secure` di prod.
3. Request terautentikasi → verifikasi access token; jika expired, refresh via endpoint refresh.
4. Event keamanan dicatat ke `security_events` (fallback console).

## Keamanan (baseline)

| Fitur | Detail |
|---|---|
| JWT | Access 15 mnt + Refresh 7 hari, HttpOnly, sameSite strict, secure (prod) |
| Password | bcryptjs cost 12 |
| Rate-limit | Nginx + Redis per-IP/per-email |
| Validasi input | `server/utils/validation.ts` (register/login/profile/lead) |
| Audit log | `server/utils/audit.ts` → tabel `security_events` |
| Security headers | CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Permissions-Policy |
| Secret guard | `server/plugins/validate-secret.ts` gagal-fast di prod jika JWT default |

## Struktur Folder

| Path | Fungsi |
|---|---|
| `pages/` | Route/halaman |
| `components/` | Komponen UI |
| `layouts/` | Layout |
| `composables/` | Composable Vue |
| `server/api/` | API handler (auth, leads, dll.) |
| `server/middleware/` | Middleware server |
| `server/plugins/` | Plugin Nitro |
| `server/utils/` | DB, Redis, validation, audit |
| `migrations/` | SQL migration (001–005, auto-run saat init db) |
| `gateway/` | `nginx.conf`, `proxy_params.conf` |
| `tests/` | Unit test (`tsx --test`) |
| `scripts/` | Script build/dev bantu (mis. `gen-prd.cjs`) |

## Menjalankan

### Docker (disarankan)
```bash
docker compose up -d --build
# App: http://localhost:3000
# Gateway: http://localhost:8080
```

### Lokal
```bash
cp .env.example .env
# set: NODE_ENV=development, JWT_SECRET, DATABASE_URL, REDIS_URL
npm ci
npm run db:migrate
npm run dev
```

## Environment

```bash
NODE_ENV=development
JWT_SECRET=<random-kuat>
DATABASE_URL=postgres://dulur:dulur@localhost:5432/dulur
REDIS_URL=redis://localhost:6379
PUBLIC_BASE_URL=http://localhost:3000
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=Dulur Digital <no-reply@dulur.digital>
```

## CI/CD (GitLab)

Pipeline (`.gitlab-ci.yml`):
1. `lint:typecheck` — `npm run typecheck`
2. `test:unit` — `npx tsx --test tests/*.test.ts`
3. `security:gitleaks` — scan secret bocor
4. `security:trivy` — scan vuln image
5. `build:image` — build & push image ke GitLab Container Registry
6. `deploy:production` — manual SSH ke VPS (`docker compose pull && up -d --remove-orphans`)

## Catatan Operasional
- `NODE_ENV=development` wajib di dev lokal; kalau `production`, cookie `secure` memblokir login di HTTP.
- Migrasi auto-jalan saat volume `pgdata` pertama dibuat (mount ke `/docker-entrypoint-initdb.d`).
- Re-migrate manual: `npm run db:migrate`.
- Jangan publish port `db`/`redis` ke host di setup default (hindari bentrok service lokal).
