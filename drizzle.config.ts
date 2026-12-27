import { mkdirSync } from 'node:fs'
import { defineConfig } from 'drizzle-kit'

const url = process.env.NUXT_DATABASE_URL || 'file:.data/planties.db'
if (url.startsWith('file:.data/')) mkdirSync('.data', { recursive: true })

export default defineConfig({
  dialect: 'turso',
  schema: './server/db/schema.ts',
  out: './server/db/migrations',
  dbCredentials: { url, authToken: process.env.NUXT_DATABASE_AUTH_TOKEN },
})
