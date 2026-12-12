// Scroll-reveal composable: beri kelas .reveal & .reveal-visible saat elemen masuk viewport
export function useReveal() {
  onMounted(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.reveal-visible)");
    // ponytail: IntersectionObserver satu layer saja, cukup untuk situs kecil
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.transitionDelay = `${el.dataset.delay ?? 0}ms`;
            el.classList.add("reveal-visible");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    onUnmounted(() => io.disconnect());
  });
}