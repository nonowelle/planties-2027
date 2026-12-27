// Starts the built app with an empty database, and stand-ins for Google and Cloudinary.
// Nothing here touches your own data or accounts.
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { drizzle } from 'drizzle-orm/libsql'
import { migrate } from 'drizzle-orm/libsql/migrator'
import type { TestProject } from 'vitest/node'

declare module 'vitest' {
  export interface ProvidedContext {
    appUrl: string
  }
}

export default async function setup(project: TestProject) {
  let uploads = 0
  const outside = createServer((request, response) => {
    let body = ''
    request.on('data', chunk => body += chunk)
    request.on('end', () => {
      const answer = (data: object) => response.setHeader('content-type', 'application/json').end(JSON.stringify(data))
      // The sign-in code is the member's name: it becomes the token, then the profile.
      if (request.url === '/token') return answer({ access_token: new URLSearchParams(body).get('code') })
      if (request.url === '/user') {
        const name = request.headers.authorization!.replace('Bearer ', '')
        return answer({ sub: name, name, email: `${name}@example.com` })
      }
      if (request.url!.endsWith('/image/upload')) {
        uploads++
        return answer({ public_id: `planties/${uploads}`, secure_url: `https://photos.test/upload/${uploads}.jpg` })
      }
      return answer({ result: 'ok' })
    })
  })
  await new Promise<void>(resolve => outside.listen(0, '127.0.0.1', resolve))
  const outsideUrl = `http://127.0.0.1:${(outside.address() as AddressInfo).port}`

  const folder = mkdtempSync(join(tmpdir(), 'planties-test-'))
  const databaseUrl = `file:${join(folder, 'test.db')}`
  const db = drizzle(databaseUrl)
  await migrate(db, { migrationsFolder: 'server/db/migrations' })
  db.$client.close()

  const app = spawn(process.execPath, ['.cache/test/output/server/index.mjs'], {
    stdio: ['ignore', 'pipe', 'inherit'],
    env: {
      PATH: process.env.PATH,
      HOST: '127.0.0.1',
      PORT: '0',
      NUXT_APP_SECRET: 'only-for-tests-only-for-tests-only-for-tests',
      NUXT_DATABASE_URL: databaseUrl,
      NUXT_OAUTH_GOOGLE_CLIENT_ID: 'test',
      NUXT_OAUTH_GOOGLE_CLIENT_SECRET: 'test',
      NUXT_OAUTH_GOOGLE_TOKEN_URL: `${outsideUrl}/token`,
      NUXT_OAUTH_GOOGLE_USER_URL: `${outsideUrl}/user`,
      NUXT_CLOUDINARY_CLOUD_NAME: 'test',
      NUXT_CLOUDINARY_API_KEY: 'test',
      NUXT_CLOUDINARY_API_SECRET: 'test',
      CLOUDINARY_URL: `cloudinary://test:test@test?upload_prefix=${outsideUrl}`,
    },
  })
  const appUrl = await new Promise<string>((resolve, reject) => {
    app.stdout.on('data', (text) => {
      const match = /Listening on (http:\S+)/.exec(String(text))
      if (match) resolve(match[1]!.replace(/\/$/, ''))
    })
    app.on('exit', code => reject(new Error(`The app stopped with code ${code}`)))
  })
  project.provide('appUrl', appUrl)

  return () => {
    app.kill()
    outside.close()
    rmSync(folder, { recursive: true, force: true })
  }
}
