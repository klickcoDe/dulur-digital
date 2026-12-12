# Dulur Digital — Nuxt 3 SSR

Website & software house yang dibangun dengan Nuxt 3 (SSR), Tailwind CSS, dan PostgreSQL 18. Menawarkan jasa pembuatan website: Company Profile, Toko Online, Portal Berita, Landing Page, Web Sekolah, Mobile Apps, Refactoring.

## Arsitektur

- **SSR Nuxt 3** — Halaman render server, SEO & performa tinggi
- **Tailwind CSS** — Utility-first, warna sogan + aksen vivid
- **Docker Compose** — db (Postgres 18), redis, app, gateway nginx
- **GitLab CI/CD** — Full pipeline: lint → typecheck → test → security scan → build → push registry → deploy VPS

## Keamanan (baseline ketat)

| Fitur | Deskripsi |
|------|----------|
| JWT | Access 15 menit + Refresh 7 hari, HttpOnly cookies, `sameSite: strict`, `secure` prod |
| Bcrypt | Cost 12 untuk hash password |
| Rate-limit | Nginx (`limit_req_zone`) + Redis per-IP + per-email (anti brute-force) |
| Input validation | Utils reusable: `validateRegister`, `validateLogin`, `validateProfile`, `validateLead` |
| Audit log | Tabel `security_events` + utility `logSecurityEvent` (DB fallback ke console) |
| Security headers | CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Permissions-Policy — di Nitro SSR + gateway nginx |
| Cookie prod | `NODE_ENV=production` di Dockerfile; cookie `secure` hanya saat prod |
| JWT_SECRET guard | Plugin Nitro `validate-secret` gagal-fast di prod jika secret masih default |

## CI/CD (GitLab)

Pipeline lengkap di `.gitlab-ci.yml`:

1. **lint:typecheck** — `npm run typecheck`
2. **test:unit** — `npx tsx --test tests/*.test.ts` (konfirmasi token sign/verify, validation utils, clientIp)
3. **security:gitleaks** — Deteksi secret kebocoran
4. **security:trivy** — Scan vulnerabilitas container/f SLA
5. **build:image** — Build & push ke GitLab Container Registry (`docker build`, `docker push`)
6. **deploy:production** — Manual deploy ke VPS via SSH (`docker compose pull/up`), bersih container lama

Contoh variabel GitLab CI:
```bash
CI_REGISTRY_USER=gitlab-ci-token
CI_REGISTRY_PASSWORD=$CI_JOB_TOKEN
SSH_PRIVATE_KEY=-----BEGIN OPENSSH PRIVATE KEY-----
SSH_HOST=your-vps.host
SSH_USER=root
DEPLOY_PATH=/app/dulur-digital
PUBLIC_BASE_URL=https://dulur.digital
```

## Deploy (VPS Docker Compose)

1. `docker compose pull` (mengambil image terbaru dari registry)
2. `docker compose up -d --remove-orphans`
3. `docker image prune -f` (bebas image lama)

Data & konfigurasi tetap di-volume `pgdata` (Postgres 18) dan redis terpisah.

## Mulai Lokal

```bash
# 1. Clone / taruh di folder mana saja
cd dulur-digital

# 2. Install dependensi
npm ci

# 3. Salin env & isi
cp .env.example .env
# Isi minimal: JWT_SECRET (sekuritas), PUBLIC_BASE_URL, SMTP (opsional)

# 4. Migrasi DB (jalankan sekali)
npm run db:migrate

# 5. Jalankan dev
npm run dev
# Akses http://localhost:3000
```

## Struktur penting

| File | Deskripsi |
|------|----------|
| `server/plugins/validate-secret.ts` | Fail-fast JWT_SECRET di prod |
| `server/middleware/security.ts` | Headers CSP/HSTS SSR |
| `server/utils/validation.ts` | Validasi register/login/profile/lead |
| `server/utils/audit.ts` | Log keamanan |
| `server/api/auth/*.post.ts` | Handler auth (login/register/profile/verify) |
| `server/api/leads.post.ts` | Endpoint kontak |
| `migrations/` | Migrasi SQL (001‑005) |
| `Dockerfile` | Build multi-stage, `NODE_ENV=production` |
| `docker-compose.yml` | Services db, redis, app, gateway |
| `gateway/nginx.conf` | Security headers, rate-limit, cache |
| `.gitlab-ci.yml` | Pipeline CI/CD lengkap |

## Kontak

- **WA**: 0821-1812-5430
- **Kantin**: Kuningan, Jawa Barat, Indonesia
- **CEO / Founder**: Dwiki Kurniawan

## Lisensi

MIT