// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-26',
  modules: ['@nuxt/ui', '@pinia/nuxt', 'nuxt-auth-utils'],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: true },
  runtimeConfig: {
    // Overridden by NUXT_DATABASE_URL and NUXT_DATABASE_AUTH_TOKEN.
    database: {
      url: 'file:.data/planties.db',
      authToken: '',
    },
    // Photo storage, set by NUXT_CLOUDINARY_CLOUD_NAME, _API_KEY and _API_SECRET.
    cloudinary: { cloudName: '', apiKey: '', apiSecret: '' },
    // Members stay signed in for a week.
    session: { maxAge: 60 * 60 * 24 * 7 },
  },
  // Safari refuses secure cookies on http://localhost.
  $development: {
    runtimeConfig: {
      session: { cookie: { secure: false } },
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
})
