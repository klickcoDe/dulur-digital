import { _ as _sfc_main$1 } from "./AppIcon-C2RgkcCQ.js";
import { defineComponent, reactive, ref, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { a as useSeoMeta } from "../server.mjs";
import "lucide-vue-next";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/hookable/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/unctx/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/defu/dist/defu.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ufo/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/@unhead/vue/dist/index.mjs";
const WA = "6282118125430";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "kontak",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Kontak | Dulur Digital" });
    const waText = encodeURIComponent("Halo Dulur Digital, saya ingin konsultasi pembuatan website.");
    const form = reactive({ nama: "", email: "", perusahaan: "", paket: "Company Profile", pesan: "" });
    const submitted = ref(false);
    const submitting = ref(false);
    const errorMsg = ref("");
    const faq = [
      { q: "Berapa lama proses pembuatan website sampai selesai?", a: "Company profile / landing page 1–2 minggu; toko online 2–4 minggu; portal berita & web sekolah 2–3 minggu; mobile app 6+ minggu. Durasi final disesuaikan scope hasil konsultasi." },
      { q: "Apakah harga sudah termasuk domain dan hosting?", a: "Belum termasuk. Biaya domain & hosting dihitung terpisah setelah kebutuhan diketahui — kami bantu urus dari nol sampai live." },
      { q: "Apakah ada diskon khusus UMKM?", a: "Ada. UMKM mendapat diskon khusus dengan harga mulai Rp 500rb. Diskon diberlakukan langsung saat konsultasi." },
      { q: "Apakah saya bisa mengedit konten website sendiri nanti?", a: "Bisa. Kami serahkan panel CMS sederhana + pelatihan singkat agar Anda bisa update konten sendiri tanpa coding." },
      { q: "Bagaimana skema pembayarannya?", a: "Milestone: discovery → design → build → acceptance → deployment. Pembayaran per milestone sesuai deliverables." },
      { q: "Apakah website sudah mobile friendly?", a: "Ya. Semua output mobile-first dan responsif; mobile app dibangun cross-platform (Flutter / React Native / Jetpack Compose)." }
    ];
    const openFaq = ref(0);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppIcon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "py-14 bg-white text-sogan-navy w-full" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6"><section class="mb-14 text-center"><span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sogan-parchment text-sogan-slate text-xs font-medium uppercase tracking-wider mb-4">Konsultasi Gratis</span><h1 class="text-4xl sm:text-5xl font-display font-extrabold tracking-tight mb-3">Ceritakan Kebutuhan <span class="text-gradient">Website Anda</span></h1><p class="text-sogan-slate text-sm sm:text-base max-w-2xl mx-auto">Isi form di bawah — pesan masuk langsung ke kami. Atau lebih cepat: chat WhatsApp langsung dengan founder.</p></section><div class="grid lg:grid-cols-12 gap-10"><section class="lg:col-span-7"><form class="card rounded-2xl p-6 sm:p-8 border border-sogan-parchment space-y-5"><h2 class="text-xl font-bold">Form Konsultasi</h2><div class="grid sm:grid-cols-2 gap-4"><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Nama *</label><input${ssrRenderAttr("value", unref(form).nama)} required type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Nama Anda"></div><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Email *</label><input${ssrRenderAttr("value", unref(form).email)} required type="email" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="email@anda.com"></div></div><div class="grid sm:grid-cols-2 gap-4"><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Perusahaan / Usaha</label><input${ssrRenderAttr("value", unref(form).perusahaan)} type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Nama usaha (opsional)"></div><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Layanan yang Diminati</label><select class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber"><option${ssrIncludeBooleanAttr(Array.isArray(unref(form).paket) ? ssrLooseContain(unref(form).paket, null) : ssrLooseEqual(unref(form).paket, null)) ? " selected" : ""}>Company Profile</option><option${ssrIncludeBooleanAttr(Array.isArray(unref(form).paket) ? ssrLooseContain(unref(form).paket, null) : ssrLooseEqual(unref(form).paket, null)) ? " selected" : ""}>Toko Online</option><option${ssrIncludeBooleanAttr(Array.isArray(unref(form).paket) ? ssrLooseContain(unref(form).paket, null) : ssrLooseEqual(unref(form).paket, null)) ? " selected" : ""}>Portal Berita</option><option${ssrIncludeBooleanAttr(Array.isArray(unref(form).paket) ? ssrLooseContain(unref(form).paket, null) : ssrLooseEqual(unref(form).paket, null)) ? " selected" : ""}>Landing Page</option><option${ssrIncludeBooleanAttr(Array.isArray(unref(form).paket) ? ssrLooseContain(unref(form).paket, null) : ssrLooseEqual(unref(form).paket, null)) ? " selected" : ""}>Web Sekolah</option><option${ssrIncludeBooleanAttr(Array.isArray(unref(form).paket) ? ssrLooseContain(unref(form).paket, null) : ssrLooseEqual(unref(form).paket, null)) ? " selected" : ""}>Web UMKM</option><option${ssrIncludeBooleanAttr(Array.isArray(unref(form).paket) ? ssrLooseContain(unref(form).paket, null) : ssrLooseEqual(unref(form).paket, null)) ? " selected" : ""}>Mobile Apps</option><option${ssrIncludeBooleanAttr(Array.isArray(unref(form).paket) ? ssrLooseContain(unref(form).paket, null) : ssrLooseEqual(unref(form).paket, null)) ? " selected" : ""}>Refactoring &amp; Perbaikan</option></select></div></div><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Kebutuhan Singkat *</label><textarea rows="4" required class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Contoh: punya toko baju di kuningan, mau toko online bisa COD + pembayaran QRIS">${ssrInterpolate(unref(form).pesan)}</textarea></div><button type="submit"${ssrIncludeBooleanAttr(unref(submitting)) ? " disabled" : ""} class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber to-brand-orange text-sogan-navy shadow-md hover:scale-[1.01] transition disabled:opacity-60 text-xs uppercase tracking-wider">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "send",
        class: "w-4 h-4 mr-2 inline"
      }, null, _parent));
      _push(`Kirim Konsultasi </button>`);
      if (unref(errorMsg)) {
        _push(`<p class="text-sm text-brand-rose">${ssrInterpolate(unref(errorMsg))}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(submitted)) {
        _push(`<p class="text-sm text-brand-emerald font-semibold">Terima kasih! Pesan Anda masuk — kami balas maksimal 1 hari kerja (biasanya lebih cepat di WhatsApp).</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</form></section><aside class="lg:col-span-5 space-y-4"><div class="card rounded-2xl p-6 border border-sogan-parchment space-y-4"><h3 class="text-lg font-bold">Hubungi Langsung</h3><a${ssrRenderAttr("href", `https://wa.me/${WA}?text=${unref(waText)}`)} target="_blank" rel="noopener" class="w-full py-3.5 rounded-xl font-bold bg-[#25D366] text-white shadow-md hover:brightness-105 transition inline-flex items-center justify-center gap-2 text-sm">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "message-circle",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`WhatsApp: 0821-1812-5430 </a><a href="tel:+6282118125430" class="w-full py-3 rounded-xl border border-sogan-parchment hover:border-brand-amber transition inline-flex items-center justify-center gap-2 text-sm">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "phone",
        class: "w-4 h-4 text-brand-amber"
      }, null, _parent));
      _push(`Telepon </a></div><div class="card rounded-2xl p-6 border border-sogan-parchment space-y-2 text-sm"><h3 class="text-lg font-bold mb-2">Dulur Digital</h3><p class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "user",
        class: "w-4 h-4 text-brand-amber"
      }, null, _parent));
      _push(`Dwiki Kurniawan — Founder</p><p class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "phone",
        class: "w-4 h-4 text-brand-amber"
      }, null, _parent));
      _push(`0821-1812-5430</p><p class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "map-pin",
        class: "w-4 h-4 text-brand-amber"
      }, null, _parent));
      _push(`Kuningan, Jawa Barat, Indonesia</p><p class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "clock",
        class: "w-4 h-4 text-brand-amber"
      }, null, _parent));
      _push(`Senin–Sabtu, 08.00–20.00 WIB</p></div></aside></div><section class="mt-16 max-w-4xl mx-auto"><h2 class="text-2xl sm:text-3xl font-display font-bold mb-6 text-center">Pertanyaan Umum</h2><div class="space-y-3"><!--[-->`);
      ssrRenderList(faq, (f, i) => {
        _push(`<div class="card p-5 rounded-xl border border-sogan-parchment"><button class="w-full flex items-center justify-between text-left text-sm font-semibold text-sogan-navy hover:text-brand-amber transition-colors"><span>${ssrInterpolate(f.q)}</span>`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: "chevron-down",
          class: ["w-4 h-4 text-brand-amber shrink-0 transition-transform", unref(openFaq) === i ? "rotate-180" : ""]
        }, null, _parent));
        _push(`</button><div class="mt-3 text-sm text-sogan-slate leading-relaxed" style="${ssrRenderStyle(unref(openFaq) === i ? null : { display: "none" })}">${ssrInterpolate(f.a)}</div></div>`);
      });
      _push(`<!--]--></div></section></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/kontak.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=kontak-kRONEo26.js.map
