// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ["@zadigetvoltaire/nuxt-gtm"],
  gtm: {
    debug: true,
    defer: false,
    trackOnNextTick: false,
    compatibility: false
  },
  runtimeConfig: {
    public: {
      gtm: {
        id: process.env.GTM_ID
      }
    }
  }
  router: {
  }
})
