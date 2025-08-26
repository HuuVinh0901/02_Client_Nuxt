// nuxt.config.js
export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  css: ["vuetify/styles", "@mdi/font/css/materialdesignicons.css"],

  build: {
    transpile: ["vuetify"],
  },

  runtimeConfig: {
    public: {
      appSecretKey: process.env.NUXT_APP_SECRET_KEY,
      apiBase: process.env.NUXT_PUBLIC_API_BASE_URL,
      imageStorage: process.env.NUXT_PUBLIC_STORAGE_URL,
    },
  },
});
