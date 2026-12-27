import { desc, eq } from 'drizzle-orm'
import { defineEventHandler } from 'nuxt/server'
import { careEntries } from '../../../../db/schema.ts'

// The care log is private: only the plant's owner can read it. Newest first.
export default defineEventHandler(async (event): Promise<CareEntry[]> => {
  const plantId = await requireOwnPlant(event)

  const entries = await useDb()
    .select({ id: careEntries.id, body: careEntries.body, createdAt: careEntries.createdAt })
    .from(careEntries)
    .where(eq(careEntries.plantId, plantId))
    .orderBy(desc(careEntries.id))

  return entries.map(entry => ({ ...entry, createdAt: entry.createdAt.toISOString() }))
})
