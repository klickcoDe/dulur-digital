<script setup lang="ts">
useSeoMeta({ title: "Kalkulator Estimasi Proyek | Dulur Digital" });

const HARGA_MIN = 500_000;
const WA = "6282118125430";

const paketList = [
  { value: "Company Profile", label: "Company Profile", basePrice: 500_000, baseWeeks: 2, stack: "Nuxt.js / Laravel" },
  { value: "Toko Online", label: "Toko Online / E-Commerce", basePrice: 1_500_000, baseWeeks: 4, stack: "Next.js / Laravel" },
  { value: "Portal Berita", label: "Portal Berita", basePrice: 1_000_000, baseWeeks: 3, stack: "Nuxt.js / Laravel" },
  { value: "Landing Page", label: "Landing Page", basePrice: 500_000, baseWeeks: 1.5, stack: "React / Next.js" },
  { value: "Web Sekolah", label: "Web Sekolah", basePrice: 1_000_000, baseWeeks: 3, stack: "Nuxt.js / Laravel" },
  { value: "Web UMKM", label: "Web UMKM (diskon)", basePrice: 500_000, baseWeeks: 2, stack: "Nuxt.js / Laravel" },
  { value: "Mobile Apps", label: "Mobile Apps (Android & iOS)", basePrice: 8_000_000, baseWeeks: 6, stack: "Flutter / React Native / Jetpack Compose" },
  { value: "Refactoring & Perbaikan", label: "Refactoring & Perbaikan Kode", basePrice: 3_000_000, baseWeeks: 2, stack: "Go / Node.js" }
];

const skalaList = [
  { value: "1", label: "Sederhana (fitur standar)", mult: 1 },
  { value: "1.5", label: "Menengah (CMS, multi-user, API)", mult: 1.5 },
  { value: "2.5", label: "Kompleks (payment, dashboard)", mult: 2.5 }
];
const urgencyList = ["Standar (Normal)", "Cepat (+20%)", "Kilat / Prioritas (+50%)"];

const estType = ref("Company Profile");
const estScale = ref("1");
const estUrgency = ref(1);
const form = reactive({ nama: "", email: "", perusahaan: "", pesan: "" });

const selected = computed(() => paketList.find((p) => p.value === estType.value)!);
const skala = computed(() => skalaList.find((s) => s.value === estScale.value)!);

const hargaMin = computed(() => Math.max(HARGA_MIN, Math.round((selected.value.basePrice * skala.value.mult) / 500_000) * 500_000));
const hargaMax = computed(() => Math.round((hargaMin.value * 1.4) / 500_000) * 500_000);
const minggu = computed(() => {
  let w = selected.value.baseWeeks * skala.value.mult;
  if (estUrgency.value === 2) w *= 0.8;
  if (estUrgency.value === 3) w *= 0.5;
  return Math.max(1, Math.ceil(w));
});

const submitted = ref(false);
const submitting = ref(false);
const errorMsg = ref("");

async function submit() {
  submitting.value = true;
  errorMsg.value = "";
  submitted.value = false;
  try {
    await $fetch("/api/leads", {
      method: "POST",
      body: {
        nama: form.nama,
        email: form.email,
        perusahaan: form.perusahaan,
        paket: estType.value,
        estimasi_harga: hargaMin.value,
        estimasi_minggu: minggu.value,
        skala: skala.value.label,
        pesan: form.pesan
      }
    });
    submitted.value = true;
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage ?? "Gagal mengirim. Coba lagi.";
  } finally {
    submitting.value = false;
  }
}

function kirimWA() {
  const text = `Halo Dulur Digital, saya sudah mencoba kalkulator estimasi di website:\n\n- Tipe Proyek: ${estType.value}\n- Skala: ${skala.value.label}\n- Perkiraan Biaya: Rp ${hargaMin.value.toLocaleString("id-ID")} - Rp ${hargaMax.value.toLocaleString("id-ID")}\n- Perkiraan Waktu: ${minggu.value} minggu\n- Stack Rekomendasi: ${selected.value.stack}\n\nSaya ingin mendiskusikan rinci proyek ini.`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank");
}
</script>

