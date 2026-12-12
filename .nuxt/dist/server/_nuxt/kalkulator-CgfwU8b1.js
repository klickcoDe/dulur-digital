import { _ as _sfc_main$1 } from "./AppIcon-C2RgkcCQ.js";
import { defineComponent, ref, reactive, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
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
const HARGA_MIN = 5e5;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "kalkulator",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Kalkulator Estimasi Proyek | Dulur Digital" });
    const paketList = [
      { value: "Company Profile", label: "Company Profile", basePrice: 5e5, baseWeeks: 2, stack: "Nuxt.js / Laravel" },
      { value: "Toko Online", label: "Toko Online / E-Commerce", basePrice: 15e5, baseWeeks: 4, stack: "Next.js / Laravel" },
      { value: "Portal Berita", label: "Portal Berita", basePrice: 1e6, baseWeeks: 3, stack: "Nuxt.js / Laravel" },
      { value: "Landing Page", label: "Landing Page", basePrice: 5e5, baseWeeks: 1.5, stack: "React / Next.js" },
      { value: "Web Sekolah", label: "Web Sekolah", basePrice: 1e6, baseWeeks: 3, stack: "Nuxt.js / Laravel" },
      { value: "Web UMKM", label: "Web UMKM (diskon)", basePrice: 5e5, baseWeeks: 2, stack: "Nuxt.js / Laravel" },
      { value: "Mobile Apps", label: "Mobile Apps (Android & iOS)", basePrice: 8e6, baseWeeks: 6, stack: "Flutter / React Native / Jetpack Compose" },
      { value: "Refactoring & Perbaikan", label: "Refactoring & Perbaikan Kode", basePrice: 3e6, baseWeeks: 2, stack: "Go / Node.js" }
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
    const selected = computed(() => paketList.find((p) => p.value === estType.value));
    const skala = computed(() => skalaList.find((s) => s.value === estScale.value));
    const hargaMin = computed(() => Math.max(HARGA_MIN, Math.round(selected.value.basePrice * skala.value.mult / 5e5) * 5e5));
    const hargaMax = computed(() => Math.round(hargaMin.value * 1.4 / 5e5) * 5e5);
    const minggu = computed(() => {
      let w = selected.value.baseWeeks * skala.value.mult;
      if (estUrgency.value === 2) w *= 0.8;
      if (estUrgency.value === 3) w *= 0.5;
      return Math.max(1, Math.ceil(w));
    });
    const submitted = ref(false);
    const submitting = ref(false);
    const errorMsg = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppIcon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "py-14 bg-white text-sogan-navy w-full" }, _attrs))}><div class="max-w-5xl mx-auto px-4 sm:px-6 text-center"><span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sogan-parchment text-sogan-slate text-xs font-medium uppercase tracking-wider">Kalkulator</span><h1 class="text-4xl font-display font-extrabold tracking-tight mt-4">Estimasi Biaya <span class="text-gradient">Proyek Anda</span></h1><p class="text-sogan-slate text-sm sm:text-base mt-3">Pilih paket &amp; skala, dapatkan estimasi harga (mulai Rp 500rb), durasi, dan stack rekomendasi.</p><div class="grid lg:grid-cols-2 gap-8 mt-10 text-left"><form class="card p-6 rounded-2xl border border-sogan-parchment space-y-4"><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Tipe Proyek</label><select class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber"><!--[-->`);
      ssrRenderList(paketList, (p) => {
        _push(`<option${ssrRenderAttr("value", p.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(estType)) ? ssrLooseContain(unref(estType), p.value) : ssrLooseEqual(unref(estType), p.value)) ? " selected" : ""}>${ssrInterpolate(p.label)}</option>`);
      });
      _push(`<!--]--></select></div><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Skala Kompleksitas</label><select class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber"><!--[-->`);
      ssrRenderList(skalaList, (s) => {
        _push(`<option${ssrRenderAttr("value", s.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(estScale)) ? ssrLooseContain(unref(estScale), s.value) : ssrLooseEqual(unref(estScale), s.value)) ? " selected" : ""}>${ssrInterpolate(s.label)}</option>`);
      });
      _push(`<!--]--></select></div><div><div class="flex justify-between items-center mb-2"><label class="text-xs font-bold text-sogan-slate uppercase tracking-wider">Urgensi Waktu</label><span class="text-xs font-bold text-brand-amber">${ssrInterpolate(urgencyList[unref(estUrgency) - 1])}</span></div><input type="range"${ssrRenderAttr("value", unref(estUrgency))} min="1" max="3" step="1" class="w-full accent-brand-amber cursor-pointer"><div class="flex justify-between text-[10px] text-sogan-slate mt-1"><span>Standar</span><span>Cepat</span><span>Kilat</span></div></div><div class="grid sm:grid-cols-2 gap-4"><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Nama *</label><input${ssrRenderAttr("value", unref(form).nama)} required type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Nama Anda"></div><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Email *</label><input${ssrRenderAttr("value", unref(form).email)} required type="email" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="email@anda.com"></div></div><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Perusahaan / Usaha</label><input${ssrRenderAttr("value", unref(form).perusahaan)} type="text" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Nama usaha (opsional)"></div><div><label class="block text-xs font-bold text-sogan-slate uppercase tracking-wider mb-2">Keterangan</label><textarea rows="3" class="w-full bg-sogan-cream border border-sogan-parchment rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-amber" placeholder="Deskripsi kebutuhan Anda...">${ssrInterpolate(unref(form).pesan)}</textarea></div><button type="submit"${ssrIncludeBooleanAttr(unref(submitting)) ? " disabled" : ""} class="w-full px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-sogan-navy text-white hover:bg-brand-amber hover:text-sogan-navy transition-colors disabled:opacity-60">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "send",
        class: "w-4 h-4 mr-2 inline"
      }, null, _parent));
      _push(`Kirim Estimasi </button>`);
      if (unref(errorMsg)) {
        _push(`<p class="text-sm text-brand-rose">${ssrInterpolate(unref(errorMsg))}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(submitted)) {
        _push(`<p class="text-sm text-brand-emerald font-semibold">Terima kasih! Estimasi Anda telah kami terima.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</form><div class="card p-6 rounded-2xl border border-sogan-parchment bg-sogan-cream space-y-5"><h2 class="text-lg font-bold">Estimasi Anda</h2><div><span class="text-xs text-sogan-slate block uppercase tracking-wider">Perkiraan Biaya</span><span class="text-2xl sm:text-3xl font-extrabold text-sogan-navy">Rp ${ssrInterpolate(unref(hargaMin).toLocaleString("id-ID"))} – Rp ${ssrInterpolate(unref(hargaMax).toLocaleString("id-ID"))}</span></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"><div class="p-3 bg-white rounded-xl border border-sogan-parchment"><span class="text-sogan-slate block">Durasi:</span><span class="font-bold text-brand-teal text-sm">${ssrInterpolate(unref(minggu))} minggu</span></div><div class="p-3 bg-white rounded-xl border border-sogan-parchment"><span class="text-sogan-slate block">Stack:</span><span class="font-bold text-brand-emerald text-xs">${ssrInterpolate(unref(selected).stack)}</span></div></div><p class="text-[11px] text-sogan-slate leading-relaxed">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "circle-info",
        class: "w-3.5 h-3.5 text-brand-amber mr-1 inline"
      }, null, _parent));
      _push(`Estimasi indikatif — harga final setelah diskusi scope. Diskon khusus UMKM dihitung saat konsultasi.</p><button class="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-brand-amber via-brand-orange to-brand-rose text-white shadow-md hover:scale-[1.01] transition text-xs uppercase tracking-wider">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "message-circle",
        class: "w-4 h-4 mr-2 inline"
      }, null, _parent));
      _push(`Kirim Estimasi ke WhatsApp </button></div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/kalkulator.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=kalkulator-CgfwU8b1.js.map
