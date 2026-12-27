import * as schema from '../db/schema.ts'

const { url, authToken } = useRuntimeConfig().database

// A local file needs a driver with parts made for this computer, which are missing on Vercel.
// A remote database (Turso) only needs the web driver, so load just the one we use.
const { drizzle } = url.startsWith('file:')
  ? await import('drizzle-orm/libsql/node')
  : await import('drizzle-orm/libsql/web')

function createDb() {
  return drizzle({ connection: { url, authToken: authToken || undefined }, schema })
}

let db: ReturnType<typeof createDb> | undefined

/** The shared database connection, opened on first use. */
export function useDb() {
  return db ??= createDb()
}
