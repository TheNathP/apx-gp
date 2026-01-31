// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/scss/main.scss'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/scss/_variables.scss" as *;
            @use "~/assets/scss/_functions.scss" as *;
          `
        }
      }
    }
  },

  app: {
    head: {
      title: 'APX GP - Formula 1 Team',
    }
  },

  devtools: { enabled: true },
  modules: ['@nuxt/image']
})