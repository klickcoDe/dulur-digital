<script setup lang="ts">
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl as string;

useSeoMeta({
  description: "Dulur Digital — jasa pembuatan website company profile, toko online, portal berita, landing page, web sekolah, mobile apps, dan refactoring. Diskon khusus UMKM.",
  ogType: "website",
  ogSiteName: "Dulur Digital",
  ogTitle: "Dulur Digital | Rekayasa Software Berbudaya Nusantara",
  ogDescription: "Jasa pembuatan website & software modern: company profile, toko online, portal berita, mobile apps, dan refactoring.",
  ogImage: `${siteUrl}/logo-dulur.png`,
  ogUrl: siteUrl,
  twitterCard: "summary_large_image",
  twitterTitle: "Dulur Digital",
  twitterDescription: "Jasa pembuatan website & software modern berbudaya Nusantara."
});

useHead({
  link: [{ rel: "canonical", href: siteUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Dulur Digital",
        url: siteUrl,
        logo: `${siteUrl}/logo-dulur.png`,
        description: "Jasa pembuatan website & software house berbasis Kuningan, Jawa Barat.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kuningan",
          addressRegion: "Jawa Barat",
          addressCountry: "ID"
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+62-821-1812-5430",
          contactType: "sales",
          areaServed: "ID"
        }
      })
    }
  ]
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(14px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>