<template>
  <div class="py-14 bg-white text-sogan-navy w-full">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 text-center">
      <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sogan-parchment text-sogan-slate text-xs font-medium uppercase tracking-wider">Kalkulator</span>
      <h1 class="text-4xl font-display font-extrabold tracking-tight mt-4">Estimasi Biaya <span class="text-gradient">Proyek Anda</span></h1>
      <p class="text-sogan-slate text-sm sm:text-base mt-3">Pilih paket & skala, dapatkan estimasi harga (mulai Rp 500rb), durasi, dan stack rekomendasi.</p>

      <div class="grid lg:grid-cols-2 gap-8 mt-10 text-left">
        <form class="card p-6 rounded-2xl border border-sogan-parchment space-y-4" @submit.prevent="submit">
          <div>
            <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Tipe Proyek</label>
            <select v-model="estType" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber">
              <option v-for="p in paketList" :key="p.value" :value="p.value">{{ p.label }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Skala Kompleksitas</label>
            <select v-model="estScale" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber">
              <option v-for="s in skalaList" :key="s.value" :value="s.value">{{ s.label }}</option>
            </select>
          </div>
          <div>
            <div class="flex justify-between items-center mb-2">
              <label class="text-xs font-bold text-sogan-slate uppercase tracking-wider">Urgensi Waktu</label>
              <span class="text-xs font-bold text-brand-amber">{{ urgencyList[estUrgency - 1] }}</span>
            </div>
            <input type="range" v-model.number="estUrgency" min="1" max="3" step="1" class="w-full accent-brand-amber cursor-pointer" />
            <div class="flex justify-between text-[10px] text-sogan-slate mt-1"><span>Standar</span><span>Cepat</span><span>Kilat</span></div>
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Nama *</label>
              <input v-model="form.nama" required type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Nama Anda" />
            </div>
            <div>
              <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Email *</label>
              <input v-model="form.email" required type="email" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="email@anda.com" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Perusahaan / Usaha</label>
            <input v-model="form.perusahaan" type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Nama usaha (opsional)" />
          </div>
          <div>
            <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Keterangan</label>
            <textarea v-model="form.pesan" rows="3" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Deskripsi kebutuhan Anda..."></textarea>
          </div>
          <button type="submit" :disabled="submitting" class="w-full px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-sogan-navy text-white hover:bg-brand-amber hover:text-sogan-navy transition-colors disabled:opacity-60">
            <AppIcon name="send" class="w-4 h-4 mr-2 inline" />Kirim Estimasi
          </button>
          <p v-if="errorMsg" class="text-sm text-brand-rose">{{ errorMsg }}</p>
          <p v-if="submitted" class="text-sm text-brand-emerald font-semibold">Terima kasih! Estimasi Anda telah kami terima.</p>
        </form>

        <div class="card p-6 rounded-2xl border border-sogan-parchment bg-sogan-cream space-y-5">
          <h2 class="text-lg font-bold">Estimasi Anda</h2>
          <div>
            <span class="text-xs text-sogan-slate block uppercase tracking-wider">Perkiraan Biaya</span>
            <span class="text-2xl sm:text-3xl font-extrabold text-sogan-navy">Rp {{ hargaMin.toLocaleString("id-ID") }} – Rp {{ hargaMax.toLocaleString("id-ID") }}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-white rounded-xl border border-sogan-parchment">
              <span class="text-sogan-slate block">Durasi:</span>
              <span class="font-bold text-brand-teal text-sm">{{ minggu }} minggu</span>
            </div>
            <div class="p-3 bg-white rounded-xl border border-sogan-parchment">
              <span class="text-sogan-slate block">Stack:</span>
              <span class="font-bold text-brand-emerald text-xs">{{ selected.stack }}</span>
            </div>
          </div>
          <p class="text-[11px] text-sogan-slate leading-relaxed"><AppIcon name="circle-info" class="w-3.5 h-3.5 text-brand-amber mr-1 inline" />Estimasi indikatif — harga final setelah diskusi scope. Diskon khusus UMKM dihitung saat konsultasi.</p>
          <button @click="kirimWA" class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber via-brand-orange to-brand-rose text-white shadow-md hover:scale-[1.01] transition text-xs uppercase tracking-wider">
            <AppIcon name="message-circle" class="w-4 h-4 mr-2 inline" />Kirim Estimasi ke WhatsApp
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
