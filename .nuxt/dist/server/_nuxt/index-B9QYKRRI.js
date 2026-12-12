import { _ as _sfc_main$1 } from "./AppIcon-C2RgkcCQ.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-Bzfk-0bh.js";
import { defineComponent, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { a as useSeoMeta } from "../server.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/hookable/dist/index.mjs";
import "lucide-vue-next";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ufo/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/defu/dist/defu.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/unctx/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Admin Dashboard | Dulur Digital" });
    const user = ref(null);
    const leads = ref([]);
    const loading = ref(true);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppIcon = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-sogan-navy min-h-screen py-8" }, _attrs))}><nav class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between mb-8"><div class="flex items-center gap-3"><div class="w-10 h-10 bg-sogan-gold/10 rounded-xl border border-sogan-gold/40 flex items-center justify-center">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "shield-check",
        class: "w-5 h-5 text-sogan-gold"
      }, null, _parent));
      _push(`</div><span class="text-xl font-display font-bold text-sogan-cream">Admin Dashboard</span></div><div class="flex items-center gap-3"><span class="text-sm font-medium text-slate-300">${ssrInterpolate(unref(user)?.nama)}${ssrInterpolate(unref(user)?.email_verified === true ? " ✓" : " (Belum terverifikasi)")}</span><button class="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border border-sogan-gold/40 text-sogan-gold hover:bg-sogan-gold/10 transition-colors">Keluar</button></div></nav>`);
      if (unref(loading)) {
        _push(`<div class="max-w-md mx-auto text-center py-20 text-slate-300">Memuat data...</div>`);
      } else if (!unref(user)) {
        _push(`<div class="max-w-md mx-auto text-center py-20"><div class="w-16 h-16 bg-sogan-terracotta/10 rounded-full border border-sogan-terracotta/40 flex items-center justify-center mx-auto mb-4">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: "lock",
          class: "w-8 h-8 text-sogan-terracotta"
        }, null, _parent));
        _push(`</div><h2 class="text-xl font-display font-bold text-sogan-cream">Harus Login</h2>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/auth/login",
          class: "mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-sogan-gold to-sogan-copper text-sogan-navy hover:brightness-110 transition-all"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AppIcon, {
                name: "log-in",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(` Masuk `);
            } else {
              return [
                createVNode(_component_AppIcon, {
                  name: "log-in",
                  class: "w-4 h-4"
                }),
                createTextVNode(" Masuk ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between mb-6"><h2 class="text-2xl font-display font-bold text-sogan-cream">Data Leads</h2></div><div class="overflow-x-auto">`);
        if (unref(leads).length) {
          _push(`<table class="w-full text-left text-slate-300 border-collapse"><thead><tr class="border-b border-sogan-gold/20 text-xs uppercase tracking-widest text-sogan-gold"><th class="py-3 px-4">Tanggal</th><th class="py-3 px-4">Nama</th><th class="py-3 px-4">Email</th><th class="py-3 px-4">Paket</th><th class="py-3 px-4">Est. Harga</th><th class="py-3 px-4">Durasi</th><th class="py-3 px-4">Status</th></tr></thead><tbody class="divide-y divide-sogan-gold/10"><!--[-->`);
          ssrRenderList(unref(leads), (l) => {
            _push(`<tr class="hover:bg-sogan-dark/40 transition-colors"><td class="py-3 px-4 text-sm">${ssrInterpolate(new Date(l.created_at).toLocaleDateString("id-ID"))}</td><td class="py-3 px-4 text-sm">${ssrInterpolate(l.nama)}</td><td class="py-3 px-4 text-sm">${ssrInterpolate(l.email)}</td><td class="py-3 px-4 text-sm text-sogan-gold">${ssrInterpolate(l.paket)}</td><td class="py-3 px-4 text-sm">Rp ${ssrInterpolate(Number(l.estimasi_harga).toLocaleString("id-ID"))}</td><td class="py-3 px-4 text-sm">${ssrInterpolate(l.estimasi_minggu)} minggu</td><td class="py-3 px-4 text-sm text-sogan-cream uppercase tracking-wider text-xs">${ssrInterpolate(l.status)}</td></tr>`);
          });
          _push(`<!--]--></tbody></table>`);
        } else {
          _push(`<p class="text-center py-8 text-slate-400">Belum ada data leads.</p>`);
        }
        _push(`</div></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-B9QYKRRI.js.map
