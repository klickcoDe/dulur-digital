import { _ as __nuxt_component_0 } from "./nuxt-link-Bzfk-0bh.js";
import { defineComponent, computed, ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { a as useSeoMeta, f as useRoute } from "../server.mjs";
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
  __name: "verify-email",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Verifikasi Email | Dulur Digital" });
    const route = useRoute();
    computed(() => String(route.query.token || ""));
    const status = ref("idle");
    const message = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-sogan-navy min-h-screen flex items-center justify-center px-4 py-16" }, _attrs))}><div class="card border border-sogan-gold/20 p-8 rounded-3xl w-full max-w-md space-y-6 bg-white/5 backdrop-blur text-center"><h2 class="text-2xl font-display font-bold text-sogan-cream">Verifikasi Email</h2>`);
      if (unref(status) === "loading") {
        _push(`<p class="text-slate-400">Memverifikasi...</p>`);
      } else if (unref(status) === "success") {
        _push(`<!--[--><p class="text-emerald-400">${ssrInterpolate(unref(message))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin",
          class: "inline-flex px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-sogan-gold to-sogan-copper text-sogan-navy hover:brightness-110 transition-all"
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
        _push(`<!--]-->`);
      } else {
        _push(`<!--[--><p class="text-sogan-terracotta">${ssrInterpolate(unref(message))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/auth/register",
          class: "inline-flex px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-sogan-gold/40 text-sogan-gold hover:bg-sogan-gold/10 transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Daftar Ulang `);
            } else {
              return [
                createTextVNode(" Daftar Ulang ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/auth/verify-email.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=verify-email-5RoBaVM4.js.map
