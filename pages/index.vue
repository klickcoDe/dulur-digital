<script setup lang="ts">
useSeoMeta({ title: "Dulur Digital | Jasa Pembuatan Website Company Profile, Toko Online, Portal Berita & UMKM" });
useReveal();

const HARGA_MIN = 500_000;

const estType = ref("company");
const estScale = ref("1");
const estUrgency = ref(1);
const modalVisible = ref(false);
const modalForm = reactive({ name: "", service: "Company Profile", detail: "" });

const types = [
  { v: "company", label: "Company Profile", price: 500_000, weeks: 2, stack: "Nuxt.js / Laravel" },
  { v: "toko", label: "Toko Online / E-Commerce", price: 1_500_000, weeks: 4, stack: "Next.js / Laravel" },
  { v: "portal", label: "Portal Berita", price: 1_000_000, weeks: 3, stack: "Nuxt.js / Laravel" },
  { v: "landing", label: "Landing Page", price: 500_000, weeks: 1.5, stack: "React / Next.js" },
  { v: "sekolah", label: "Web Sekolah", price: 1_000_000, weeks: 3, stack: "Nuxt.js / Laravel" },
  { v: "mobile", label: "Mobile Apps (Android & iOS)", price: 8_000_000, weeks: 6, stack: "Flutter / React Native / Jetpack Compose" },
  { v: "refactor", label: "Refactoring & Perbaikan Kode", price: 3_000_000, weeks: 2, stack: "Go / Node.js" }
];
const scales = [
  { v: "1", label: "Sederhana (fitur standar, UI clean)", mult: 1 },
  { v: "1.5", label: "Menengah (CMS, multi-user, integrasi API)", mult: 1.5 },
  { v: "2.5", label: "Kompleks (payment, dashboard, skala besar)", mult: 2.5 }
];
const urgencyList = ["Standar (Normal)", "Cepat (+20%)", "Kilat / Prioritas (+50%)"];

const typeInfo = computed(() => types.find((t) => t.v === estType.value)!);
const scaleInfo = computed(() => scales.find((s) => s.v === estScale.value)!);

const priceMin = computed(() => Math.max(HARGA_MIN, typeInfo.value.price * scaleInfo.value.mult));
const priceMax = computed(() => priceMin.value * 1.4);
const estTime = computed(() => {
  let w = typeInfo.value.weeks * scaleInfo.value.mult;
  if (estUrgency.value === 2) w *= 0.8;
  if (estUrgency.value === 3) w *= 0.5;
  return `${Math.ceil(w)} - ${Math.ceil(w + 1.5)} Minggu`;
});
const estStack = computed(() => typeInfo.value.stack);

const WA = "6282118125430";

function sendWA() {
  const text = `Halo Dulur Digital, saya sudah mencoba kalkulator estimasi di website:\n\n- Tipe Proyek: ${typeInfo.value.label}\n- Skala: ${scaleInfo.value.label}\n- Perkiraan Biaya: Rp ${Math.round(priceMin.value).toLocaleString("id-ID")} - Rp ${Math.round(priceMax.value).toLocaleString("id-ID")}\n- Perkiraan Waktu: ${estTime.value}\n- Stack Rekomendasi: ${estStack.value}\n\nSaya ingin mendiskusikan rinci proyek ini.`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank");
}

const openModalFor = (svc: string) => {
  modalForm.service = svc;
  modalVisible.value = true;
};
const closeModal = () => { modalVisible.value = false; };

