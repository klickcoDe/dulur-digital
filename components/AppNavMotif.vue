<script setup lang="ts">
defineProps<{ flip?: boolean }>();
</script>

<template>
  <svg
    class="pointer-events-none select-none absolute top-0 z-0 h-20 w-44 opacity-50"
    :class="flip ? 'right-0 -scale-x-100' : 'left-0'"
    viewBox="0 0 180 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Batik parang: kurva berulang -->
    <g stroke="#1A2D49" stroke-width="1.5" stroke-linecap="round" opacity=".5">
      <path d="M4 6c10 4 10 12 0 16" />
      <path d="M24 6c10 4 10 12 0 16" />
      <path d="M44 6c10 4 10 12 0 16" />
      <path d="M4 34c10 4 10 12 0 16" />
      <path d="M24 34c10 4 10 12 0 16" />
      <path d="M44 34c10 4 10 12 0 16" />
    </g>
    <g stroke="#D9B767" stroke-width="1.5" stroke-linecap="round" opacity=".6">
      <path d="M66 16c8 4 8 10 0 14" />
      <path d="M82 16c8 4 8 10 0 14" />
      <path d="M66 40c8 4 8 10 0 14" />
    </g>
    <!-- Neuron network -->
    <g stroke="#1A2D49" stroke-width="1.2" opacity=".7">
      <line x1="110" y1="20" x2="140" y2="12" />
      <line x1="140" y1="12" x2="168" y2="30" />
      <line x1="110" y1="20" x2="132" y2="44" />
      <line x1="132" y1="44" x2="168" y2="30" />
    </g>
    <g>
      <circle class="nav-node" cx="110" cy="20" r="3" fill="#1A2D49" />
      <circle class="nav-node" cx="140" cy="12" r="2.4" fill="#D9B767" />
      <circle class="nav-node" cx="168" cy="30" r="2.8" fill="#1A2D49" />
      <circle class="nav-node" cx="132" cy="44" r="2.2" fill="#D9B767" />
    </g>
  </svg>
</template>