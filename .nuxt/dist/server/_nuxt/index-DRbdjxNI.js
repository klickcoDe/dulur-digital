import { _ as _sfc_main$1 } from "./AppIcon-C2RgkcCQ.js";
import { defineComponent, ref, reactive, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { _ as _imports_0 } from "./_virtual_public-5jejAU0w.js";
import { a as useSeoMeta } from "../server.mjs";
import "lucide-vue-next";
import "#internal/nuxt/paths";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ofetch/dist/node.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/hookable/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/unctx/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/defu/dist/defu.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ufo/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/@unhead/vue/dist/index.mjs";
const HARGA_MIN = 5e5;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Dulur Digital | Jasa Pembuatan Website Company Profile, Toko Online, Portal Berita & UMKM" });
    const estType = ref("company");
    const estScale = ref("1");
    const estUrgency = ref(1);
    const modalVisible = ref(false);
    const modalForm = reactive({ name: "", service: "Company Profile", detail: "" });
    const types = [
      { v: "company", label: "Company Profile", price: 5e5, weeks: 2, stack: "Nuxt.js / Laravel" },
      { v: "toko", label: "Toko Online / E-Commerce", price: 15e5, weeks: 4, stack: "Next.js / Laravel" },
      { v: "portal", label: "Portal Berita", price: 1e6, weeks: 3, stack: "Nuxt.js / Laravel" },
      { v: "landing", label: "Landing Page", price: 5e5, weeks: 1.5, stack: "React / Next.js" },
      { v: "sekolah", label: "Web Sekolah", price: 1e6, weeks: 3, stack: "Nuxt.js / Laravel" },
      { v: "mobile", label: "Mobile Apps (Android & iOS)", price: 8e6, weeks: 6, stack: "Flutter / React Native / Jetpack Compose" },
      { v: "refactor", label: "Refactoring & Perbaikan Kode", price: 3e6, weeks: 2, stack: "Go / Node.js" }
    ];
    const scales = [
      { v: "1", label: "Sederhana (fitur standar, UI clean)", mult: 1 },
      { v: "1.5", label: "Menengah (CMS, multi-user, integrasi API)", mult: 1.5 },
      { v: "2.5", label: "Kompleks (payment, dashboard, skala besar)", mult: 2.5 }
    ];
    const urgencyList = ["Standar (Normal)", "Cepat (+20%)", "Kilat / Prioritas (+50%)"];
    const typeInfo = computed(() => types.find((t) => t.v === estType.value));
    const scaleInfo = computed(() => scales.find((s) => s.v === estScale.value));
    const priceMin = computed(() => Math.max(HARGA_MIN, typeInfo.value.price * scaleInfo.value.mult));
    const priceMax = computed(() => priceMin.value * 1.4);
    const estTime = computed(() => {
      let w = typeInfo.value.weeks * scaleInfo.value.mult;
      if (estUrgency.value === 2) w *= 0.8;
      if (estUrgency.value === 3) w *= 0.5;
      return `${Math.ceil(w)} - ${Math.ceil(w + 1.5)} Minggu`;
    });
    const estStack = computed(() => typeInfo.value.stack);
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppIcon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative" }, _attrs))}><section id="hero" class="relative overflow-hidden bg-gradient-to-b from-sogan-cream to-white py-24 lg:py-32"><div class="absolute inset-0 -z-10"></div><img${ssrRenderAttr("src", _imports_0)} alt="Dulur Digital" class="absolute top-1/2 -translate-y-1/2 -right-40 w-[400px] sm:w-[600px] lg:w-[1000px] h-auto max-w-none z-0 pointer-events-none select-none"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sogan-parchment bg-white text-sogan-slate text-xs font-medium mb-8"><span class="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span><span>Mitra Digital &amp; Software Standard Industri</span></span><h1 class="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-none mb-8"> Membangun Aplikasi <span class="text-gradient">Skala Besar</span> dengan Sentuhan Keramahan Persaudaraan. </h1><p class="text-sogan-slate text-lg leading-relaxed mb-8 max-w-2xl"><strong class="text-sogan-navy">Dulur Digital</strong> hadir sebagai <em>dulur</em> (saudara) teknis Anda. Kami melayani pembuatan <strong>Website, Aplikasi SaaS, Mobile Apps</strong>, hingga pendampingan rekayasa modern berstandar enterprise. </p><div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2"><a href="#kalkulator" class="px-8 py-4 rounded-2xl font-bold bg-gradient-to-r from-brand-amber to-[#B8943F] text-sogan-navy shadow-lg shadow-brand-amber/20 hover:scale-[1.03] transition-all text-center inline-flex items-center gap-3"> Hitung Estimasi Proyek `);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "calculator",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`</a><a href="#layanan" class="px-8 py-4 rounded-2xl font-semibold border-2 border-sogan-parchment bg-white hover:border-brand-amber transition-all text-center inline-flex items-center gap-3"> Lihat Layanan Kami `);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "layout-grid",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`</a></div><div class="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center border-t border-sogan-parchment mt-12"><div><p class="text-3xl font-extrabold text-brand-teal">99.9%</p><p class="text-xs text-sogan-slate">Target Uptime System</p></div><div><p class="text-3xl font-extrabold text-brand-amber">Mulai 500rb</p><p class="text-xs text-sogan-slate">Harga Mulai Dari</p></div><div><p class="text-3xl font-extrabold text-brand-emerald">UMKM</p><p class="text-xs text-sogan-slate">Diskon Khusus</p></div><div><p class="text-3xl font-extrabold text-brand-emerald">100%</p><p class="text-xs text-sogan-slate">Responsive Design</p></div></div></div></section><section class="py-8 lg:py-16 bg-sogan-cream"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="marquee-mask"><div class="marquee-track"><!--[-->`);
      ssrRenderList(techNames, (t) => {
        _push(`<span class="text-sogan-navy text-xs font-medium uppercase tracking-wider hover:text-brand-amber transition-colors">${ssrInterpolate(t)}</span>`);
      });
      _push(`<!--]--></div></div></div></section><section id="layanan" class="py-20 lg:py-24 bg-white w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="max-w-3xl mx-auto text-center space-y-4"><span class="inline-flex items-center gap-1.5 text-brand-amber font-bold text-xs uppercase tracking-widest bg-brand-amber/10 px-3 py-1 rounded-full border border-brand-amber/20">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "sparkles",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Layanan Kami</span><h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Pilih Layanan yang Anda Butuhkan</h2><p class="text-sogan-slate text-sm sm:text-base">Semua paket termasuk desain responsif, SEO dasar, dan pelatihan pengelolaan konten. Diskon khusus untuk UMKM.</p></div><div class="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(services, (s) => {
        _push(`<div class="card rounded-2xl p-6 flex flex-col gap-4 border border-sogan-parchment hover:-translate-y-1 hover:shadow-lg transition-all"><div class="w-14 h-14 rounded-xl flex items-center justify-center bg-brand-amber/10 text-brand-amber">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: s.icon,
          class: "w-7 h-7"
        }, null, _parent));
        _push(`</div><h3 class="text-xl font-bold text-sogan-navy flex-1">${ssrInterpolate(s.title)}</h3><p class="text-sm text-sogan-slate leading-relaxed flex-1">${ssrInterpolate(s.desc)}</p><div class="mt-3 text-sm flex items-center justify-between"><span class="${ssrRenderClass([s.umkm ? "text-brand-emerald" : "text-sogan-navy", "font-bold"])}">${ssrInterpolate(s.price)}</span><span class="font-mono text-sogan-slate text-[10px]">${ssrInterpolate(s.tech)}</span></div><button class="w-full py-2.5 rounded-xl text-xs font-bold bg-sogan-parchment hover:bg-brand-amber hover:text-sogan-navy border border-sogan-parchment transition-all"> Konsultasi ${ssrInterpolate(s.title)}</button></div>`);
      });
      _push(`<!--]--></div></div></section><section id="arsitektur" class="py-20 lg:py-24 bg-sogan-cream w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="max-w-3xl mx-auto text-center space-y-4"><span class="inline-flex items-center gap-1.5 text-brand-teal font-bold text-xs uppercase tracking-widest bg-brand-teal/10 px-3 py-1 rounded-full border border-brand-teal/20">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "network-wired",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Pendekatan Arsitektur</span><h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Microservices atau Modular Monolith</h2><p class="text-sogan-slate text-sm sm:text-base">Kami tidak memaksa satu pendekatan untuk semua proyek. Arsitektur dipilih sesuai skala bisnis dan kebutuhan trafik Anda.</p></div><div class="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(arsitekturList, (a) => {
        _push(`<div class="card rounded-2xl p-6 border border-sogan-parchment"><div class="w-12 h-12 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-4">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: a.icon,
          class: "w-6 h-6"
        }, null, _parent));
        _push(`</div><h4 class="font-bold text-sogan-navy text-lg">${ssrInterpolate(a.title)}</h4><p class="text-xs text-sogan-slate mt-2 leading-relaxed">${ssrInterpolate(a.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section id="tech" class="py-20 lg:py-24 bg-white w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6"><div class="max-w-3xl mx-auto text-center space-y-4"><span class="inline-flex items-center gap-1.5 text-brand-amber font-bold text-xs uppercase tracking-widest bg-brand-amber/10 px-3 py-1 rounded-full border border-brand-amber/20">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "code",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Teknologi</span><h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Tech Stack yang Kami Kuasai</h2><p class="text-sogan-slate text-sm sm:text-base">Framework modern dan teruji — dipilih sesuai kebutuhan setiap proyek, bukan sekadar kejar tren.</p></div><div class="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8"><div class="card rounded-2xl p-6 sm:p-8 border border-sogan-parchment"><h3 class="text-lg font-bold text-sogan-navy flex items-center gap-2 mb-4">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "monitor",
        class: "w-5 h-5 text-brand-amber"
      }, null, _parent));
      _push(`Frontend &amp; Mobile</h3><div class="flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(techNames, (t) => {
        _push(`<span class="px-3 py-1.5 rounded-lg text-xs font-mono bg-brand-amber/10 text-brand-amber border border-brand-amber/20">${ssrInterpolate(t)}</span>`);
      });
      _push(`<!--]--></div></div><div class="card rounded-2xl p-6 sm:p-8 border border-sogan-parchment"><h3 class="text-lg font-bold text-sogan-navy flex items-center gap-2 mb-4">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "server",
        class: "w-5 h-5 text-brand-teal"
      }, null, _parent));
      _push(`Backend &amp; Infrastruktur</h3><div class="flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(techNames, (t) => {
        _push(`<span class="px-3 py-1.5 rounded-lg text-xs font-mono bg-brand-teal/10 text-brand-teal border border-brand-teal/20">${ssrInterpolate(t)}</span>`);
      });
      _push(`<!--]--></div></div></div></div></section><section id="pilar" class="py-20 lg:py-24 bg-sogan-cream w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6"><div class="max-w-3xl mx-auto text-center space-y-4"><span class="inline-flex items-center gap-1.5 text-brand-orange font-bold text-xs uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "shield-check",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Cetak Biru Kualitas</span><h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">5 Pilar Sistem Jangka Panjang</h2><p class="text-sogan-slate text-sm sm:text-base">Membangun sistem kompleks bukan hanya soal coding, tetapi tentang perencanaan. Siapkan 5 pilar ini sejak hari pertama.</p></div><div class="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3"><!--[-->`);
      ssrRenderList(pilarTabs, (p, i) => {
        _push(`<button class="${ssrRenderClass([unref(tab) === i ? "bg-brand-amber text-sogan-navy border-brand-amber shadow-lg" : "border-sogan-parchment bg-white text-sogan-slate hover:text-sogan-navy hover:border-brand-amber", "px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border"])}">${ssrInterpolate(p.title)}</button>`);
      });
      _push(`<!--]--></div><div class="mt-8 card rounded-2xl border border-sogan-parchment p-6 sm:p-10 min-h-[280px]"><div class="space-y-4"><div class="${ssrRenderClass([pilarTabs[unref(tab)].color, "inline-flex items-center gap-2 font-bold"])}">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: pilarTabs[unref(tab)].icon,
        class: "w-4 h-4"
      }, null, _parent));
      _push(` Pilar ${ssrInterpolate(unref(tab) + 1)}: ${ssrInterpolate(pilarTabs[unref(tab)].title)}</div><h3 class="text-2xl font-bold text-sogan-navy">${ssrInterpolate(pilarTabs[unref(tab)].heading)}</h3><p class="text-sogan-slate text-sm leading-relaxed">${ssrInterpolate(pilarTabs[unref(tab)].body)}</p><ul class="space-y-2 text-xs sm:text-sm text-sogan-slate font-medium"><!--[-->`);
      ssrRenderList(pilarTabs[unref(tab)].bullets, (b) => {
        _push(`<li class="flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: "circle-check",
          class: "w-3.5 h-3.5 text-brand-emerald shrink-0"
        }, null, _parent));
        _push(`${ssrInterpolate(b)}</li>`);
      });
      _push(`<!--]--></ul></div></div></div></section><section id="umkm" class="py-16 bg-brand-amber w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-center"><div><span class="inline-flex items-center gap-1.5 bg-white/20 text-sogan-navy font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "users",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Khusus UMKM</span><h2 class="text-3xl font-extrabold text-sogan-navy mt-4">Punya Usaha Kecil? Kami Kasih Diskon.</h2><p class="text-sogan-navy/80 text-sm leading-relaxed mt-3">Dulur Digital percaya UMKM adalah tulang punggung ekonomi. Karena itu kami memberikan <strong>diskon khusus</strong> untuk pelaku UMKM — website profesional dengan harga mulai <strong>Rp 500rb</strong>, tanpa biaya tersembunyi.</p></div><ul class="space-y-3 text-sm text-sogan-navy"><li class="flex items-center gap-3">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "circle-check",
        class: "w-5 h-5 shrink-0"
      }, null, _parent));
      _push(`Website profil usaha + katalog produk</li><li class="flex items-center gap-3">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "circle-check",
        class: "w-5 h-5 shrink-0"
      }, null, _parent));
      _push(`Terhubung WhatsApp untuk order masuk</li><li class="flex items-center gap-3">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "circle-check",
        class: "w-5 h-5 shrink-0"
      }, null, _parent));
      _push(`Pelatihan update konten sendiri</li><li class="flex items-center gap-3">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "circle-check",
        class: "w-5 h-5 shrink-0"
      }, null, _parent));
      _push(`Bonus konsultasi pemasaran digital</li></ul></div></section><section id="kalkulator" class="py-20 lg:py-24 bg-white w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6"><div class="max-w-5xl mx-auto card rounded-3xl p-6 sm:p-10 border border-sogan-parchment space-y-8"><div class="text-center space-y-2"><span class="inline-flex items-center gap-1.5 text-brand-amber font-bold text-xs uppercase tracking-widest">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "calculator",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Simulasi Transparan</span><h2 class="text-2xl sm:text-3xl font-extrabold text-sogan-navy">Kalkulator Estimasi Proyek</h2><p class="text-sogan-slate text-xs sm:text-sm">Pilih kebutuhan Anda untuk mendapat perkiraan biaya, waktu pengerjaan, dan rekomendasi teknologi.</p></div><div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"><div class="space-y-6"><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Tipe Proyek</label><select class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm text-sogan-navy focus:border-brand-amber outline-none"><!--[-->`);
      ssrRenderList(types, (t) => {
        _push(`<option${ssrRenderAttr("value", t.v)}${ssrIncludeBooleanAttr(Array.isArray(unref(estType)) ? ssrLooseContain(unref(estType), t.v) : ssrLooseEqual(unref(estType), t.v)) ? " selected" : ""}>${ssrInterpolate(t.label)}</option>`);
      });
      _push(`<!--]--></select></div><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Skala Kompleksitas</label><select class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm text-sogan-navy focus:border-brand-amber outline-none"><!--[-->`);
      ssrRenderList(scales, (s) => {
        _push(`<option${ssrRenderAttr("value", s.v)}${ssrIncludeBooleanAttr(Array.isArray(unref(estScale)) ? ssrLooseContain(unref(estScale), s.v) : ssrLooseEqual(unref(estScale), s.v)) ? " selected" : ""}>${ssrInterpolate(s.label)}</option>`);
      });
      _push(`<!--]--></select></div><div><div class="flex justify-between items-center mb-2"><label class="text-xs font-bold text-sogan-slate uppercase tracking-wider">Urgensi Waktu</label><span class="text-xs font-bold text-brand-amber">${ssrInterpolate(urgencyList[unref(estUrgency) - 1])}</span></div><input type="range"${ssrRenderAttr("value", unref(estUrgency))} min="1" max="3" step="1" class="w-full accent-brand-amber cursor-pointer"><div class="flex justify-between text-[10px] text-sogan-slate mt-1"><span>Standar</span><span>Cepat</span><span>Kilat</span></div></div></div><div class="bg-sogan-cream border border-brand-amber/30 rounded-2xl p-6 space-y-5"><h4 class="text-sm font-bold text-brand-amber uppercase tracking-wider border-b border-sogan-parchment pb-3">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "chart-pie",
        class: "w-4 h-4 mr-2 inline"
      }, null, _parent));
      _push(`Hasil Estimasi </h4><div><span class="text-xs text-sogan-slate block">Perkiraan Biaya:</span><span class="text-2xl sm:text-3xl font-extrabold text-sogan-navy">Rp ${ssrInterpolate(Math.round(unref(priceMin)).toLocaleString("id-ID"))} – Rp ${ssrInterpolate(Math.round(unref(priceMax)).toLocaleString("id-ID"))}</span></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"><div class="p-3 bg-white rounded-xl border border-sogan-parchment"><span class="text-sogan-slate block">Estimasi Waktu:</span><span class="font-bold text-brand-teal text-sm">${ssrInterpolate(unref(estTime))}</span></div><div class="p-3 bg-white rounded-xl border border-sogan-parchment"><span class="text-sogan-slate block">Stack Rekomendasi:</span><span class="font-bold text-brand-emerald text-xs">${ssrInterpolate(unref(estStack))}</span></div></div><div class="text-[11px] text-sogan-slate leading-relaxed">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "circle-info",
        class: "w-3.5 h-3.5 text-brand-amber mr-1 inline"
      }, null, _parent));
      _push(` Harga di atas estimasi awal; final setelah diskusi kebutuhan. Diskon UMKM dihitung terpisah saat konsultasi. </div><button class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber via-brand-orange to-brand-rose text-white shadow-md hover:scale-[1.01] transition text-xs uppercase tracking-wider">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "message-circle",
        class: "w-4 h-4 mr-2 inline"
      }, null, _parent));
      _push(`Kirim Estimasi ke WhatsApp </button></div></div></div></div></section><section id="tentang" class="py-20 lg:py-24 bg-sogan-cream w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6"><div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"><div class="lg:col-span-7 space-y-6"><span class="inline-flex items-center gap-1.5 text-brand-orange font-bold text-xs uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "handshake",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Tentang Kami</span><h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Diperlakukan Seperti Keluarga Sendiri</h2><p class="text-sogan-slate text-sm leading-relaxed">&quot;Dulur&quot; berarti saudara. Kami memperlakukan setiap proyek klien seperti membangun produk milik saudara sendiri: transparan, bertanggung jawab, dan mengutamakan kualitas. Berbasis di Kuningan, Jawa Barat, Indonesia — melayani klien di seluruh nusantara.</p><div class="card rounded-2xl p-5 border border-sogan-parchment space-y-3 pt-4"><div class="flex items-center gap-3 mb-3"><div class="w-10 h-10 rounded-full bg-gradient-to-r from-brand-amber to-brand-orange flex items-center justify-center font-bold text-sogan-navy">DK</div><div><p class="font-bold text-sogan-navy">Dwiki Kurniawan</p><p class="text-xs text-sogan-slate">CEO / Founder Dulur Digital</p></div></div><div class="grid sm:grid-cols-2 gap-3 text-xs text-sogan-slate pt-2 border-t border-sogan-parchment"><p>`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "phone",
        class: "w-3.5 h-3.5 text-brand-amber mr-2 inline"
      }, null, _parent));
      _push(`0821-1812-5430</p><p>`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "map-pin",
        class: "w-3.5 h-3.5 text-brand-amber mr-2 inline"
      }, null, _parent));
      _push(`Kuningan, Jawa Barat, Indonesia</p></div></div></div><div class="lg:col-span-5"><ul class="space-y-4"><!--[-->`);
      ssrRenderList([["smartphone", "Kode & Desain Mobile-First", "Semua produk dibangun responsif: mulus di HP, tablet, dan desktop."], ["code", "Full Handover Kode", "Repository & hak cipta 100% milik Anda, lengkap dengan panduan deploy."], ["headset", "Garansi & Pendampingan", "Perbaikan bug pasca-rilis dan pendampingan maintenance sesuai SLA."]], (b) => {
        _push(`<li class="card rounded-2xl p-5 border border-sogan-parchment flex items-start gap-4"><div class="p-2.5 rounded-xl bg-brand-amber/10 text-brand-amber shrink-0">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: b[0],
          class: "w-5 h-5"
        }, null, _parent));
        _push(`</div><div><h4 class="font-bold text-sogan-navy text-sm">${ssrInterpolate(b[1])}</h4><p class="text-xs text-sogan-slate mt-1">${ssrInterpolate(b[2])}</p></div></li>`);
      });
      _push(`<!--]--></ul></div></div></div></section><section id="cta" class="py-20 bg-white w-full"><div class="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6"><h2 class="text-3xl sm:text-4xl font-extrabold text-sogan-navy">Siap Punya Website Profesional?</h2><p class="text-sogan-slate text-sm">Konsultasi gratis, tanpa komitmen. Ceritakan kebutuhan Anda, kami bantu wujudkan.</p><button class="px-10 py-5 rounded-2xl font-bold bg-gradient-to-r from-brand-amber via-brand-orange to-brand-rose text-white shadow-xl hover:scale-105 transition-all text-sm uppercase tracking-wider">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "message-circle",
        class: "w-4 h-4 mr-2 inline"
      }, null, _parent));
      _push(`Konsultasi WhatsApp Gratis </button></div></section>`);
      if (unref(modalVisible)) {
        _push(`<div class="fixed inset-0 z-50 bg-sogan-navy/80 backdrop-blur-sm flex items-center justify-center p-4"><div class="card rounded-2xl p-6 border border-sogan-parchment max-w-md w-full relative space-y-4 shadow-2xl bg-white"><button class="absolute top-4 right-4 text-sogan-slate hover:text-sogan-navy">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: "x",
          class: "w-5 h-5"
        }, null, _parent));
        _push(`</button><h3 class="text-xl font-bold text-sogan-navy flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: "comments",
          class: "w-5 h-5 text-brand-amber"
        }, null, _parent));
        _push(` Form Konsultasi</h3><p class="text-xs text-sogan-slate">Isi data Anda, tim Dulur Digital merespons langsung ke WhatsApp.</p><form class="space-y-4 text-xs"><div><label class="block text-sogan-slate font-semibold mb-1">Nama / Perusahaan</label><input${ssrRenderAttr("value", unref(modalForm).name)} required type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg p-3 text-sogan-navy focus:outline-none focus:border-brand-amber" placeholder="Contoh: Mas Budi / Warung Bu Sari"></div><div><label class="block text-sogan-slate font-semibold mb-1">Layanan yang Diminati</label><select class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg p-3 text-sogan-navy focus:outline-none focus:border-brand-amber"><!--[-->`);
        ssrRenderList(services, (s) => {
          _push(`<option${ssrRenderAttr("value", s.title)}${ssrIncludeBooleanAttr(Array.isArray(unref(modalForm).service) ? ssrLooseContain(unref(modalForm).service, s.title) : ssrLooseEqual(unref(modalForm).service, s.title)) ? " selected" : ""}>${ssrInterpolate(s.title)}</option>`);
        });
        _push(`<!--]--><option value="Konsultasi Umum"${ssrIncludeBooleanAttr(Array.isArray(unref(modalForm).service) ? ssrLooseContain(unref(modalForm).service, "Konsultasi Umum") : ssrLooseEqual(unref(modalForm).service, "Konsultasi Umum")) ? " selected" : ""}>Konsultasi Umum</option></select></div><div><label class="block text-sogan-slate font-semibold mb-1">Kebutuhan Singkat</label><textarea rows="3" required class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg p-3 text-sogan-navy focus:outline-none focus:border-brand-amber" placeholder="Contoh: punya toko baju, mau toko online bisa COD">${ssrInterpolate(unref(modalForm).detail)}</textarea></div><button type="submit" class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber to-brand-orange text-sogan-navy shadow-md hover:scale-[1.01] transition text-xs uppercase tracking-wider">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: "message-circle",
          class: "w-4 h-4 mr-2 inline"
        }, null, _parent));
        _push(`Lanjut ke WhatsApp </button></form></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-DRbdjxNI.js.map
