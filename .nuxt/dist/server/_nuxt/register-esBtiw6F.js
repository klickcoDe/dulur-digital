import { _ as _sfc_main$1 } from "./AppIcon-C2RgkcCQ.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-Bzfk-0bh.js";
import { defineComponent, reactive, ref, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderDynamicModel, ssrRenderStyle, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { a as useSeoMeta } from "../server.mjs";
import { u as useAuth } from "./useAuth-DBFhUmVb.js";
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
  __name: "register",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "Daftar Akun | Dulur Digital" });
    useAuth();
    const form = reactive({ nama: "", email: "", password: "" });
    const errorMsg = ref("");
    const submitting = ref(false);
    const showPassword = ref(false);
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppIcon = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-br from-slate-50 via-white to-amber-50" }, _attrs))}><div class="w-full max-w-md rounded-3xl border border-sogan-parchment bg-white p-8 shadow-xl transition-all"><div class="flex flex-col items-center text-center mb-6"><div class="w-16 h-16 rounded-full bg-gradient-to-br from-brand-amber to-brand-orange text-white flex items-center justify-center text-xl font-bold mb-3 ring-4 ring-amber-100 transition-transform">${ssrInterpolate(unref(initials))}</div><h1 class="text-2xl font-display font-bold text-sogan-navy">Buat Akun</h1><p class="text-sm text-slate-500 mt-1">Gratis, hanya butuh 30 detik.</p></div><form class="space-y-4"><div><label class="block text-xs font-semibold uppercase tracking-wider text-sogan-slate mb-1.5">Nama Lengkap</label><input${ssrRenderAttr("value", unref(form).nama)} type="text" autocomplete="name" required class="${ssrRenderClass([unref(form).nama && unref(form).nama.trim().length < 2 ? "border-red-300" : "border-sogan-parchment", "w-full bg-slate-50 border rounded-xl px-4 py-3 text-sogan-navy outline-none transition-colors focus:border-brand-amber focus:bg-white"])}" placeholder="Budi Santoso">`);
      if (unref(form).nama && unref(form).nama.trim().length < 2) {
        _push(`<p class="text-xs text-red-500 mt-1">Minimal 2 karakter</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div><label class="block text-xs font-semibold uppercase tracking-wider text-sogan-slate mb-1.5">Email</label><div class="relative"><input${ssrRenderAttr("value", unref(form).email)} type="email" autocomplete="email" required class="${ssrRenderClass([unref(form).email && !unref(emailValid) ? "border-red-300" : "border-sogan-parchment", "w-full bg-slate-50 border rounded-xl px-10 py-3 text-sogan-navy outline-none transition-colors focus:border-brand-amber focus:bg-white"])}" placeholder="nama@email.com">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "mail",
        class: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
      }, null, _parent));
      if (unref(emailValid)) {
        _push(`<span class="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500">✓</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div><label class="block text-xs font-semibold uppercase tracking-wider text-sogan-slate mb-1.5">Kata Sandi</label><div class="relative"><input${ssrRenderDynamicModel(unref(showPassword) ? "text" : "password", unref(form).password, null)}${ssrRenderAttr("type", unref(showPassword) ? "text" : "password")} autocomplete="new-password" required minlength="6" class="${ssrRenderClass([unref(form).password && unref(form).password.length < 6 ? "border-red-300" : "border-sogan-parchment", "w-full bg-slate-50 border rounded-xl px-10 pr-11 py-3 text-sogan-navy outline-none transition-colors focus:border-brand-amber focus:bg-white"])}" placeholder="Minimal 6 karakter">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "lock",
        class: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
      }, null, _parent));
      _push(`<button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sogan-navy" aria-label="Lihat password">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: unref(showPassword) ? "eye-off" : "eye",
        class: "w-4.5 h-4.5"
      }, null, _parent));
      _push(`</button></div>`);
      if (unref(form).password) {
        _push(`<div class="mt-2 space-y-1"><div class="h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="${ssrRenderClass([unref(strengthColor), "h-full rounded-full transition-all duration-300"])}" style="${ssrRenderStyle({ width: (unref(strength) + 1) / 5 * 100 + "%" })}"></div></div><p class="text-xs text-slate-500">Kekuatan: <strong>${ssrInterpolate(unref(strengthLabel))}</strong></p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button type="submit"${ssrIncludeBooleanAttr(!unref(canSubmit)) ? " disabled" : ""} class="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-amber to-brand-orange shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0">`);
      if (unref(submitting)) {
        _push(`<span class="inline-flex items-center gap-2"><span class="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> Membuat akun... </span>`);
      } else {
        _push(`<span class="inline-flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: "user-plus",
          class: "w-4 h-4"
        }, null, _parent));
        _push(` Daftar Sekarang</span>`);
      }
      _push(`</button></form>`);
      if (unref(errorMsg)) {
        _push(`<p class="mt-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5 text-center">${ssrInterpolate(unref(errorMsg))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<p class="text-sm text-slate-500 text-center mt-5"> Sudah punya akun? `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/auth/login",
        class: "text-brand-amber font-semibold hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Masuk`);
          } else {
            return [
              createTextVNode("Masuk")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</p></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/auth/register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=register-esBtiw6F.js.map
