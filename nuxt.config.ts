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
  // The server only runs on Node 24, so there's no need to compile for older versions.
  // server/utils/db.ts depends on this.
  nitro: { esbuild: { options: { target: 'es2022' } } },
  // Used by `npm test`, so it can run while the dev server is open.
  $test: {
    buildDir: '.cache/test/nuxt',
    nitro: { output: { dir: '.cache/test/output' } },
    // Lets tests/server.ts point sign-in at its stand-in for Google.
    runtimeConfig: { oauth: { google: { tokenURL: '', userURL: '' } } },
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
