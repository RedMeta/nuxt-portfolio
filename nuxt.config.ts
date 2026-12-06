// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  app: {
    head: {
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=neo-brutalist-3' }]
    }
  },
  devtools: { enabled: false },

  nitro: { preset: 'node-server' },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css']
})
