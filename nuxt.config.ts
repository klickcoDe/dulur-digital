// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  modules: ["@nuxtjs/tailwindcss"],
  nitro: {
    experimental: { tasks: false }
  },
  runtimeConfig: {
    databaseUrl: "",
    redisUrl: "redis://localhost:6379",
    public: {
      siteUrl: process.env.PUBLIC_BASE_URL ?? "https://dulur.digital"
    }
  },
  ssr: true,
  css: ["~/assets/css/main.css"],
  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      title: "Dulur Digital | Rekayasa Software Berbudaya Nusantara",
      htmlAttrs: { lang: "id" },
      link: [
        { rel: "icon", href: "/favicon.ico" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap"
        }
      ]
    }
  },
  routeRules: {
    // ponytail: jangan SWR /api/** — response ter-autentikasi bisa bocor antar user.
    "/sitemap.xml": { cache: { maxAge: 86400 } },
    "/robots.txt": { cache: { maxAge: 86400 } }
  }
})