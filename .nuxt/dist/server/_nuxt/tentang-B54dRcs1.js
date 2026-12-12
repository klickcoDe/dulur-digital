import { _ as _sfc_main$1 } from "./AppIcon-C2RgkcCQ.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-Bzfk-0bh.js";
import { defineComponent, mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { a as useSeoMeta } from "../server.mjs";
import "lucide-vue-next";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ufo/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/defu/dist/defu.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/hookable/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/unctx/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "tentang",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Tentang Kami | Dulur Digital" });
    const nilai = [
      { icon: "handshake", title: "Friendly", desc: "Berbicara jujur, tanpa jargon yang membingungkan pebisnis." },
      { icon: "badge-check", title: "Authentic", desc: "Solusi yang sesuai kebutuhan, tanpa janji indah yang tidak bisa dipegang." },
      { icon: "users", title: "Collaborative", desc: "Klien ikut membangun — dari discovery hingga deploy." }
    ];
    const timeline = [
      { step: "1", title: "Discovery", desc: "Diskusi kebutuhan, target, dan traffic. Hasilnya: spesifikasi awal & estimasi." },
      { step: "2", title: "Desain", desc: "Wireframe + desain UI responsif. Revisi terbatas sebelum build dimulai." },
      { step: "3", title: "Build", desc: "Pengembangan berkala (sprint 2 minggu) dengan demo tiap sprint." },
      { step: "4", title: "Acceptance", desc: "Uji coba bersama, perbaikan bug, dan pemeriksaan keamanan." },
      { step: "5", title: "Deploy & Pendampingan", desc: "Go-live, handover kode, pelatihan CMS, dan garansi maintenance." }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppIcon = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white text-sogan-navy" }, _attrs))}><section class="bg-gradient-to-b from-sogan-cream to-white py-16 lg:py-24 w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-5"><span class="inline-flex items-center gap-1.5 text-brand-orange font-bold text-xs uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "handshake",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Tentang Dulur Digital</span><h1 class="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">Diperlakukan Seperti <span class="text-gradient">Keluarga Sendiri</span></h1><p class="text-sogan-slate max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">&quot;Dulur&quot; berarti saudara. Kami memperlakukan setiap proyek klien seperti membangun produk milik saudara sendiri: transparan, bertanggung jawab, dan mengutamakan kualitas.</p></div></section><section class="py-16 lg:py-24 w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6"><div class="max-w-3xl mx-auto text-center space-y-3"><h2 class="text-3xl font-extrabold">Nilai Kami</h2><p class="text-sogan-slate text-sm">Prinsip bekerja yang membuat klien betah.</p></div><div class="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(nilai, (n) => {
        _push(`<div class="card rounded-2xl p-6 border border-sogan-parchment text-center"><div class="w-14 h-14 rounded-xl bg-brand-amber/10 text-brand-amber flex items-center justify-center mx-auto mb-4">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: n.icon,
          class: "w-7 h-7"
        }, null, _parent));
        _push(`</div><h3 class="font-bold text-lg">${ssrInterpolate(n.title)}</h3><p class="text-xs text-sogan-slate mt-2 leading-relaxed">${ssrInterpolate(n.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-16 lg:py-24 bg-sogan-cream w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center"><div class="lg:col-span-7 space-y-6"><span class="inline-flex items-center gap-1.5 text-brand-teal font-bold text-xs uppercase tracking-widest bg-brand-teal/10 px-3 py-1 rounded-full border border-brand-teal/20">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "user",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`Pimpinan</span><h2 class="text-3xl font-extrabold">Dwiki Kurniawan — CEO / Founder</h2><p class="text-sogan-slate text-sm leading-relaxed">Dulur Digital dikawal langsung oleh founder-nya: dari konsultasi awal, arsitektur, sampai handover. Berbasis di Kuningan, Jawa Barat, kami melayani klien di seluruh Indonesia dengan standar pengerjaan enterprise.</p><div class="flex flex-wrap gap-3 text-xs"><a href="tel:+6282118125430" class="card rounded-xl px-4 py-2.5 inline-flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "phone",
        class: "w-3.5 h-3.5 text-brand-amber"
      }, null, _parent));
      _push(`0821-1812-5430</a><span class="card rounded-xl px-4 py-2.5 inline-flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "map-pin",
        class: "w-3.5 h-3.5 text-brand-amber"
      }, null, _parent));
      _push(`Kuningan, Jawa Barat, Indonesia</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/kontak",
        class: "rounded-xl px-4 py-2.5 inline-flex items-center gap-2 bg-sogan-navy text-white hover:bg-brand-amber hover:text-sogan-navy transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AppIcon, {
              name: "message-circle",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`Hubungi Kami`);
          } else {
            return [
              createVNode(_component_AppIcon, {
                name: "message-circle",
                class: "w-3.5 h-3.5"
              }),
              createTextVNode("Hubungi Kami")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="lg:col-span-5"><div class="card rounded-3xl p-8 border border-sogan-parchment text-center"><div class="w-20 h-20 rounded-full bg-gradient-to-r from-brand-amber to-brand-orange flex items-center justify-center font-bold text-sogan-navy text-2xl mx-auto mb-4">DK</div><p class="font-bold text-lg">Dwiki Kurniawan</p><p class="text-xs text-sogan-slate">CEO / Founder Dulur Digital</p><p class="text-xs text-sogan-slate mt-4 leading-relaxed italic">&quot;Kami tidak menjual website — kami menghadirkan saudara digital yang bisa diandalkan jangka panjang.&quot;</p></div></div></div></section><section class="py-16 lg:py-24 w-full"><div class="max-w-7xl mx-auto px-4 sm:px-6"><div class="max-w-3xl mx-auto text-center space-y-3"><h2 class="text-3xl font-extrabold">Alur Kerja Kami</h2><p class="text-sogan-slate text-sm">Lima tahap yang jelas — tidak ada kejutan di tengah jalan.</p></div><div class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"><!--[-->`);
      ssrRenderList(timeline, (t) => {
        _push(`<div class="card rounded-2xl p-6 border border-sogan-parchment relative"><div class="w-10 h-10 rounded-full bg-brand-amber text-sogan-navy font-extrabold flex items-center justify-center font-mono mb-4">${ssrInterpolate(t.step)}</div><h4 class="font-bold text-sm">${ssrInterpolate(t.title)}</h4><p class="text-xs text-sogan-slate mt-2 leading-relaxed">${ssrInterpolate(t.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-16 bg-sogan-cream w-full text-center"><div class="max-w-5xl mx-auto px-4 sm:px-6 space-y-5"><h2 class="text-3xl font-extrabold">Mau Kenal Kami Lebih Dekat?</h2><p class="text-sogan-slate text-sm">Konsultasi gratis — langsung dengan founder, bukan sealers.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/kontak",
        class: "inline-block px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-brand-amber via-brand-orange to-brand-rose text-white shadow-xl hover:scale-105 transition-all text-sm uppercase tracking-wider"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AppIcon, {
              name: "message-circle",
              class: "w-4 h-4 mr-2 inline"
            }, null, _parent2, _scopeId));
            _push2(`Mulai Konsultasi `);
          } else {
            return [
              createVNode(_component_AppIcon, {
                name: "message-circle",
                class: "w-4 h-4 mr-2 inline"
              }),
              createTextVNode("Mulai Konsultasi ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/tentang.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=tentang-B54dRcs1.js.map