function sendConsultWA() {
  const message = `Halo Dulur Digital, saya ${modalForm.name}.\n\nIngin berkonsultasi mengenai: *${modalForm.service}*\nCatatan Kebutuhan: ${modalForm.detail}`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message)}`, "_blank");
  closeModal();
}

const tab = ref(0);
const techNames = ["Laravel", "Next.js", "Nuxt.js", "React", "Flutter", "React Native", "Jetpack Compose", "Go", "Node.js", "MySQL", "PostgreSQL", "Redis", "Docker"];

const services = [
  { icon: "building-2", title: "Company Profile", desc: "Website profil perusahaan modern, responsif, dan SEO friendly. Tampilkan bisnis Anda secara profesional di mesin pencari.", price: "Mulai Rp 500rb", tech: "Nuxt.js / Laravel" },
  { icon: "shopping-cart", title: "Toko Online", desc: "E-commerce dengan katalog produk, keranjang belanja, dan pembayaran online. Siap jualan dari hari pertama.", price: "Mulai Rp 1,5jt", tech: "Next.js / Laravel" },
  { icon: "newspaper", title: "Portal Berita", desc: "Situs berita & majalah online dengan manajemen artikel, kategori, dan penulis yang teratur.", price: "Mulai Rp 1jt", tech: "Nuxt.js / Laravel" },
  { icon: "rocket", title: "Landing Page", desc: "Satu halaman fokus konversi untuk kampanye, promosi produk, atau peluncuran brand.", price: "Mulai Rp 500rb", tech: "React / Next.js" },
  { icon: "graduation-cap", title: "Web Sekolah", desc: "Website sekolah dengan halaman profil, berita, pengumuman, dan informasi akademik.", price: "Mulai Rp 1jt", tech: "Nuxt.js / Laravel" },
  { icon: "users", title: "Web UMKM", desc: "Paket hemat khusus UMKM: profil usaha + katalog produk sederhana. Diskon langsung saat konsultasi.", price: "Diskon khusus UMKM", tech: "Nuxt.js / Laravel", umkm: true },
  { icon: "smartphone", title: "Mobile Apps", desc: "Aplikasi Android & iOS performa native, cross-platform, hemat resource.", price: "Mulai Rp 8jt", tech: "Flutter / React Native / Jetpack Compose" },
  { icon: "wrench", title: "Refactoring & Perbaikan", desc: "Kode berantakan? Kami rapikan: refactoring, optimasi performa, migrasi, hingga setup CI/CD.", price: "Mulai Rp 3jt", tech: "Go / Node.js" }
];

const arsitekturList = [
  { icon: "layers", title: "Modular Monolith", desc: "Cocok untuk proyek tahap awal: cepat dikembangkan, satu codebase, tetap termodular rapi agar mudah dipecah menjadi microservices saat bisnis tumbuh." },
  { icon: "network-wired", title: "Microservices", desc: "Untuk sistem skala besar bertrafik tinggi: layanan terpisah per domain, deployment independen, tahan lonjakan pengguna tanpa downtime." },
  { icon: "server", title: "Backend Go & Node.js", desc: "API performa tinggi dengan Go (Golang) dan Node.js — concurrency tinggi, latensi rendah, hemat resource server." }
];

const pilarTabs = [
  { title: "Arsitektur Dokumen", icon: "file-text", color: "text-brand-amber", heading: "Desain Sistem Dulu, Baru Kode", body: "Cetak biru arsitektur disiapkan sebelum baris kode pertama ditulis. Kami menentukan bagaimana data mengalir antara aplikasi mobile, web, dan database untuk menghindari bottleneck (kemacetan data).", bullets: ["Diagram alur data & relasi database (ERD)", "Spesifikasi API yang jelas dan terdokumentasi", "Perencanaan cache & antrean sejak awal"] },
  { title: "Standardisasi Kode", icon: "code", color: "text-brand-indigo", heading: "Clean Code & Linting yang Ketat", body: "Aturan penulisan kode ditegakkan sejak commit pertama. Jika tim developer Anda berganti di masa depan, developer baru akan mudah membaca dan melanjutkan kode yang sudah ada tanpa perlu merombak dari awal.", bullets: ["Konvensi penamaan & struktur folder yang konsisten", "Linter (ESLint / Prettier) terpasang otomatis", "Review kode sebelum merge ke branch utama"] },
  { title: "Automated Testing & CI/CD", icon: "flask-conical", color: "text-brand-teal", heading: "Sistem Menguji Dirinya Sendiri", body: "Jalur otomatisasi disiapkan sejak awal: setiap kali ada fitur baru, sistem akan menguji dirinya sendiri untuk memastikan tidak ada fitur lama yang rusak (breakage).", bullets: ["Unit test & integration test otomatis", "Pipeline CI/CD: build, test, deploy otomatis", "Monitor hasil rilis sebelum go-live"] },
  { title: "Security by Design", icon: "shield-check", color: "text-brand-emerald", heading: "Keamanan Sejak Awal, Bukan Tambahan Akhir", body: "Gunakan enkripsi data, protokol HTTPS/TLS terbaru, dan implementasikan OAuth2 atau JWT yang aman untuk autentikasi pengguna aplikasi mobile & web Anda.", bullets: ["Enkripsi data at-rest & in-transit", "HTTPS/TLS dengan konfigurasi terbaru", "Autentikasi OAuth2 / JWT yang dikelola aman"] },
  { title: "Skalabilitas & Modularitas", icon: "cloud", color: "text-brand-violet", heading: "Siap Tumbuh Tanpa Rom Bakar Total", body: "Arsitektur Modular Monolith atau Microservices dipilih sesuai skala Anda, dengan containerisasi Docker agar mudah naik kelas saat trafik melonjak.", bullets: ["Pemisahan modul per domain bisnis", "Containerization Docker yang reproducible", "Jalur upgrade: monolith → microservices"] }
];
</script>

<template>
  <div class="relative">
    <!-- Hero -->
    <section id="hero" class="relative overflow-hidden bg-gradient-to-b from-sogan-cream to-white py-24 lg:py-32">
      <div class="absolute inset-0 -z-10"></div>
      <img src="/logo-dulur.png" alt="Dulur Digital" class="absolute top-1/2 -translate-y-1/2 -right-40 w-[400px] sm:w-[600px] lg:w-[1000px] h-auto max-w-none z-0 pointer-events-none select-none" />
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sogan-parchment bg-white text-sogan-slate text-xs font-medium mb-8">
          <span class="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
          <span>Mitra Digital & Software Standard Industri</span>
        </span>
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-none mb-8">
          Membangun Aplikasi <span class="text-gradient">Skala Besar</span> dengan Sentuhan Keramahan Persaudaraan.
        </h1>
        <p class="text-sogan-slate text-lg leading-relaxed mb-8 max-w-2xl">
          <strong class="text-sogan-navy">Dulur Digital</strong> hadir sebagai <em>dulur</em> (saudara) teknis Anda. Kami melayani pembuatan <strong>Website, Aplikasi SaaS, Mobile Apps</strong>, hingga pendampingan rekayasa modern berstandar enterprise.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
          <a href="#kalkulator" class="px-8 py-4 rounded-2xl font-bold bg-gradient-to-r from-brand-amber to-[#B8943F] text-sogan-navy shadow-lg shadow-brand-amber/20 hover:scale-[1.03] transition-all text-center inline-flex items-center gap-3">
            Hitung Estimasi Proyek <AppIcon name="calculator" class="w-4 h-4" />
          </a>
          <a href="#layanan" class="px-8 py-4 rounded-2xl font-semibold border-2 border-sogan-parchment bg-white hover:border-brand-amber transition-all text-center inline-flex items-center gap-3">
            Lihat Layanan Kami <AppIcon name="layout-grid" class="w-4 h-4" />
          </a>
        </div>
        <div class="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center border-t border-sogan-parchment mt-12">
          <div>
            <p class="text-3xl font-extrabold text-brand-teal">99.9%</p>
            <p class="text-xs text-sogan-slate">Target Uptime System</p>
          </div>
          <div>
            <p class="text-3xl font-extrabold text-brand-amber">Mulai 500rb</p>
            <p class="text-xs text-sogan-slate">Harga Mulai Dari</p>
          </div>
          <div>
            <p class="text-3xl font-extrabold text-brand-emerald">UMKM</p>
            <p class="text-xs text-sogan-slate">Diskon Khusus</p>
          </div>
          <div>
            <p class="text-3xl font-extrabold text-brand-emerald">100%</p>
            <p class="text-xs text-sogan-slate">Responsive Design</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Marquee tech stack -->
    <section class="py-8 lg:py-16 bg-sogan-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="marquee-mask">
          <div class="marquee-track">
            <span v-for="t in techNames" :key="t" class="text-sogan-navy text-xs font-medium uppercase tracking-wider hover:text-brand-amber transition-colors">
              {{ t }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- LAYANAN -->
    <section id="layanan" class="py-20 lg:py-24 bg-white w-full">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mx-auto text-center space-y-4">
          <span class="inline-flex items-center gap-1.5 text-brand-amber font-bold text-xs uppercase tracking-widest bg-brand-amber/10 px-3 py-1 rounded-full border border-brand-amber/20"><AppIcon name="sparkles" class="w-3.5 h-3.5" />Layanan Kami</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Pilih Layanan yang Anda Butuhkan</h2>
          <p class="text-sogan-slate text-sm sm:text-base">Semua paket termasuk desain responsif, SEO dasar, dan pelatihan pengelolaan konten. Diskon khusus untuk UMKM.</p>
        </div>

        <div class="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="s in services" :key="s.title" class="card rounded-2xl p-6 flex flex-col gap-4 border border-sogan-parchment hover:-translate-y-1 hover:shadow-lg transition-all">
            <div class="w-14 h-14 rounded-xl flex items-center justify-center bg-brand-amber/10 text-brand-amber">
              <AppIcon :name="s.icon" class="w-7 h-7" />
            </div>
            <h3 class="text-xl font-bold text-sogan-navy flex-1">{{ s.title }}</h3>
            <p class="text-sm text-sogan-slate leading-relaxed flex-1">{{ s.desc }}</p>
            <div class="mt-3 text-sm flex items-center justify-between">
              <span class="font-bold" :class="s.umkm ? 'text-brand-emerald' : 'text-sogan-navy'">{{ s.price }}</span>
              <span class="font-mono text-sogan-slate text-[10px]">{{ s.tech }}</span>
            </div>
            <button class="w-full py-2.5 rounded-xl text-xs font-bold bg-sogan-parchment hover:bg-brand-amber hover:text-sogan-navy border border-sogan-parchment transition-all" @click="openModalFor(s.title)">
              Konsultasi {{ s.title }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ARSITEKTUR -->
    <section id="arsitektur" class="py-20 lg:py-24 bg-sogan-cream w-full">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mx-auto text-center space-y-4">
          <span class="inline-flex items-center gap-1.5 text-brand-teal font-bold text-xs uppercase tracking-widest bg-brand-teal/10 px-3 py-1 rounded-full border border-brand-teal/20"><AppIcon name="network-wired" class="w-3.5 h-3.5" />Pendekatan Arsitektur</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Microservices atau Modular Monolith</h2>
          <p class="text-sogan-slate text-sm sm:text-base">Kami tidak memaksa satu pendekatan untuk semua proyek. Arsitektur dipilih sesuai skala bisnis dan kebutuhan trafik Anda.</p>
        </div>
        <div class="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="a in arsitekturList" :key="a.title" class="card rounded-2xl p-6 border border-sogan-parchment">
            <div class="w-12 h-12 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-4"><AppIcon :name="a.icon" class="w-6 h-6" /></div>
            <h4 class="font-bold text-sogan-navy text-lg">{{ a.title }}</h4>
            <p class="text-xs text-sogan-slate mt-2 leading-relaxed">{{ a.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- TECH STACK -->
    <section id="tech" class="py-20 lg:py-24 bg-white w-full">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="max-w-3xl mx-auto text-center space-y-4">
          <span class="inline-flex items-center gap-1.5 text-brand-amber font-bold text-xs uppercase tracking-widest bg-brand-amber/10 px-3 py-1 rounded-full border border-brand-amber/20"><AppIcon name="code" class="w-3.5 h-3.5" />Teknologi</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Tech Stack yang Kami Kuasai</h2>
          <p class="text-sogan-slate text-sm sm:text-base">Framework modern dan teruji — dipilih sesuai kebutuhan setiap proyek, bukan sekadar kejar tren.</p>
        </div>
        <div class="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="card rounded-2xl p-6 sm:p-8 border border-sogan-parchment">
            <h3 class="text-lg font-bold text-sogan-navy flex items-center gap-2 mb-4"><AppIcon name="monitor" class="w-5 h-5 text-brand-amber" />Frontend & Mobile</h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="t in techNames" :key="t" class="px-3 py-1.5 rounded-lg text-xs font-mono bg-brand-amber/10 text-brand-amber border border-brand-amber/20">{{ t }}</span>
            </div>
          </div>
          <div class="card rounded-2xl p-6 sm:p-8 border border-sogan-parchment">
            <h3 class="text-lg font-bold text-sogan-navy flex items-center gap-2 mb-4"><AppIcon name="server" class="w-5 h-5 text-brand-teal" />Backend & Infrastruktur</h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="t in techNames" :key="t" class="px-3 py-1.5 rounded-lg text-xs font-mono bg-brand-teal/10 text-brand-teal border border-brand-teal/20">{{ t }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PILAR -->
    <section id="pilar" class="py-20 lg:py-24 bg-sogan-cream w-full">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="max-w-3xl mx-auto text-center space-y-4">
          <span class="inline-flex items-center gap-1.5 text-brand-orange font-bold text-xs uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20"><AppIcon name="shield-check" class="w-3.5 h-3.5" />Cetak Biru Kualitas</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">5 Pilar Sistem Jangka Panjang</h2>
          <p class="text-sogan-slate text-sm sm:text-base">Membangun sistem kompleks bukan hanya soal coding, tetapi tentang perencanaan. Siapkan 5 pilar ini sejak hari pertama.</p>
        </div>

        <div class="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
          <button
            v-for="(p, i) in pilarTabs"
            :key="p.title"
            class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border"
            :class="tab === i ? 'bg-brand-amber text-sogan-navy border-brand-amber shadow-lg' : 'border-sogan-parchment bg-white text-sogan-slate hover:text-sogan-navy hover:border-brand-amber'"
            @click="tab = i"
          >
            {{ p.title }}
          </button>
        </div>

        <div class="mt-8 card rounded-2xl border border-sogan-parchment p-6 sm:p-10 min-h-[280px]">
          <div class="space-y-4">
            <div class="inline-flex items-center gap-2 font-bold" :class="pilarTabs[tab].color">
              <AppIcon :name="pilarTabs[tab].icon" class="w-4 h-4" /> Pilar {{ tab + 1 }}: {{ pilarTabs[tab].title }}
            </div>
            <h3 class="text-2xl font-bold text-sogan-navy">{{ pilarTabs[tab].heading }}</h3>
            <p class="text-sogan-slate text-sm leading-relaxed">{{ pilarTabs[tab].body }}</p>
            <ul class="space-y-2 text-xs sm:text-sm text-sogan-slate font-medium">
              <li v-for="b in pilarTabs[tab].bullets" :key="b" class="flex items-center gap-2"><AppIcon name="circle-check" class="w-3.5 h-3.5 text-brand-emerald shrink-0" />{{ b }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- UMKM BANNER -->
    <section id="umkm" class="py-16 bg-brand-amber w-full">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <span class="inline-flex items-center gap-1.5 bg-white/20 text-sogan-navy font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full"><AppIcon name="users" class="w-3.5 h-3.5" />Khusus UMKM</span>
          <h2 class="text-3xl font-extrabold text-sogan-navy mt-4">Punya Usaha Kecil? Kami Kasih Diskon.</h2>
          <p class="text-sogan-navy/80 text-sm leading-relaxed mt-3">Dulur Digital percaya UMKM adalah tulang punggung ekonomi. Karena itu kami memberikan <strong>diskon khusus</strong> untuk pelaku UMKM — website profesional dengan harga mulai <strong>Rp 500rb</strong>, tanpa biaya tersembunyi.</p>
        </div>
        <ul class="space-y-3 text-sm text-sogan-navy">
          <li class="flex items-center gap-3"><AppIcon name="circle-check" class="w-5 h-5 shrink-0" />Website profil usaha + katalog produk</li>
          <li class="flex items-center gap-3"><AppIcon name="circle-check" class="w-5 h-5 shrink-0" />Terhubung WhatsApp untuk order masuk</li>
          <li class="flex items-center gap-3"><AppIcon name="circle-check" class="w-5 h-5 shrink-0" />Pelatihan update konten sendiri</li>
          <li class="flex items-center gap-3"><AppIcon name="circle-check" class="w-5 h-5 shrink-0" />Bonus konsultasi pemasaran digital</li>
        </ul>
      </div>
    </section>

    <!-- KALKULATOR -->
    <section id="kalkulator" class="py-20 lg:py-24 bg-white w-full">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="max-w-5xl mx-auto card rounded-3xl p-6 sm:p-10 border border-sogan-parchment space-y-8">
          <div class="text-center space-y-2">
            <span class="inline-flex items-center gap-1.5 text-brand-amber font-bold text-xs uppercase tracking-widest"><AppIcon name="calculator" class="w-3.5 h-3.5" />Simulasi Transparan</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-sogan-navy">Kalkulator Estimasi Proyek</h2>
            <p class="text-sogan-slate text-xs sm:text-sm">Pilih kebutuhan Anda untuk mendapat perkiraan biaya, waktu pengerjaan, dan rekomendasi teknologi.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div class="space-y-6">
              <div>
                <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Tipe Proyek</label>
                <select v-model="estType" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm text-sogan-navy focus:border-brand-amber outline-none">
                  <option v-for="t in types" :key="t.v" :value="t.v">{{ t.label }}</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Skala Kompleksitas</label>
                <select v-model="estScale" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm text-sogan-navy focus:border-brand-amber outline-none">
                  <option v-for="s in scales" :key="s.v" :value="s.v">{{ s.label }}</option>
                </select>
              </div>
              <div>
                <div class="flex justify-between items-center mb-2">
                  <label class="text-xs font-bold text-sogan-slate uppercase tracking-wider">Urgensi Waktu</label>
                  <span class="text-xs font-bold text-brand-amber">{{ urgencyList[estUrgency - 1] }}</span>
                </div>
                <input type="range" v-model.number="estUrgency" min="1" max="3" step="1" class="w-full accent-brand-amber cursor-pointer" />
                <div class="flex justify-between text-[10px] text-sogan-slate mt-1">
                  <span>Standar</span><span>Cepat</span><span>Kilat</span>
                </div>
              </div>
            </div>

            <div class="bg-sogan-cream border border-brand-amber/30 rounded-2xl p-6 space-y-5">
              <h4 class="text-sm font-bold text-brand-amber uppercase tracking-wider border-b border-sogan-parchment pb-3">
                <AppIcon name="chart-pie" class="w-4 h-4 mr-2 inline" />Hasil Estimasi
              </h4>
              <div>
                <span class="text-xs text-sogan-slate block">Perkiraan Biaya:</span>
                <span class="text-2xl sm:text-3xl font-extrabold text-sogan-navy">Rp {{ Math.round(priceMin).toLocaleString("id-ID") }} – Rp {{ Math.round(priceMax).toLocaleString("id-ID") }}</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div class="p-3 bg-white rounded-xl border border-sogan-parchment">
                  <span class="text-sogan-slate block">Estimasi Waktu:</span>
                  <span class="font-bold text-brand-teal text-sm">{{ estTime }}</span>
                </div>
                <div class="p-3 bg-white rounded-xl border border-sogan-parchment">
                  <span class="text-sogan-slate block">Stack Rekomendasi:</span>
                  <span class="font-bold text-brand-emerald text-xs">{{ estStack }}</span>
                </div>
              </div>
              <div class="text-[11px] text-sogan-slate leading-relaxed">
                <AppIcon name="circle-info" class="w-3.5 h-3.5 text-brand-amber mr-1 inline" />
                Harga di atas estimasi awal; final setelah diskusi kebutuhan. Diskon UMKM dihitung terpisah saat konsultasi.
              </div>
              <button class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber via-brand-orange to-brand-rose text-white shadow-md hover:scale-[1.01] transition text-xs uppercase tracking-wider" @click="sendWA">
                <AppIcon name="message-circle" class="w-4 h-4 mr-2 inline" />Kirim Estimasi ke WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TENTANG -->
    <section id="tentang" class="py-20 lg:py-24 bg-sogan-cream w-full">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-6">
            <span class="inline-flex items-center gap-1.5 text-brand-orange font-bold text-xs uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20"><AppIcon name="handshake" class="w-3.5 h-3.5" />Tentang Kami</span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Diperlakukan Seperti Keluarga Sendiri</h2>
            <p class="text-sogan-slate text-sm leading-relaxed">"Dulur" berarti saudara. Kami memperlakukan setiap proyek klien seperti membangun produk milik saudara sendiri: transparan, bertanggung jawab, dan mengutamakan kualitas. Berbasis di Kuningan, Jawa Barat, Indonesia — melayani klien di seluruh nusantara.</p>
            <div class="card rounded-2xl p-5 border border-sogan-parchment space-y-3 pt-4">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-full bg-gradient-to-r from-brand-amber to-brand-orange flex items-center justify-center font-bold text-sogan-navy">DK</div>
                <div>
                  <p class="font-bold text-sogan-navy">Dwiki Kurniawan</p>
                  <p class="text-xs text-sogan-slate">CEO / Founder Dulur Digital</p>
                </div>
              </div>
              <div class="grid sm:grid-cols-2 gap-3 text-xs text-sogan-slate pt-2 border-t border-sogan-parchment">
                <p><AppIcon name="phone" class="w-3.5 h-3.5 text-brand-amber mr-2 inline" />0821-1812-5430</p>
                <p><AppIcon name="map-pin" class="w-3.5 h-3.5 text-brand-amber mr-2 inline" />Kuningan, Jawa Barat, Indonesia</p>
              </div>
            </div>
          </div>
          <div class="lg:col-span-5">
            <ul class="space-y-4">
              <li v-for="b in [['smartphone','Kode & Desain Mobile-First','Semua produk dibangun responsif: mulus di HP, tablet, dan desktop.'],['code','Full Handover Kode','Repository & hak cipta 100% milik Anda, lengkap dengan panduan deploy.'],['headset','Garansi & Pendampingan','Perbaikan bug pasca-rilis dan pendampingan maintenance sesuai SLA.']]" :key="b[1]" class="card rounded-2xl p-5 border border-sogan-parchment flex items-start gap-4">
                <div class="p-2.5 rounded-xl bg-brand-amber/10 text-brand-amber shrink-0"><AppIcon :name="b[0]" class="w-5 h-5" /></div>
                <div>
                  <h4 class="font-bold text-sogan-navy text-sm">{{ b[1] }}</h4>
                  <p class="text-xs text-sogan-slate mt-1">{{ b[2] }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section id="cta" class="py-20 bg-white w-full">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Siap Punya Website Profesional?</h2>
        <p class="text-sogan-slate text-sm">Konsultasi gratis, tanpa komitmen. Ceritakan kebutuhan Anda, kami bantu wujudkan.</p>
        <button class="px-10 py-5 rounded-2xl font-bold bg-gradient-to-r from-brand-amber via-brand-orange to-brand-rose text-white shadow-xl hover:scale-105 transition-all text-sm uppercase tracking-wider" @click="openModalFor('Konsultasi Umum')">
          <AppIcon name="message-circle" class="w-4 h-4 mr-2 inline" />Konsultasi WhatsApp Gratis
        </button>
      </div>
    </section>

    <!-- MODAL -->
    <div v-if="modalVisible" class="fixed inset-0 z-50 bg-sogan-navy/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="card rounded-2xl p-6 border border-sogan-parchment max-w-md w-full relative space-y-4 shadow-2xl bg-white">
        <button class="absolute top-4 right-4 text-sogan-slate hover:text-sogan-navy" @click="closeModal"><AppIcon name="x" class="w-5 h-5" /></button>
        <h3 class="text-xl font-bold text-sogan-navy flex items-center gap-2"><AppIcon name="comments" class="w-5 h-5 text-brand-amber" /> Form Konsultasi</h3>
        <p class="text-xs text-sogan-slate">Isi data Anda, tim Dulur Digital merespons langsung ke WhatsApp.</p>
        <form class="space-y-4 text-xs" @submit.prevent="sendConsultWA">
          <div>
            <label class="block text-sogan-slate font-semibold mb-1">Nama / Perusahaan</label>
            <input v-model="modalForm.name" required type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg p-3 text-sogan-navy focus:outline-none focus:border-brand-amber" placeholder="Contoh: Mas Budi / Warung Bu Sari" />
          </div>
          <div>
            <label class="block text-sogan-slate font-semibold mb-1">Layanan yang Diminati</label>
            <select v-model="modalForm.service" class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg p-3 text-sogan-navy focus:outline-none focus:border-brand-amber">
              <option v-for="s in services" :key="s.title" :value="s.title">{{ s.title }}</option>
              <option value="Konsultasi Umum">Konsultasi Umum</option>
            </select>
          </div>
          <div>
            <label class="block text-sogan-slate font-semibold mb-1">Kebutuhan Singkat</label>
            <textarea v-model="modalForm.detail" rows="3" required class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg p-3 text-sogan-navy focus:outline-none focus:border-brand-amber" placeholder="Contoh: punya toko baju, mau toko online bisa COD"></textarea>
          </div>
          <button type="submit" class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber to-brand-orange text-sogan-navy shadow-md hover:scale-[1.01] transition text-xs uppercase tracking-wider">
            <AppIcon name="message-circle" class="w-4 h-4 mr-2 inline" />Lanjut ke WhatsApp
          </button>
        </form>
      </div>
    </div>
  </div>
</template>