<script setup lang="ts">
useSeoMeta({ title: "Masuk | Dulur Digital" });

const { login: doLogin } = useAuth();
const form = reactive({ email: "", password: "" });
const errorMsg = ref("");
const submitting = ref(false);
const showPassword = ref(false);

// minimal interaktif: cek jika email valid atau password panjang
const emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email));
const canSubmit = computed(() => form.email.trim().length > 0 && form.password.length >= 6 && !submitting.value);

async function login() {
  submitting.value = true;
  errorMsg.value = "";
  try {
    await doLogin(form.email, form.password);
    await navigateTo("/admin");
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage ?? "Login gagal";
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-br from-slate-50 via-white to-amber-50">
    <div class="w-full max-w-md rounded-3xl border border-sogan-parchment bg-white p-8 shadow-xl transition-all max-w-md">
      <div class="flex flex-col items-center text-center mb-6">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-brand-amber to-brand-orange text-white flex items-center justify-center text-xl font-bold mb-3 ring-4 ring-amber-100 transition-transform">
          <AppIcon name="log-in" class="w-7 h-7" />
        </div>
        <h1 class="text-2xl font-display font-bold text-sogan-navy">Masuk</h1>
        <p class="text-sm text-slate-500 mt-1">Selamat datang kembali.</p>
      </div>

      <form class="space-y-4" @submit.prevent="login">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-sogan-slate mb-1.5">Email</label>
          <div class="relative">
            <input
              v-model="form.email" type="email" autocomplete="email" required
              class="w-full bg-slate-50 border rounded-xl px-10 py-3 text-sogan-navy outline-none transition-colors focus:border-brand-amber focus:bg-white"
              :class="form.email && !emailValid ? 'border-red-300' : 'border-sogan-parchment'"
              placeholder="nama@email.com"
            />
            <AppIcon name="mail" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-sogan-slate mb-1.5">Kata Sandi</label>
          <div class="relative">
            <input
              v-model="form.password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" required
              class="w-full bg-slate-50 border rounded-xl px-10 pr-11 py-3 text-sogan-navy outline-none transition-colors focus:border-brand-amber focus:bg-white"
              :class="form.password && form.password.length < 6 ? 'border-red-300' : 'border-sogan-parchment'"
              placeholder="••••••••••••"
            />
            <AppIcon name="lock" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sogan-navy" @click="showPassword = !showPassword" aria-label="Lihat password">
              <AppIcon :name="showPassword ? 'eye-off' : 'eye'" class="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        <button
          type="submit" :disabled="!canSubmit"
          class="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-amber to-brand-orange shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0"
        >
          <span v-if="submitting" class="inline-flex items-center gap-2">
            <span class="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> Masuk...
          </span>
          <span v-else class="inline-flex items-center gap-2"><AppIcon name="log-in" class="w-4 h-4" /> Masuk</span>
        </button>
      </form>

      <p v-if="errorMsg" class="mt-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5 text-center">{{ errorMsg }}</p>

      <p class="text-sm text-slate-500 text-center mt-5">
        Belum punya akun?
        <NuxtLink to="/auth/register" class="text-brand-amber font-semibold hover:underline">Daftar</NuxtLink>
      </p>
    </div>
  </div>
</template>