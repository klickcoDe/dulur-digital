<script setup lang="ts">
useSeoMeta({ title: "Verifikasi Email | Dulur Digital" });

const route = useRoute();
const token = computed(() => String(route.query.token || ""));
const status = ref<"idle" | "loading" | "success" | "error">("idle");
const message = ref("");

async function verify() {
  if (!token.value) {
    status.value = "error";
    message.value = "Token tidak ditemukan.";
    return;
  }
  status.value = "loading";
  try {
    await $fetch("/api/auth/verify-email", { method: "POST", body: { token: token.value } });
    status.value = "success";
    message.value = "Email berhasil diverifikasi.";
  } catch (e: any) {
    status.value = "error";
    message.value = e?.data?.statusMessage ?? "Verifikasi gagal.";
  }
}

onMounted(verify);
</script>

<template>
  <div class="bg-sogan-navy min-h-screen flex items-center justify-center px-4 py-16">
    <div class="card border border-sogan-gold/20 p-8 rounded-3xl w-full max-w-md space-y-6 bg-white/5 backdrop-blur text-center">
      <h2 class="text-2xl font-display font-bold text-sogan-cream">Verifikasi Email</h2>

      <p v-if="status === 'loading'" class="text-slate-400">Memverifikasi...</p>

      <template v-else-if="status === 'success'">
        <p class="text-emerald-400">{{ message }}</p>
        <NuxtLink to="/admin" class="inline-flex px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-sogan-gold to-sogan-copper text-sogan-navy hover:brightness-110 transition-all">
          Ke Dashboard
        </NuxtLink>
      </template>

      <template v-else>
        <p class="text-sogan-terracotta">{{ message }}</p>
        <NuxtLink to="/auth/register" class="inline-flex px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-sogan-gold/40 text-sogan-gold hover:bg-sogan-gold/10 transition-colors">
          Daftar Ulang
        </NuxtLink>
      </template>
    </div>
  </div>
</template>
