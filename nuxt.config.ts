// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },
  components: [{ path: '~/components', pathPrefix: false }],
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Flower Shop | Beautiful Bouquets for Every Moment',
      meta: [
        { name: 'description', content: 'Discover beautiful flower bouquets for birthdays, celebrations, and special moments. Explore our flower collection and order easily via WhatsApp.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Flower Shop | Beautiful Bouquets for Every Moment' },
        { property: 'og:description', content: 'Discover beautiful flower bouquets for birthdays, celebrations, and special moments. Order easily via WhatsApp.' },
        { property: 'og:image', content: '/og.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap' },
      ],
    },
  },
})
