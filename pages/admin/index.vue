<script setup lang="ts">
useSeoMeta({ title: "Admin Dashboard | Dulur Digital" });

const user = ref<any>(null);
const leads = ref<any[]>([]);
const loading = ref(true);

async function me() {
  try {
    const res = await $fetch<{ ok: boolean; user: any }>("/api/auth/me");
    user.value = res.user;
  } catch {
    user.value = null;
  }
}

async function loadLeads() {
  try {
    leads.value = await $fetch("/api/leads");
  } catch {
    leads.value = [];
  } finally {
    loading.value = false;
  }
}

// Ambil data di klien agar cookie sesi ikut terkirim.
onMounted(async () => {
  await me();
  await loadLeads();
});

async function logout() {
  try {
    await $fetch("/api/auth/logout", { method: "POST" });
  } catch {
    // abaikan; tetap arahkan ke login
  }
  await navigateTo("/auth/login");
}
</script>

<template>
  <div class="bg-sogan-navy min-h-screen py-8">
    <nav class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between mb-8">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-sogan-gold/10 rounded-xl border border-sogan-gold/40 flex items-center justify-center">
          <AppIcon name="shield-check" class="w-5 h-5 text-sogan-gold" />
        </div>
        <span class="text-xl font-display font-bold text-sogan-cream">Admin Dashboard</span>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-sm font-medium text-slate-300">
          {{ user?.nama }}{{ user?.email_verified === true ? ' ✓' : ' (Belum terverifikasi)' }}
        </span>
        <button class="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border border-sogan-gold/40 text-sogan-gold hover:bg-sogan-gold/10 transition-colors" @click="logout">Keluar</button>
      </div>
    </nav>

    <div v-if="loading" class="max-w-md mx-auto text-center py-20 text-slate-300">Memuat data...</div>

    <div v-else-if="!user" class="max-w-md mx-auto text-center py-20">
      <div class="w-16 h-16 bg-sogan-terracotta/10 rounded-full border border-sogan-terracotta/40 flex items-center justify-center mx-auto mb-4">
        <AppIcon name="lock" class="w-8 h-8 text-sogan-terracotta" />
      </div>
      <h2 class="text-xl font-display font-bold text-sogan-cream">Harus Login</h2>
      <NuxtLink to="/auth/login" class="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-sogan-gold to-sogan-copper text-sogan-navy hover:brightness-110 transition-all">
        <AppIcon name="log-in" class="w-4 h-4" /> Masuk
      </NuxtLink>
    </div>

    <div v-else class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-display font-bold text-sogan-cream">Data Leads</h2>
      </div>
      <div class="overflow-x-auto">
        <table v-if="leads.length" class="w-full text-left text-slate-300 border-collapse">
        <thead>
          <tr class="border-b border-sogan-gold/20 text-xs uppercase tracking-widest text-sogan-gold">
            <th class="py-3 px-4">Tanggal</th>
            <th class="py-3 px-4">Nama</th>
            <th class="py-3 px-4">Email</th>
            <th class="py-3 px-4">Paket</th>
            <th class="py-3 px-4">Est. Harga</th>
            <th class="py-3 px-4">Durasi</th>
            <th class="py-3 px-4">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-sogan-gold/10">
          <tr v-for="l in leads" :key="l.id" class="hover:bg-sogan-dark/40 transition-colors">
            <td class="py-3 px-4 text-sm">{{ new Date(l.created_at).toLocaleDateString("id-ID") }}</td>
            <td class="py-3 px-4 text-sm">{{ l.nama }}</td>
            <td class="py-3 px-4 text-sm">{{ l.email }}</td>
            <td class="py-3 px-4 text-sm text-sogan-gold">{{ l.paket }}</td>
            <td class="py-3 px-4 text-sm">Rp {{ Number(l.estimasi_harga).toLocaleString("id-ID") }}</td>
            <td class="py-3 px-4 text-sm">{{ l.estimasi_minggu }} minggu</td>
            <td class="py-3 px-4 text-sm text-sogan-cream uppercase tracking-wider text-xs">{{ l.status }}</td>
          </tr>
        </tbody>
      </table>
      <p v-else class="text-center py-8 text-slate-400">Belum ada data leads.</p>
    </div>
    </div>
  </div>
</template>
