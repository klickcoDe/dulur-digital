<script setup lang="ts">
useSeoMeta({ title: "Cek Email | Dulur Digital" });
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-br from-slate-50 via-white to-amber-50">
    <div class="w-full max-w-md rounded-3xl border border-sogan-parchment bg-white p-8 shadow-xl text-center space-y-4">
      <div class="mx-auto w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
        <AppIcon name="mail" class="w-7 h-7" />
      </div>
      <h1 class="text-2xl font-display font-bold text-sogan-navy">Cek email Anda</h1>
      <p class="text-sm text-slate-600">Kami sudah mengirim tautan verifikasi. Buka inbox/spam lalu klik tautan untuk mengaktifkan akun.</p>
      <NuxtLink to="/admin" class="inline-flex px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-sogan-navy text-white hover:bg-brand-amber hover:text-sogan-navy transition-colors">
        Ke Dashboard
      </NuxtLink>
    </div>
  </div>
</template>
