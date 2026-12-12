<script setup lang="ts">
useSeoMeta({ title: "Layanan | Dulur Digital" });
useReveal();

const layananList = [
  { icon: "code", title: "Sistem Internal", desc: "Aplikasi riset & analisis, dashboard operasional, sistem integrasi internal. Fokus: efisiensi & stabilitas." },
  { icon: "smartphone", title: "Aplikasi Mobile", desc: "Aplikasi Android/iOS dengan backend API, notifikasi push, dan realtime. Cross-platform Flutter/React Native." },
  { icon: "server", title: "Backend API", desc: "API untuk sistem internal, mobile app, dan integrasi layanan eksternal (payment, e-invoicing, WhatsApp Gateway)." },
  { icon: "refresh-cw", title: "Migrasi & Modernisasi", desc: "Migrasi legacy ke arsitektur modern, refactoring, upgrade teknologi. Tanpa downtime berlebihan." },
  { icon: "monitor", title: "Web Platform", desc: "Platform web multi-tenant untuk layanan SaaS, dashboard admin, dan sistem booking/reservasi." },
  { icon: "settings", title: "Maintenance & SLA", desc: "Monitoring uptime 99.9%, patch keamanan, dan perbaikan bug. Support SLA sesuai paket." }
];

const proses = [
  { step: "01", title: "Discovery", desc: "Konsultasi kebutuhan, riset pasar, dan riset teknologi. Mendapatkan spesifikasi awal & estimasi." },
  { step: "02", title: "Desain", desc: "UX/UI, wirefram, iterasi desain responsif (mobile-first) sampai persetujuan." },
  { step: "03", title: "Build", desc: "Pengembangan berdasarkan blueprint — arsitektur Microservices/Modular Monolith + backend Go & Node.js." },
  { step: "04", title: "Uji & Deploy", desc: "UAT dengan klien, CI/CD automation, go-live, dan handover kode." },
  { step: "05", title: "Support", desc: "Maintenance, patch, dan SLA sesuai kontrak — bersama tim engineering Dulur Digital." }
];
</script>

<template>
  <div class="py-12 bg-white text-sogan-navy w-full">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <!-- Hero -->
      <section class="mb-16">
        <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-sogan-parchment text-sogan-navy text-xs font-medium uppercase tracking-wider">Layanan</span>
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-sogan-navy leading-none mb-4">Layanan Pembuatan Sistem</h1>
        <p class="text-sogan-slate text-lg leading-relaxed">Kami membangun sistem kerja dan aplikasi bisnis untuk perusahaan — fokus pada stabilitas, bukan kejar tren.</p>
      </section>

      <!-- Layanan Detail -->
      <section class="mb-16">
        <h2 class="text-2xl sm:text-3xl font-display font-bold text-sogan-navy mb-8">Semua Layanan</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div v-for="l in layananList" :key="l.title" class="card p-6 rounded-xl border border-sogan-parchment">
            <div class="w-12 h-12 rounded-xl border border-sogan-parchment flex items-center justify-center mb-3">
              <AppIcon :name="l.icon" class="w-5 h-5 text-sogan-gold" />
            </div>
            <h3 class="text-xl font-semibold text-sogan-navy mb-2">{{ l.title }}</h3>
            <p class="text-sogan-slate text-sm leading-relaxed">{{ l.desc }}</p>
          </div>
        </div>
      </section>

      <!-- Proses -->
      <section class="mb-16">
        <h2 class="text-2xl sm:text-3xl font-display font-bold text-sogan-navy mb-8">Proses Kerja</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div v-for="p in proses" :key="p.step" class="card p-5 rounded-xl border border-sogan-parchment text-center">
            <div class="w-10 h-10 rounded-full bg-brand-amber text-sogan-navy font-extrabold flex items-center justify-center font-mono mb-3">{{ p.step }}</div>
            <h3 class="text-sm font-medium">{{ p.title }}</h3>
            <p class="text-xs text-sogan-slate mt-2 leading-relaxed">{{ p.desc }}</p>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="card p-8 rounded-xl border border-sogan-parchment text-center">
        <h2 class="text-2xl font-display font-bold text-sogan-navy mb-3">Siap membangun sistem?</h2>
        <p class="text-sogan-slate mb-5">Ceritakan kebutuhan Anda, kami bantu arahkan solusi yang paling sesuai.</p>
        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <NuxtLink to="/kontak" class="px-5 py-3 rounded text-xs font-medium text-sogan-navy border border-sogan-parchment hover:bg-sogan-parchment transition-colors inline-flex items-center gap-2">
            <AppIcon name="message-circle" class="w-4 h-4" /> Konsultasi Gratis
          </NuxtLink>
          <NuxtLink to="/kalkulator" class="px-5 py-3 rounded text-xs font-medium text-sogan-navy bg-sogan-parchment hover:bg-sogan-gold transition-colors">
            <AppIcon name="calculator" class="w-4 h-4 mr-2" /> Estimasi Proyek
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>
