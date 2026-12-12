<script setup lang="ts">
useSeoMeta({ title: "Daftar Akun | Dulur Digital" });

const { register: doRegister } = useAuth();
const form = reactive({ nama: "", email: "", password: "" });
const errorMsg = ref("");
const submitting = ref(false);
const showPassword = ref(false);

// interaktif: preview inisial + kekuatan password
const initials = computed(() => {
  const parts = form.nama.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
});

const strength = computed(() => {
  const pw = form.password;
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return Math.min(score, 4);
});
const strengthLabel = computed(() => ["Sangat lemah", "Lemah", "Cukup", "Kuat", "Sangat kuat"][strength.value]);
const strengthColor = computed(() => ["bg-red-400", "bg-orange-400", "bg-amber-400", "bg-emerald-400", "bg-emerald-500"][strength.value]);

const emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email));
const canSubmit = computed(() => form.nama.trim().length >= 2 && emailValid.value && form.password.length >= 6 && !submitting.value);

async function register() {
  if (!canSubmit.value) return;
  submitting.value = true;
  errorMsg.value = "";
  try {
    const res = await doRegister(form.nama, form.email, form.password);
    if (res.email_sent) {
      await navigateTo("/auth/check-email");
    } else if (res.verification_url) {
      await navigateTo(res.verification_url);
    }
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage ?? "Registrasi gagal";
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-br from-slate-50 via-white to-amber-50">
    <div class="w-full max-w-md rounded-3xl border border-sogan-parchment bg-white p-8 shadow-xl transition-all">
      <!-- header -->
      <div class="flex flex-col items-center text-center mb-6">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-brand-amber to-brand-orange text-white flex items-center justify-center text-xl font-bold mb-3 ring-4 ring-amber-100 transition-transform">
          {{ initials }}
        </div>
        <h1 class="text-2xl font-display font-bold text-sogan-navy">Buat Akun</h1>
        <p class="text-sm text-slate-500 mt-1">Gratis, hanya butuh 30 detik.</p>
      </div>

      <form class="space-y-4" @submit.prevent="register">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-sogan-slate mb-1.5">Nama Lengkap</label>
          <input
            v-model="form.nama" type="text" autocomplete="name" required
            class="w-full bg-slate-50 border rounded-xl px-4 py-3 text-sogan-navy outline-none transition-colors focus:border-brand-amber focus:bg-white"
            :class="form.nama && form.nama.trim().length < 2 ? 'border-red-300' : 'border-sogan-parchment'"
            placeholder="Budi Santoso"
          />
          <p v-if="form.nama && form.nama.trim().length < 2" class="text-xs text-red-500 mt-1">Minimal 2 karakter</p>
        </div>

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
            <span v-if="emailValid" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500">✓</span>
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-sogan-slate mb-1.5">Kata Sandi</label>
          <div class="relative">
            <input
              v-model="form.password" :type="showPassword ? 'text' : 'password'" autocomplete="new-password" required minlength="6"
              class="w-full bg-slate-50 border rounded-xl px-10 pr-11 py-3 text-sogan-navy outline-none transition-colors focus:border-brand-amber focus:bg-white"
              :class="form.password && form.password.length < 6 ? 'border-red-300' : 'border-sogan-parchment'"
              placeholder="Minimal 6 karakter"
            />
            <AppIcon name="lock" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sogan-navy" @click="showPassword = !showPassword" aria-label="Lihat password">
              <AppIcon :name="showPassword ? 'eye-off' : 'eye'" class="w-4.5 h-4.5" />
            </button>
          </div>
          <div v-if="form.password" class="mt-2 space-y-1">
            <div class="h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-300" :class="strengthColor" :style="{ width: ((strength + 1) / 5 * 100) + '%' }"></div>
            </div>
            <p class="text-xs text-slate-500">Kekuatan: <strong>{{ strengthLabel }}</strong></p>
          </div>
        </div>

        <button
          type="submit" :disabled="!canSubmit"
          class="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-amber to-brand-orange shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0"
        >
          <span v-if="submitting" class="inline-flex items-center gap-2">
            <span class="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> Membuat akun...
          </span>
          <span v-else class="inline-flex items-center gap-2"><AppIcon name="user-plus" class="w-4 h-4" /> Daftar Sekarang</span>
        </button>
      </form>

      <p v-if="errorMsg" class="mt-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5 text-center">{{ errorMsg }}</p>

      <p class="text-sm text-slate-500 text-center mt-5">
        Sudah punya akun?
        <NuxtLink to="/auth/login" class="text-brand-amber font-semibold hover:underline">Masuk</NuxtLink>
      </p>
    </div>
  </div>
</template>
