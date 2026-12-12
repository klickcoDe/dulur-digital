import { _ as _sfc_main$1 } from "./AppIcon-C2RgkcCQ.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-Bzfk-0bh.js";
import { defineComponent, mergeProps, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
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
  __name: "check-email",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Cek Email | Dulur Digital" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppIcon = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-br from-slate-50 via-white to-amber-50" }, _attrs))}><div class="w-full max-w-md rounded-3xl border border-sogan-parchment bg-white p-8 shadow-xl text-center space-y-4"><div class="mx-auto w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "mail",
        class: "w-7 h-7"
      }, null, _parent));
      _push(`</div><h1 class="text-2xl font-display font-bold text-sogan-navy">Cek email Anda</h1><p class="text-sm text-slate-600">Kami sudah mengirim tautan verifikasi. Buka inbox/spam lalu klik tautan untuk mengaktifkan akun.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "inline-flex px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-sogan-navy text-white hover:bg-brand-amber hover:text-sogan-navy transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Ke Dashboard `);
          } else {
            return [
              createTextVNode(" Ke Dashboard ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/auth/check-email.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=check-email-BkZfBinb.js.map
