import { defineComponent, computed, createVNode, resolveDynamicComponent, mergeProps, useSSRContext } from "vue";
import { ssrRenderVNode } from "vue/server-renderer";
import { icons } from "lucide-vue-next";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AppIcon",
  __ssrInlineRender: true,
  props: {
    name: {}
  },
  setup(__props) {
    const props = __props;
    const aliases = {
      "layer-group": "layers",
      "mobile-screen": "smartphone",
      "screwdriver-wrench": "wrench",
      "whatsapp": "message-circle",
      "refresh": "refresh-cw",
      "code-2": "code",
      "code-commit": "code",
      "xmark": "x",
      "om": "sparkles",
      "network-wired": "server",
      "cubes": "layers",
      "envelope": "mail",
      "comments": "message-circle"
    };
    const Icon = computed(() => {
      const raw = props.name ? String(props.name) : "message-circle";
      const name = aliases[raw] || raw;
      const key = name.replace(/(?:^|-)(\w)/g, (_, c) => c.toUpperCase());
      return icons[key] || icons.MessageCircle;
    });
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(Icon.value), mergeProps(_ctx.$attrs, _attrs), null), _parent);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppIcon.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
//# sourceMappingURL=AppIcon-C2RgkcCQ.js.map
