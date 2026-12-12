<script setup lang="ts">
import { icons } from "lucide-vue-next"
import { computed } from "vue"
const props = defineProps<{ name?: string }>()
const aliases: Record<string, string> = {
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
}
const Icon = computed(() => {
  const raw = props.name ? String(props.name) : "message-circle"
  const name = aliases[raw] || raw
  const key = name.replace(/(?:^|-)(\w)/g, (_, c: string) => c.toUpperCase())
  return (icons as Record<string, any>)[key] || icons.MessageCircle
})
</script>
<template>
  <component :is="Icon" v-bind="$attrs" />
</template>
