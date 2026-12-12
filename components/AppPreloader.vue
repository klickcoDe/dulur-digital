<script setup lang="ts">
const hidden = ref(false);
let minTimer: ReturnType<typeof setTimeout> | undefined;
let loadTimer: ReturnType<typeof setTimeout> | undefined;

onMounted(() => {
  // Tampilkan minimal 1.2s, sembunyikan setelah halaman siap.
  minTimer = setTimeout(() => { hidden.value = true; }, 1200);
  if (document.readyState !== "complete") {
    window.addEventListener("load", () => { loadTimer = setTimeout(() => { hidden.value = true; }, 400); }, { once: true });
  }
  // Failsafe: jangan pernah memblokir lebih dari 3s.
  loadTimer = loadTimer ?? setTimeout(() => { hidden.value = true; }, 3000);
});
onUnmounted(() => { clearTimeout(minTimer); clearTimeout(loadTimer); });
</script>

<template>
  <div class="preloader" :class="{ hide: hidden }" aria-hidden="true">
    <img src="/logo-dulur.png" alt="Dulur Digital" class="preloader-logo" />
    <div class="preloader-ring"></div>
    <div class="preloader-bar"></div>
    <p class="preloader-text">Dulur Digital</p>
  </div>
</template>
