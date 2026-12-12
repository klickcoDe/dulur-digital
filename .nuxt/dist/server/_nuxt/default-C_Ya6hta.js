import { defineComponent, mergeProps, useSSRContext, ref, unref, withCtx, createVNode, createTextVNode, toDisplayString } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { _ as __nuxt_component_0 } from "./nuxt-link-Bzfk-0bh.js";
import { _ as _sfc_main$2 } from "./AppIcon-C2RgkcCQ.js";
import { f as useRoute, _ as __nuxt_component_3 } from "../server.mjs";
import { _ as _imports_0 } from "./_virtual_public-5jejAU0w.js";
import { u as useAuth } from "./useAuth-DBFhUmVb.js";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ufo/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/defu/dist/defu.mjs";
import "lucide-vue-next";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/hookable/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/unctx/dist/index.mjs";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/home/klickd/Documents/Dulur/dulur-digital/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AppNavMotif",
  __ssrInlineRender: true,
  props: {
    flip: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<svg${ssrRenderAttrs(mergeProps({
        class: ["pointer-events-none select-none absolute top-0 z-0 h-20 w-44 opacity-50", __props.flip ? "right-0 -scale-x-100" : "left-0"],
        viewBox: "0 0 180 80",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true"
      }, _attrs))}><g stroke="#1A2D49" stroke-width="1.5" stroke-linecap="round" opacity=".5"><path d="M4 6c10 4 10 12 0 16"></path><path d="M24 6c10 4 10 12 0 16"></path><path d="M44 6c10 4 10 12 0 16"></path><path d="M4 34c10 4 10 12 0 16"></path><path d="M24 34c10 4 10 12 0 16"></path><path d="M44 34c10 4 10 12 0 16"></path></g><g stroke="#D9B767" stroke-width="1.5" stroke-linecap="round" opacity=".6"><path d="M66 16c8 4 8 10 0 14"></path><path d="M82 16c8 4 8 10 0 14"></path><path d="M66 40c8 4 8 10 0 14"></path></g><g stroke="#1A2D49" stroke-width="1.2" opacity=".7"><line x1="110" y1="20" x2="140" y2="12"></line><line x1="140" y1="12" x2="168" y2="30"></line><line x1="110" y1="20" x2="132" y2="44"></line><line x1="132" y1="44" x2="168" y2="30"></line></g><g><circle class="nav-node" cx="110" cy="20" r="3" fill="#1A2D49"></circle><circle class="nav-node" cx="140" cy="12" r="2.4" fill="#D9B767"></circle><circle class="nav-node" cx="168" cy="30" r="2.8" fill="#1A2D49"></circle><circle class="nav-node" cx="132" cy="44" r="2.2" fill="#D9B767"></circle></g></svg>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppNavMotif.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const { user } = useAuth();
    const menuOpen = ref(false);
    const scrolled = ref(false);
    const scrollPct = ref(0);
    const showBackToTop = ref(false);
    const nav = [
      { to: "/", label: "Beranda" },
      { to: "/layanan", label: "Layanan" },
      { to: "/kalkulator", label: "Estimasi" },
      { to: "/tentang", label: "Tentang" },
      { to: "/kontak", label: "Kontak" }
    ];
    const route = useRoute();
    const isActive = (to) => route.fullPath === to || to !== "/" && route.fullPath.startsWith(to);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppNavMotif = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_AppIcon = _sfc_main$2;
      const _component_NuxtPage = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex flex-col bg-white text-sogan-navy selection:bg-brand-amber selection:text-sogan-navy overflow-x-hidden" }, _attrs))}><div class="fixed top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-brand-amber to-brand-orange transition-all duration-100" style="${ssrRenderStyle({ width: unref(scrollPct) + "%" })}"></div><header class="${ssrRenderClass([unref(scrolled) ? "border-brand-amber/40 shadow-md shadow-brand-amber/10" : "border-sogan-parchment", "sticky top-0 z-50 border-b backdrop-blur bg-white/90 transition-colors duration-300"])}">`);
      _push(ssrRenderComponent(_component_AppNavMotif, null, null, _parent));
      _push(ssrRenderComponent(_component_AppNavMotif, { flip: "" }, null, _parent));
      _push(`<div class="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between relative z-10 gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-3 group shrink-0"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", _imports_0)} alt="Dulur Digital" class="h-12 sm:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300"${_scopeId}><div class="hidden sm:block group-hover:translate-x-0.5 transition-transform duration-300 text-sm"${_scopeId}><span class="font-display font-bold text-lg tracking-tight text-sogan-navy leading-none"${_scopeId}>Dulur Digital</span><span class="block font-mono text-[9px] uppercase tracking-widest text-brand-amber"${_scopeId}>software house</span></div>`);
          } else {
            return [
              createVNode("img", {
                src: _imports_0,
                alt: "Dulur Digital",
                class: "h-12 sm:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              }),
              createVNode("div", { class: "hidden sm:block group-hover:translate-x-0.5 transition-transform duration-300 text-sm" }, [
                createVNode("span", { class: "font-display font-bold text-lg tracking-tight text-sogan-navy leading-none" }, "Dulur Digital"),
                createVNode("span", { class: "block font-mono text-[9px] uppercase tracking-widest text-brand-amber" }, "software house")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="hidden lg:flex items-center gap-1 text-sm font-medium"><!--[-->`);
      ssrRenderList(nav, (n) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: n.to,
          to: n.to,
          class: ["relative px-3 py-2 rounded-lg text-sogan-slate hover:text-sogan-navy hover:bg-sogan-navy/5 transition-all", isActive(n.to) ? "text-sogan-navy font-semibold bg-sogan-navy/5" : ""]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(n.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(n.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav>`);
      if (unref(user)) {
        _push(`<div class="flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/profile",
          class: "flex items-center gap-2 rounded-xl border border-sogan-parchment px-2.5 py-1.5 hover:border-brand-amber transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="w-8 h-8 rounded-full bg-gradient-to-br from-brand-amber to-brand-orange text-white flex items-center justify-center text-xs font-bold"${_scopeId}>${ssrInterpolate(unref(user).nama?.trim().split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?")}</span><span class="hidden sm:block text-xs font-semibold text-sogan-navy max-w-[110px] truncate"${_scopeId}>${ssrInterpolate(unref(user).nama)}</span>`);
            } else {
              return [
                createVNode("span", { class: "w-8 h-8 rounded-full bg-gradient-to-br from-brand-amber to-brand-orange text-white flex items-center justify-center text-xs font-bold" }, toDisplayString(unref(user).nama?.trim().split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?"), 1),
                createVNode("span", { class: "hidden sm:block text-xs font-semibold text-sogan-navy max-w-[110px] truncate" }, toDisplayString(unref(user).nama), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin",
          class: "hidden sm:inline-flex px-3 py-2 rounded-lg text-xs font-semibold text-sogan-navy border border-sogan-parchment hover:border-brand-amber transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Dashboard`);
            } else {
              return [
                createTextVNode("Dashboard")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<button class="px-3 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-brand-amber to-brand-orange hover:brightness-105 transition-all">Keluar</button></div>`);
      } else {
        _push(`<div class="flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/auth/login",
          class: "hidden sm:inline-flex px-4 py-2.5 rounded-lg text-xs font-semibold text-sogan-navy border border-sogan-parchment hover:border-brand-amber transition-colors"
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
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/auth/register",
          class: "hidden sm:inline-flex px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-sogan-navy hover:bg-brand-amber hover:text-sogan-navy transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Daftar`);
            } else {
              return [
                createTextVNode("Daftar")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<a href="https://wa.me/6282118125430" target="_blank" rel="noopener" class="pulse-cta px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-brand-amber to-brand-orange hover:brightness-105 shadow-lg shadow-brand-orange/20 transition-all flex items-center gap-1.5">`);
        _push(ssrRenderComponent(_component_AppIcon, {
          name: "message-circle",
          class: "w-3.5 h-3.5"
        }, null, _parent));
        _push(` Mulai Sekarang </a></div>`);
      }
      _push(`<button class="lg:hidden text-sogan-navy p-2 shrink-0" aria-label="Menu">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: unref(menuOpen) ? "x" : "menu",
        class: "w-6 h-6"
      }, null, _parent));
      _push(`</button></div>`);
      if (unref(menuOpen)) {
        _push(`<div class="lg:hidden relative z-10 border-t border-sogan-parchment bg-white px-6 py-4 space-y-1"><!--[-->`);
        ssrRenderList(nav, (n) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: n.to,
            to: n.to,
            class: ["block text-sm font-medium py-2.5 pl-3 border-l-2 border-transparent hover:border-brand-amber hover:text-brand-amber hover:bg-sogan-navy/5 rounded-r-lg transition-all", isActive(n.to) ? "text-brand-amber font-semibold border-brand-amber bg-sogan-navy/5" : "text-sogan-navy"],
            onClick: ($event) => menuOpen.value = false
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(n.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(n.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]-->`);
        if (unref(user)) {
          _push(`<!--[-->`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/profile",
            class: "block text-xs font-semibold text-center text-sogan-navy border border-sogan-parchment rounded-lg px-3 py-3 mt-3",
            onClick: ($event) => menuOpen.value = false
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Profil (${ssrInterpolate(unref(user).nama)})`);
              } else {
                return [
                  createTextVNode("Profil (" + toDisplayString(unref(user).nama) + ")", 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<button class="block w-full text-xs font-semibold text-center text-white bg-sogan-navy rounded-lg px-3 py-3 mt-2">Keluar</button><!--]-->`);
        } else {
          _push(`<!--[-->`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/auth/login",
            class: "block text-xs font-semibold text-center text-sogan-navy border border-sogan-parchment rounded-lg px-3 py-3 mt-3",
            onClick: ($event) => menuOpen.value = false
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
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/auth/register",
            class: "block text-xs font-semibold text-center text-white bg-sogan-navy rounded-lg px-3 py-3 mt-2",
            onClick: ($event) => menuOpen.value = false
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Daftar`);
              } else {
                return [
                  createTextVNode("Daftar")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<!--]-->`);
        }
        _push(`<a href="https://wa.me/6282118125430" target="_blank" rel="noopener" class="block text-xs font-semibold text-center text-white bg-gradient-to-r from-brand-amber to-brand-orange rounded-lg px-3 py-3 mt-3">Mulai Sekarang</a></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header><div class="${ssrRenderClass([{ "opacity-100 pointer-events-auto": unref(showBackToTop) }, "fixed bottom-6 right-6 z-40 opacity-0 transition-opacity duration-300"])}"><button class="w-10 h-10 rounded-full bg-sogan-navy text-white flex items-center justify-center shadow-lg hover:bg-brand-amber transition-colors">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "arrow-up",
        class: "w-5 h-5"
      }, null, _parent));
      _push(`</button></div><main class="flex-grow relative">`);
      _push(ssrRenderComponent(_component_NuxtPage, null, null, _parent));
      _push(`</main><footer class="border-t border-sogan-parchment bg-white py-10 mt-auto"><div class="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-3 gap-10 text-sogan-slate text-sm leading-relaxed"><div><div class="flex items-center gap-2 mb-3"><img${ssrRenderAttr("src", _imports_0)} alt="Dulur Digital" class="h-8 w-auto object-contain"><p class="font-display font-bold text-lg text-sogan-navy">Dulur Digital</p></div><p>Jasa pembuatan website company profile, toko online, portal berita, landing page, web sekolah, mobile apps dan refactoring — diskon khusus UMKM.</p><div class="mt-4 flex gap-3"><a href="https://wa.me/6282118125430" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-xs hover:text-brand-amber transition-colors">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "message-circle",
        class: "w-3 h-3"
      }, null, _parent));
      _push(` 0821-1812-5430 </a></div></div><div><p class="font-mono text-[10px] uppercase tracking-widest text-brand-amber mb-3">Navigasi</p><!--[-->`);
      ssrRenderList(nav, (n) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: n.to,
          to: n.to,
          class: "block hover:text-brand-amber transition-colors mb-2 text-sm text-sogan-navy"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(n.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(n.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div><div><p class="font-mono text-[10px] uppercase tracking-widest text-brand-amber mb-3">Ditemukan di</p><p class="mb-2">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "map-pin",
        class: "w-3.5 h-3.5 text-brand-amber mr-2 inline"
      }, null, _parent));
      _push(` Kuningan, Jawa Barat, Indonesia</p><p class="mb-2">`);
      _push(ssrRenderComponent(_component_AppIcon, {
        name: "users",
        class: "w-3.5 h-3.5 text-brand-amber mr-2 inline"
      }, null, _parent));
      _push(` Dwiki Kurniawan — CEO / Founder</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/kontak",
        class: "inline-flex items-center gap-1.5 text-sm hover:text-brand-amber transition-colors text-sogan-navy"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AppIcon, {
              name: "external-link",
              class: "w-3 h-3"
            }, null, _parent2, _scopeId));
            _push2(` Konsultasi Gratis `);
          } else {
            return [
              createVNode(_component_AppIcon, {
                name: "external-link",
                class: "w-3 h-3"
              }),
              createTextVNode(" Konsultasi Gratis ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="max-w-7xl mx-auto px-4 sm:px-6 border-t border-sogan-parchment mt-10 pt-6 text-[10px] uppercase tracking-widest text-sogan-slate text-center"> © ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} Dulur Digital Studio. Semua hak cipta dilindungi. </div></footer></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=default-C_Ya6hta.js.map
