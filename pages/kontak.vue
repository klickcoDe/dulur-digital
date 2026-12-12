<script setup lang="ts">
useSeoMeta({ title: "Kontak | Dulur Digital" });

const WA = "6282118125430";
const waText = encodeURIComponent("Halo Dulur Digital, saya ingin konsultasi pembuatan website.");

const form = reactive({ nama: "", email: "", perusahaan: "", paket: "Company Profile", pesan: "" });
const submitted = ref(false);
const submitting = ref(false);
const errorMsg = ref("");

async function kirim() {
  submitting.value = true;
  errorMsg.value = "";
  submitted.value = false;
  try {
    await $fetch("/api/leads", { method: "POST", body: { ...form } });
    submitted.value = true;
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage ?? "Gagal mengirim. Coba lagi.";
  } finally {
    submitting.value = false;
  }
}

const faq = [
  { q: "Berapa lama proses pembuatan website sampai selesai?", a: "Company profile / landing page 1–2 minggu; toko online 2–4 minggu; portal berita & web sekolah 2–3 minggu; mobile app 6+ minggu. Durasi final disesuaikan scope hasil konsultasi." },
  { q: "Apakah harga sudah termasuk domain dan hosting?", a: "Belum termasuk. Biaya domain & hosting dihitung terpisah setelah kebutuhan diketahui — kami bantu urus dari nol sampai live." },
  { q: "Apakah ada diskon khusus UMKM?", a: "Ada. UMKM mendapat diskon khusus dengan harga mulai Rp 500rb. Diskon diberlakukan langsung saat konsultasi." },
  { q: "Apakah saya bisa mengedit konten website sendiri nanti?", a: "Bisa. Kami serahkan panel CMS sederhana + pelatihan singkat agar Anda bisa update konten sendiri tanpa coding." },
  { q: "Bagaimana skema pembayarannya?", a: "Milestone: discovery → design → build → acceptance → deployment. Pembayaran per milestone sesuai deliverables." },
  { q: "Apakah website sudah mobile friendly?", a: "Ya. Semua output mobile-first dan responsif; mobile app dibangun cross-platform (Flutter / React Native / Jetpack Compose)." }
];

const openFaq = ref<number | null>(0);
function toggleFaq(i: number) {
  openFaq.value = openFaq.value === i ? null : i;
}
</script>

<template>
  <div class="py-14 bg-white text-sogan-navy w-full">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <!-- Hero -->
      <section class="mb-14 text-center">
        <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sogan-parchment text-sogan-slate text-xs font-medium uppercase tracking-wider mb-4">Konsultasi Gratis</span>
        <h1 class="text-4xl sm:text-5xl font-display font-extrabold tracking-tight mb-3">Ceritakan Kebutuhan <span class="text-gradient">Website Anda</span></h1>
        <p class="text-sogan-slate text-sm sm:text-base max-w-2xl mx-auto">Isi form di bawah — pesan masuk langsung ke kami. Atau lebih cepat: chat WhatsApp langsung dengan founder.</p>
      </section>

      <div class="grid lg:grid-cols-12 gap-10">
        <!-- Form -->
        <section class="lg:col-span-7">
          <form class="card rounded-2xl p-6 sm:p-8 border border-sogan-parchment space-y-5" @submit.prevent="kirim">
            <h2 class="text-xl font-bold">Form Konsultasi</h2>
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
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Perusahaan / Usaha</label>
                <input v-model="form.perusahaan" type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Nama usaha (opsional)" />
              </div>
              <div>
                <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Layanan yang Diminati</label>
                <select v-model="form.paket" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber">
                  <option>Company Profile</option>
                  <option>Toko Online</option>
                  <option>Portal Berita</option>
                  <option>Landing Page</option>
                  <option>Web Sekolah</option>
                  <option>Web UMKM</option>
                  <option>Mobile Apps</option>
                  <option>Refactoring & Perbaikan</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Kebutuhan Singkat *</label>
              <textarea v-model="form.pesan" rows="4" required class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Contoh: punya toko baju di kuningan, mau toko online bisa COD + pembayaran QRIS"></textarea>
            </div>
            <button type="submit" :disabled="submitting" class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber to-brand-orange text-sogan-navy shadow-md hover:scale-[1.01] transition disabled:opacity-60 text-xs uppercase tracking-wider">
              <AppIcon name="send" class="w-4 h-4 mr-2 inline" />Kirim Konsultasi
            </button>
            <p v-if="errorMsg" class="text-sm text-brand-rose">{{ errorMsg }}</p>
            <p v-if="submitted" class="text-sm text-brand-emerald font-semibold">Terima kasih! Pesan Anda masuk — kami balas maksimal 1 hari kerja (biasanya lebih cepat di WhatsApp).</p>
          </form>
        </section>

        <!-- Info kontak -->
        <aside class="lg:col-span-5 space-y-4">
          <div class="card rounded-2xl p-6 border border-sogan-parchment space-y-4">
            <h3 class="text-lg font-bold">Hubungi Langsung</h3>
            <a :href="`https://wa.me/${WA}?text=${waText}`" target="_blank" rel="noopener" class="w-full py-3.5 rounded-xl font-bold bg-[#25D366] text-white shadow-md hover:brightness-105 transition inline-flex items-center justify-center gap-2 text-sm">
              <AppIcon name="message-circle" class="w-4 h-4" />WhatsApp: 0821-1812-5430
            </a>
            <a href="tel:+6282118125430" class="w-full py-3 rounded-xl border border-sogan-parchment hover:border-brand-amber transition inline-flex items-center justify-center gap-2 text-sm">
              <AppIcon name="phone" class="w-4 h-4 text-brand-amber" />Telepon
            </a>
          </div>
          <div class="card rounded-2xl p-6 border border-sogan-parchment space-y-2 text-sm">
            <h3 class="text-lg font-bold mb-2">Dulur Digital</h3>
            <p class="flex items-center gap-2"><AppIcon name="user" class="w-4 h-4 text-brand-amber" />Dwiki Kurniawan — Founder</p>
            <p class="flex items-center gap-2"><AppIcon name="phone" class="w-4 h-4 text-brand-amber" />0821-1812-5430</p>
            <p class="flex items-center gap-2"><AppIcon name="map-pin" class="w-4 h-4 text-brand-amber" />Kuningan, Jawa Barat, Indonesia</p>
            <p class="flex items-center gap-2"><AppIcon name="clock" class="w-4 h-4 text-brand-amber" />Senin–Sabtu, 08.00–20.00 WIB</p>
          </div>
        </aside>
      </div>

      <!-- FAQ -->
      <section class="mt-16 max-w-4xl mx-auto">
        <h2 class="text-2xl sm:text-3xl font-display font-bold mb-6 text-center">Pertanyaan Umum</h2>
        <div class="space-y-3">
          <div v-for="(f, i) in faq" :key="f.q" class="card p-5 rounded-xl border border-sogan-parchment">
            <button class="w-full flex items-center justify-between text-left text-sm font-semibold text-sogan-navy hover:text-brand-amber transition-colors" @click="toggleFaq(i)">
              <span>{{ f.q }}</span>
              <AppIcon name="chevron-down" class="w-4 h-4 text-brand-amber shrink-0 transition-transform" :class="openFaq === i ? 'rotate-180' : ''" />
            </button>
            <div v-show="openFaq === i" class="mt-3 text-sm text-sogan-slate leading-relaxed">{{ f.a }}</div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
