# Nuxt 3 Project Checkpoint — Super Sistem Modern

## Status
All core security / SEO / performance / CI/CD implemented. Typecheck clean, build passes, Docker build passes, all smoke tests pass, 16/16 unit tests pass.

## Completed

**Security baseline ketat:**
- `server/plugins/validate-secret.ts` — fail-fast if JWT_SECRET missing in prod
- `server/utils/auth.ts` — jti refresh token rotation, Redis revocation, no hardcoded fallback (prod throws), secure HttpOnly/SameSite/secure cookies
- `server/utils/validation.ts` — validators (register/login/profile/lead) + strict email/length + clientIp (X-Real-IP from trusted proxy)
- `server/middleware/security.ts` — CSP/HSTS/XFO/XCTO/Permissions-Policy/COOP/CORP + HSTS on HTTPS
- `server/middleware/cors.ts` — origin allowlist, preflight, credentials
- `server/api/auth/login.post.ts` — rate limit per IP + email, bcrypt compare always, blocks if email unverified (403), uniform error message
- `server/api/auth/register.post.ts` — rate limit, email exists check, idempotency, email_verification_token, verification_url fallback when SMTP unset
- `server/api/auth/logout.post.ts` — clears auth cookies, logs audit event
- `server/api/auth/refresh.post.ts` — jti rotation, revoke old token, isRefreshRevoked
- `server/api/auth/verify-email.post.ts` — token-based email verification
- `migrations/005_security_audit.sql` — `security_events` table
- `server/utils/audit.ts` — logSecurityEvent (DB + console fallback)
- `gateway/nginx.conf` — rate limit zones (auth 5/min, api 20/min), upstream health checks (max_fails/fail_timeout), security headers, gzip, proxy timeouts, keepalive 32

**Observability / Metrics:**
- `server/utils/logger.ts` — structured JSON logger
- `server/utils/metrics.ts` + `server/routes/metrics.get.ts` — Prometheus counters (token-gated)
- `server/middleware/observability.ts` — request/duration/5xx logging
- `server/routes/health.get.ts` — /health with DB + Redis checks

**SEO:**
- `app.vue` — OG/Twitter/canonical/JSON-LD meta
- `server/routes/sitemap.xml.ts` + `public/robots.txt` — dynamic
- `nuxt.config.ts` — routeRules: /sitemap.xml, /robots.txt cached 1d; NO SWR on /api/** (auth leak risk)

**Performance / Rate limit / DDoS:**
- `server/utils/rateLimit.ts` — bounded in-memory fallback (cap 2000 + FIFO eviction), Redis ban list (BAN_THRESHOLD=5, BAN_TTL=900s), audit 429 signal, per-user tier option
- `server/utils/ddos.ts` — DDoS score signals per IP (5min window)
- `server/utils/db.ts` — pg Pool (max/idle/connection/statement/query timeout, keepAlive), queryWithRetry (deadlock/serialization 40P01/40001/53300 + exponential backoff), checkDb, withTransaction
- `server/utils/mail.ts` — nodemailer transport + Redis list email queue with BLPOP + exponential backoff (MAX_RETRIES=5) + graceful shutdown on SIGTERM/SIGINT
- `server/plugins/email-worker.ts` — starts email worker, graceful shutdown

**Idempotency:**
- `server/utils/idempotency.ts` — Redis SET NX lock (30s) + idempotency cache (24h), validates Idempotency-Key format

**Resilience:**
- `server/utils/redis.ts` — ioredis client with maxRetriesPerRequest=1, enableOfflineQueue=false, lazyConnect (fail-open when Redis down)
- Dockerfile — node:22-alpine, non-root USER node, NODE_ENV=production, migrations copied
- docker-compose.yml — app + db + redis + gateway, health checks

**CI/CD:**
- `.gitlab-ci.yml` — lint:typecheck, test:unit, security:gitleaks, security:trivy, build:image push registry, deploy:production SSH

**Tests:**
- `tests/auth.test.ts` — 16 assertions (validation, clientIp, jose token sign/verify, type mismatch). `npm test` passes.

**Smoke tests (via http://localhost:8080):**
- GET /, /layanan, /kalkulator, /tentang, /kontak, /profile → 200
- GET /health → ok/db ok/redis ok
- GET /metrics → Prometheus counters
- GET /sitemap.xml → valid XML
- GET /robots.txt → valid
- POST /api/auth/register → 201 (verification_url fallback)
- POST /api/auth/login → 403 if unverified, 200 if verified
- GET /api/auth/me → user data (auth cookie)
- POST /api/auth/refresh → rotated tokens
- POST /api/auth/logout → ok
- POST /api/leads → created (admin role required for GET)
- PUT /api/auth/profile → ok
- Rapid 6× login → 5×200 then 429 rate limit

## Active
None — all implemented work verified.

## Blocked
- `git init` + commit not done yet (user said: "belum ada repo, jangan init git dulu"). Push to GitLab pending remote URL.

## Next Move
1. Optionally update README/CHANGELOG
2. `git init`, `git add .`, `git commit -m "feat: harden security, SEO, performance, CI/CD (GitLab full pipeline)"`
3. After GitLab remote ready: `git remote add origin <url> && git push -u origin main` (match GitLab default branch)

## Relevant Files
- `server/utils/{validation, rateLimit, ddos, auth, audit, mail, logger, metrics, db, idempotency, redis}.ts`
- `server/middleware/{security, cors, observability}.ts`
- `server/api/auth/{login,register,logout,refresh,me,profile,verify-email}.post.ts`
- `server/api/leads.post.ts`
- `server/routes/{health,mets,sitemap.xml}.get.ts`
- `server/plugins/{validate-secret, email-worker}.ts`
- `gateway/{nginx.conf, proxy_params.conf}`, `Dockerfile`, `docker-compose.yml`
- `.gitlab-ci.yml`, `.env`, `.env.example`, `README.md`, `tests/auth.test.ts`, `migrations/005_security_audit.sql`, `package.json`, `nuxt.config.ts`, `app.vue`

## Important Context
- JWT_SECRET set in `.env` (dev) + GitLab CI variables needed for prod (SSH_PRIVATE_KEY, SSH_HOST, SSH_USER, DEPLOY_PATH, PUBLIC_BASE_URL, registry vars)
- Nginx forwards to `app:3000`; HSTS/secure CSP set by gateway + Nitro
- Refresh token rotation: old jti invalidated on each refresh
- `email_sent`/`verification_url` fallback when SMTP unset
- `pg` queries parameterized (anti SQL injection)
- Typecheck clean, build passes, tests pass (16/16)
- All changes uncommitted, not in git
- Redis KEYS → SCAN not implemented (admin tooling only, YAGNI)
- WebSocket / distributed transaction / query builder skipped (YAGNI)
