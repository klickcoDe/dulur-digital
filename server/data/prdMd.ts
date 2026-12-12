// Generated from PRD markdown — source of truth: content/prd.md
export const PRD_MD = `# Product Requirement Document (PRD)
## Dulur Digital - Enterprise Microservices & SaaS Engineering Platform

---

## 1. Document Overview
* **Project Name:** Dulur Digital Software Engineering & Architecture Platform
* **Vendor/Team:** Dulur Digital Studio
* **Document Version:** 1.0.0
* **Status:** Approved / Architecture Design Phase
* **Target Audience:** Lead Architects, DevOps Engineers, Full-Stack Developers, QA Engineers, Client Stakeholders

---

## 2. Product Executive Summary
**Dulur Digital** adalah platform penyedia jasa rekayasa perangkat lunak kelas enterprise berbasis Microservices dan Modular Monolith. Sistem ini dirancang untuk menangani aplikasi SaaS, Web Platform, dan Mobile Apps skala tinggi dengan mengintegrasikan nilai filosofi lokal (*Friendly, Authentic, Collaborative*) dan keandalan sistem jangka panjang.

---

## 3. Tech Stack Architecture Standard

| Layer | Technology | Primary Use Case |
| :--- | :--- | :--- |
| **Frontend Web** | Nuxt.js (Vue 3, SSR, Pinia, Tailwind CSS) | High SEO performance, responsive web dashboard |
| **Mobile Apps** | Flutter & React Native | Cross-platform iOS/Android enterprise client applications |
| **High-Perf Microservices** | Go (Golang / Gin / Fiber) | Payment gateway, high-concurrency APIs, auth services |
| **Dynamic Microservices** | Node.js (TypeScript / NestJS) | Real-time chat, notification engine, reporting services |
| **Primary Database** | PostgreSQL (Relational DB) | ACID compliant transactional data, complex query indexing |
| **Cache & In-Memory Storage**| Redis | Session management, rate limiting, pub/sub event bus |
| **Containerization** | Docker & Docker Compose | Isolated application runtime environment |
| **Orchestration** | Kubernetes (K8s / Helm Charts) | Auto-scaling, rolling updates, self-healing architecture |

---

## 4. Architectural Diagram & Data Flow

\`\`\`
+---------------------------------------------------------------------------------+
|                                 CLIENT LAYER                                    |
|   +--------------------------+                      +-----------------------+   |
|   |   Nuxt.js Web Client     |                      | Flutter / RN Mobile   |   |
|   +------------+-------------+                      +-----------+-----------+   |
+----------------|------------------------------------------------|---------------+
                 |                                                |
                 +-----------------------+------------------------+
                                         | (HTTPS / TLS 1.3 / gRPC)
                                         v
+---------------------------------------------------------------------------------+
|                                 API GATEWAY                                     |
|              NGINX / Envoy / Traefik (JWT Validation & Rate Limit)              |
+----------------------------------------+----------------------------------------+
                                         |
     +-----------------------------------+----------------------------------+
     | (High-concurrency traffic)                                           | (Dynamic / Event-driven)
     v                                                                      v
+----------------------------------+                      +----------------------------------+
|    Go Microservices              |                      |   Node.js (TypeScript) Services  |
|    - Auth & JWT Service          |                      - Real-Time Notification           |
|    - Payment & Billing Engine    |                      - Content Management System        |
|    - User Profile Management     |                      - Analytics Aggregator             |
+----------------+-----------------+                      +-----------------+----------------+
                 |                                                          |
                 +---------------------------+------------------------------+
                                             |
                                             v
+---------------------------------------------------------------------------------+
|                              PERSISTENCE & CACHE                                |
|   +------------------------------------+   +--------------------------------+   |
|   |       PostgreSQL (Primary)         |   |       Redis (Cache Cluster)    |   |
|   |   Master - Replica Read/Write      |   |   Pub/Sub, Session, Rate-Limit  |   |
|   +------------------------------------+   +--------------------------------+   |
+---------------------------------------------------------------------------------+
\`\`\`

---

## 5. The 5 Pillars of Long-Term Engineering

### Pillar 1: Document & System Architecture Design
* **Cetak Biru Flow Data:** Semua API endpoint diwajibkan menggunakan standar **OpenAPI 3.0 (Swagger)** sebelum penulisan kode dimulai.
* **Database Normalization:** Mendukung hingga 3NF untuk menjaga integritas data transaksi dan penggunaan Read-Replica terpisah untuk reporting heavy-read.
* **Data Flow Protection:** Memastikan tidak ada blocking I/O pada loop utama server.

### Pillar 2: Code Standard & Quality Assurance (Clean Code)
* **Design Pattern:** Penerapan *Clean Architecture* (Domain-Driven Design / DDD) dengan pemisahan layer: \`Handler/Controller\` -> \`Usecase/Service\` -> \`Repository\` -> \`Entity/Model\`.
* **Linting Enforcer:** 
  * Go: \`golangci-lint\` (Strict rules: no unused variables, strict error checking).
  * Node.js/TypeScript: \`ESLint\` + \`Prettier\` (Strict TypeScript compiler option: \`"strict": true\`).
  * Nuxt.js: \`@nuxt/eslint-config\`.

### Pillar 3: Automated Testing & CI/CD Pipeline
* **Test Coverage Standard:** Minimal unit test coverage **80%** untuk layer \`Usecase\` dan \`Repository\`.
* **CI Pipeline Steps (GitHub Actions / GitLab CI):**
  1. **Lint Check & Security Audit:** Scanning dependency dari celah keamanan (\`npm audit\` / \`trivy scan\`).
  2. **Automated Unit Testing:** Eksekusi unit test secara parallel.
  3. **Build Docker Image:** Multi-stage Docker build untuk memperkecil ukuran image (< 50MB untuk Go binary).
  4. **Deploy to K8s Staging:** Automatic deployment ke Kubernetes namespace \`staging\`.

### Pillar 4: Security by Design
* **Autentikasi & Otorisasi:** OAuth2 dengan short-lived Access Token (JWT, expiry 15 menit) & Refresh Token terenkripsi di HTTP-Only Secure Cookie.
* **Enkripsi Data:** 
  * Data in transit: TLS 1.3 mTLS inter-service.
  * Data at rest: AES-256 untuk data sensitif user (No KTP, nomor telepon, password hashing menggunakan **Argon2id** atau **Bcrypt** dengan cost factor 12).
* **OWASP Mitigation:** Perlindungan bawaan terhadap SQL Injection (Prepared Statements), XSS (Sanitization), dan CSRF Token.

### Pillar 5: Kubernetes Infrastructure & Scalability
* **Cluster Deployment:** 
  * Pod Auto-scaling (HPA): Scale-out otomatis saat CPU/Memory usage > 70%.
  * Zero-downtime Deployment: Strategi **Rolling Update** dan **Blue-Green Deployment**.
  * Health Checks: Konfigurasi \`livenessProbe\` dan \`readinessProbe\` pada tiap manifest pod K8s.

---

## 6. Project Cost & Scope Matrix

| Paket Layanan | Estimasi Durasi | Target System | Stack Terlibat |
| :--- | :--- | :--- | :--- |
| **SaaS & Web App Custom** | 4 - 8 Minggu | Web Dashboard, Admin Panel, Multi-tenant DB | Nuxt.js, Node.js / Go, PostgreSQL, Redis |
| **Mobile App Enterprise** | 6 - 12 Minggu | iOS & Android Apps + Backend API Gateway | Flutter / React Native, Go Microservices, PostgreSQL |
| **Microservices Migration** | 8 - 16 Minggu | Legacy Monolith to K8s Distributed Microservices | Go, Node.js, PostgreSQL Cluster, Redis, Docker, Kubernetes |

---

## 7. Operational & Maintenance Standard (SLA)
* **Availability Target:** 99.9% Uptime guarantee.
* **Monitoring Tooling:** Prometheus untuk metrik sistem, Grafana untuk visualisasi dashboard, dan Jaeger untuk Distributed Tracing inter-service.
* **Error Logging:** Centralized logging menggunakan ELK Stack (Elasticsearch, Logstash, Kibana) atau Loki.

---
*Dokumen PRD ini diterbitkan oleh Dulur Digital sebagai standar resmi pengembangan sistem.*`;
