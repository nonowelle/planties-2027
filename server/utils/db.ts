import { drizzle } from 'drizzle-orm/libsql'
import * as schema from '../db/schema.ts'

function createDb() {
  const { url, authToken } = useRuntimeConfig().database
  return drizzle({ connection: { url, authToken: authToken || undefined }, schema })
}

let db: ReturnType<typeof createDb> | undefined

/** The shared database connection, opened on first use. */
export function useDb() {
  return db ??= createDb()
}
