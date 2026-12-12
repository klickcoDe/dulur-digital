<script setup lang="ts">
useReveal();

const { user, refreshUser, logout: doLogout } = useAuth();
const menuOpen = ref(false);
const scrolled = ref(false);
const scrollPct = ref(0);
const showBackToTop = ref(false);

const nav = [
  { to: "/", label: "Beranda" },
  { to: "/layanan", label: "Layanan" },
  { to: "/kalkulator", label: "Estimasi" },
  { to: "/tentang", label: "Tentang" },
  { to: "/kontak", label: "Kontak" }
];

const route = useRoute();
const isActive = (to: string) => route.fullPath === to || (to !== "/" && route.fullPath.startsWith(to));

function onScroll() {
  const y = window.scrollY;
  scrolled.value = y > 8;
  showBackToTop.value = y > 400;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  scrollPct.value = h > 0 ? Math.min(100, Math.round((y / h) * 100)) : 0;
}

onMounted(() => {
  refreshUser();
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});
onUnmounted(() => window.removeEventListener("scroll", onScroll));

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function logout() {
  await doLogout();
  await navigateTo("/");
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-sogan-navy selection:bg-brand-amber selection:text-sogan-navy overflow-x-hidden">
    <div class="fixed top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-brand-amber to-brand-orange transition-all duration-100" :style="{ width: scrollPct + '%' }"></div>

    <header class="sticky top-0 z-50 border-b backdrop-blur bg-white/90 transition-colors duration-300" :class="scrolled ? 'border-brand-amber/40 shadow-md shadow-brand-amber/10' : 'border-sogan-parchment'">
      <AppNavMotif />
      <AppNavMotif flip />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between relative z-10 gap-4">
        <NuxtLink to="/" class="flex items-center gap-3 group shrink-0">
          <img src="/logo-dulur.png" alt="Dulur Digital" class="h-12 sm:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300" />
          <div class="hidden sm:block group-hover:translate-x-0.5 transition-transform duration-300 text-sm">
            <span class="font-display font-bold text-lg tracking-tight text-sogan-navy leading-none">Dulur Digital</span>
            <span class="block font-mono text-[9px] uppercase tracking-widest text-brand-amber">software house</span>
          </div>
        </NuxtLink>

        <nav class="hidden lg:flex items-center gap-1 text-sm font-medium">
          <NuxtLink v-for="n in nav" :key="n.to" :to="n.to"
            class="relative px-3 py-2 rounded-lg text-sogan-slate hover:text-sogan-navy hover:bg-sogan-navy/5 transition-all"
            :class="isActive(n.to) ? 'text-sogan-navy font-semibold bg-sogan-navy/5' : ''">
            {{ n.label }}
          </NuxtLink>
        </nav>

        <!-- PROFIL saat login -->
        <div v-if="user" class="flex items-center gap-2">
          <NuxtLink to="/profile" class="flex items-center gap-2 rounded-xl border border-sogan-parchment px-2.5 py-1.5 hover:border-brand-amber transition-colors">
            <span class="w-8 h-8 rounded-full bg-gradient-to-br from-brand-amber to-brand-orange text-white flex items-center justify-center text-xs font-bold">
              {{ user.nama?.trim().split(/\s+/).map((p: string) => p[0]).slice(0, 2).join('').toUpperCase() || '?' }}
            </span>
            <span class="hidden sm:block text-xs font-semibold text-sogan-navy max-w-[110px] truncate">{{ user.nama }}</span>
          </NuxtLink>
          <NuxtLink to="/admin" class="hidden sm:inline-flex px-3 py-2 rounded-lg text-xs font-semibold text-sogan-navy border border-sogan-parchment hover:border-brand-amber transition-colors">Dashboard</NuxtLink>
          <button class="px-3 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-brand-amber to-brand-orange hover:brightness-105 transition-all" @click="logout">Keluar</button>
        </div>

        <!-- TAMU: tombol login / register -->
        <div v-else class="flex items-center gap-2">
          <NuxtLink to="/auth/login" class="hidden sm:inline-flex px-4 py-2.5 rounded-lg text-xs font-semibold text-sogan-navy border border-sogan-parchment hover:border-brand-amber transition-colors">Masuk</NuxtLink>
          <NuxtLink to="/auth/register" class="hidden sm:inline-flex px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-sogan-navy hover:bg-brand-amber hover:text-sogan-navy transition-colors">Daftar</NuxtLink>
          <a href="https://wa.me/6282118125430" target="_blank" rel="noopener" class="pulse-cta px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-brand-amber to-brand-orange hover:brightness-105 shadow-lg shadow-brand-orange/20 transition-all flex items-center gap-1.5">
            <AppIcon name="message-circle" class="w-3.5 h-3.5" /> Mulai Sekarang
          </a>
        </div>

        <button class="lg:hidden text-sogan-navy p-2 shrink-0" @click="menuOpen = !menuOpen" aria-label="Menu">
          <AppIcon :name="menuOpen ? 'x' : 'menu'" class="w-6 h-6" />
        </button>
      </div>

      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="menuOpen" class="lg:hidden relative z-10 border-t border-sogan-parchment bg-white px-6 py-4 space-y-1">
          <NuxtLink v-for="n in nav" :key="n.to" :to="n.to"
            class="block text-sm font-medium py-2.5 pl-3 border-l-2 border-transparent hover:border-brand-amber hover:text-brand-amber hover:bg-sogan-navy/5 rounded-r-lg transition-all"
            @click="menuOpen = false"
            :class="isActive(n.to) ? 'text-brand-amber font-semibold border-brand-amber bg-sogan-navy/5' : 'text-sogan-navy'">
            {{ n.label }}
          </NuxtLink>
          <template v-if="user">
            <NuxtLink to="/profile" class="block text-xs font-semibold text-center text-sogan-navy border border-sogan-parchment rounded-lg px-3 py-3 mt-3" @click="menuOpen = false">Profil ({{ user.nama }})</NuxtLink>
            <button class="block w-full text-xs font-semibold text-center text-white bg-sogan-navy rounded-lg px-3 py-3 mt-2" @click="logout">Keluar</button>
          </template>
          <template v-else>
            <NuxtLink to="/auth/login" class="block text-xs font-semibold text-center text-sogan-navy border border-sogan-parchment rounded-lg px-3 py-3 mt-3" @click="menuOpen = false">Masuk</NuxtLink>
            <NuxtLink to="/auth/register" class="block text-xs font-semibold text-center text-white bg-sogan-navy rounded-lg px-3 py-3 mt-2" @click="menuOpen = false">Daftar</NuxtLink>
          </template>
          <a href="https://wa.me/6282118125430" target="_blank" rel="noopener"
            class="block text-xs font-semibold text-center text-white bg-gradient-to-r from-brand-amber to-brand-orange rounded-lg px-3 py-3 mt-3">Mulai Sekarang</a>
        </div>
      </Transition>
    </header>

    <div class="fixed bottom-6 right-6 z-40 opacity-0 transition-opacity duration-300" :class="{ 'opacity-100 pointer-events-auto': showBackToTop }">
      <button @click="scrollToTop" class="w-10 h-10 rounded-full bg-sogan-navy text-white flex items-center justify-center shadow-lg hover:bg-brand-amber transition-colors">
        <AppIcon name="arrow-up" class="w-5 h-5" />
      </button>
    </div>

    <main class="flex-grow relative">
      <NuxtPage />
    </main>

    <footer class="border-t border-sogan-parchment bg-white py-10 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-3 gap-10 text-sogan-slate text-sm leading-relaxed">
        <div>
          <div class="flex items-center gap-2 mb-3">
            <img src="/logo-dulur.png" alt="Dulur Digital" class="h-8 w-auto object-contain" />
            <p class="font-display font-bold text-lg text-sogan-navy">Dulur Digital</p>
          </div>
          <p>Jasa pembuatan website company profile, toko online, portal berita, landing page, web sekolah, mobile apps dan refactoring — diskon khusus UMKM.</p>
          <div class="mt-4 flex gap-3">
            <a href="https://wa.me/6282118125430" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-xs hover:text-brand-amber transition-colors">
              <AppIcon name="message-circle" class="w-3 h-3" /> 0821-1812-5430
            </a>
          </div>
        </div>
        <div>
          <p class="font-mono text-[10px] uppercase tracking-widest text-brand-amber mb-3">Navigasi</p>
          <NuxtLink v-for="n in nav" :key="n.to" :to="n.to" class="block hover:text-brand-amber transition-colors mb-2 text-sm text-sogan-navy">{{ n.label }}</NuxtLink>
        </div>
        <div>
          <p class="font-mono text-[10px] uppercase tracking-widest text-brand-amber mb-3">Ditemukan di</p>
          <p class="mb-2"><AppIcon name="map-pin" class="w-3.5 h-3.5 text-brand-amber mr-2 inline" /> Kuningan, Jawa Barat, Indonesia</p>
          <p class="mb-2"><AppIcon name="users" class="w-3.5 h-3.5 text-brand-amber mr-2 inline" /> Dwiki Kurniawan — CEO / Founder</p>
          <NuxtLink to="/kontak" class="inline-flex items-center gap-1.5 text-sm hover:text-brand-amber transition-colors text-sogan-navy">
            <AppIcon name="external-link" class="w-3 h-3" /> Konsultasi Gratis
          </NuxtLink>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 border-t border-sogan-parchment mt-10 pt-6 text-[10px] uppercase tracking-widest text-sogan-slate text-center">
        © {{ new Date().getFullYear() }} Dulur Digital Studio. Semua hak cipta dilindungi.
      </div>
    </footer>
  </div>
</template>
