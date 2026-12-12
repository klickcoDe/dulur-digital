<script setup lang="ts">
useSeoMeta({ title: "Profil Saya | Dulur Digital" });

const { data } = await useAsyncData("profile-me", () => $fetch<{ ok: boolean; user?: { id: number; email: string; nama: string; role: string; email_verified: boolean } }>("/api/auth/me"), { server: false });
const user = computed(() => data.value?.user ?? null);
const form = reactive({ nama_baru: data.value?.user?.nama ?? "", password_lama: "", password_baru: "" });
const loading = ref(false);
const error = ref("");
const success = ref("");

async function save() {
  loading.value = true;
  error.value = "";
  success.value = "";
  try {
    await $fetch("/api/auth/profile", {
      method: "PUT",
      body: { nama: form.nama_baru, password_lama: form.password_lama, password_baru: form.password_baru },
      credentials: "include"
    });
    success.value = "Profil berhasil diperbarui";
    const r = await $fetch<{ ok: boolean; user?: { id: number; email: string; nama: string; role: string; email_verified: boolean } }>("/api/auth/me", { credentials: "include" });
    if (r?.user) data.value = { ok: true, user: r.user };
    form.nama_baru = r?.user?.nama ?? form.nama_baru;
  } catch (e: any) {
    error.value = e?.data?.statusMessage ?? "Gagal menyimpan";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-white text-sogan-navy py-12">
    <div class="max-w-2xl mx-auto">
      <h2 class="text-3xl font-bold text-sogan-navy mb-6">Profil Saya</h2>

      <div v-if="error" class="mb-4 p-4 rounded-xl bg-red-50 text-red-600 border border-red-100">
        {{ error }}
      </div>

      <div v-if="success" class="mb-4 p-4 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
        {{ success }}
      </div>

      <form @submit.prevent="save" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-sogan-slate mb-2">Nama Lengkap</label>
          <input v-model="form.nama_baru" required type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg px-4 py-3 text-sogan-navy focus:border-brand-amber outline-none" placeholder="Contoh: Budi Santoso" />
        </div>

        <div v-if="user?.role === 'admin'" class="hidden">
          <!-- admin only maybe -->
        </div>

        <div v-else>
          <div class="mb-3">
            <label class="block text-sm font-medium text-sogan-slate mb-2">Password Lama (biarkan kosong jika tidak ingin mengubah)</label>
            <input v-model="form.password_lama" type="password" class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg px-4 py-3 text-sogan-navy focus:border-brand-amber outline-none" placeholder="••••••••••••••••" />
          </div>

          <div>
            <label class="block text-sm font-medium text-sogan-slate mb-2">Password Baru (biarkan kosong jika tidak ingin mengubah)</label>
            <input v-model="form.password_baru" type="password" minlength="6" class="w-full bg-sogan-cream border border-sogan-parchment rounded-lg px-4 py-3 text-sogan-navy focus:border-brand-amber outline-none" placeholder="••••••••••••••••" />
            <p class="text-xs text-sogan-slate mt-1">Minimal 6 karakter</p>
          </div>
        </div>

        <div>
          <button type="submit" :disabled="loading" class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber via-brand-orange to-brand-rose text-sogan-navy shadow-md hover:scale-[1.01] transition text-xs uppercase tracking-wider">
            <template v-if="loading">Menyimpan...</template>
            <template v-else>
              <AppIcon name="save" class="w-4 h-4 mr-2 inline" />Simpan Perubahan
            </template>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>