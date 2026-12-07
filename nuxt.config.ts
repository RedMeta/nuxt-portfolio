// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  nitro: { preset: 'node-server' },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/base.css']
})
