import { _ as _sfc_main$1 } from "./AppIcon-C2RgkcCQ.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-Bzfk-0bh.js";
import { defineComponent, mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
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
  __name: "layanan",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Layanan | Dulur Digital" });
    const layananList = [
      { icon: "code", title: "Sistem Internal", desc: "Aplikasi riset & analisis, dashboard operasional, sistem integrasi internal. Fokus: efisiensi & stabilitas." },
      { icon: "smartphone", title: "Aplikasi Mobile", desc: "Aplikasi Android/iOS dengan backend API, notifikasi push, dan realtime. Cross-platform Flutter/React Native." },
      { icon: "server", title: "Backend API", desc: "API untuk sistem internal, mobile app, dan integrasi layanan eksternal (payment, e-invoicing, WhatsApp Gateway)." },
      { icon: "refresh-cw", title: "Migrasi & Modernisasi", desc: "Migrasi legacy ke arsitektur modern, refactoring, upgrade teknologi. Tanpa downtime berlebihan." },
      { icon: "monitor", title: "Web Platform", desc: "Platform web multi-tenant untuk layanan SaaS, dashboard admin, dan sistem booking/reservasi." },
      { icon: "settings", title: "Maintenance & SLA", desc: "Monitoring uptime 99.9%, patch keamanan, dan perbaikan bug. Support SLA sesuai paket." }
    ];
    const proses = [
      { step: "01", title: "Discovery", desc: "Konsultasi kebutuhan, riset pasar, dan riset teknologi. Mendapatkan spesifikasi awal & estimasi." },
      { step: "02", title: "Desain", desc: "UX/UI, wirefram, iterasi desain responsif (mobile-first) sampai persetujuan." },
      { step: "03", title: "Build", desc: "Pengembangan berdasarkan blueprint — arsitektur Microservices/Modular Monolith + backend Go & Node.js." },
      { step: "04", title: "Uji & Deploy", desc: "UAT dengan klien, CI/CD automation, go-live, dan handover kode." },
      { step: "05", title: "Support", desc: "Maintenance, patch, dan SLA sesuai kontrak — bersama tim engineering Dulur Digital." }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppIcon = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "py-12 bg-white text-sogan-navy w-full" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6"><section class="mb-16"><span class="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-sogan-parchment text-sogan-navy text-xs font-medium uppercase tracking-wider">Layanan</span><h1 class="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-sogan-navy leading-none mb-4">Layanan Pembuatan Sistem</h1><p class="text-sogan-slate text-lg leading-relaxed">Kami membangun sistem kerja dan aplikasi bisnis untuk perusahaan — fokus pada stabilitas, bukan kejar tren.</p></section><section class="mb-16"><h2 class="text-2xl sm:text-3xl font-display font-bold text-sogan-navy mb-8">Semua Layanan</h2><div class="grid md:grid-cols-2 gap-6"><!--[-->`);
      ssrRenderList(layananList, (l) => {
        _push(`<div class="card p-6 rounded-xl border border-sogan-parchment"><div class="w-12 h-12 rounded-xl border border-sogan-parchment flex items-center justify-center mb-3">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: l.icon,
          class: "w-5 h-5 text-sogan-gold"
        }, null, _parent));
        _push(`</div><h3 class="text-xl font-semibold text-sogan-navy mb-2">${ssrInterpolate(l.title)}</h3><p class="text-sogan-slate text-sm leading-relaxed">${ssrInterpolate(l.desc)}</p></div>`);
      });
      _push(`<!--]--></div></section><section class="mb-16"><h2 class="text-2xl sm:text-3xl font-display font-bold text-sogan-navy mb-8">Proses Kerja</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"><!--[-->`);
      ssrRenderList(proses, (p) => {
        _push(`<div class="card p-5 rounded-xl border border-sogan-parchment text-center"><div class="w-10 h-10 rounded-full bg-brand-amber text-sogan-navy font-extrabold flex items-center justify-center font-mono mb-3">${ssrInterpolate(p.step)}</div><h3 class="text-sm font-medium">${ssrInterpolate(p.title)}</h3><p class="text-xs text-sogan-slate mt-2 leading-relaxed">${ssrInterpolate(p.desc)}</p></div>`);
      });
      _push(`<!--]--></div></section><section class="card p-8 rounded-xl border border-sogan-parchment text-center"><h2 class="text-2xl font-display font-bold text-sogan-navy mb-3">Siap membangun sistem?</h2><p class="text-sogan-slate mb-5">Ceritakan kebutuhan Anda, kami bantu arahkan solusi yang paling sesuai.</p><div class="flex flex-col sm:flex-row gap-3 justify-center">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/kontak",
        class: "px-5 py-3 rounded text-xs font-medium text-sogan-navy border border-sogan-parchment hover:bg-sogan-parchment transition-colors inline-flex items-center gap-2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AppIcon, {
              name: "message-circle",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(` Konsultasi Gratis `);
          } else {
            return [
              createVNode(_component_AppIcon, {
                name: "message-circle",
                class: "w-4 h-4"
              }),
              createTextVNode(" Konsultasi Gratis ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/kalkulator",
        class: "px-5 py-3 rounded text-xs font-medium text-sogan-navy bg-sogan-parchment hover:bg-sogan-gold transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AppIcon, {
              name: "calculator",
              class: "w-4 h-4 mr-2"
            }, null, _parent2, _scopeId));
            _push2(` Estimasi Proyek `);
          } else {
            return [
              createVNode(_component_AppIcon, {
                name: "calculator",
                class: "w-4 h-4 mr-2"
              }),
              createTextVNode(" Estimasi Proyek ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/layanan.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=layanan-C9rlziv_.js.map
