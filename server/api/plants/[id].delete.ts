import { eq } from 'drizzle-orm'
import { defineEventHandler } from 'nuxt/server'
import { plants } from '../../db/schema.ts'

export default defineEventHandler(async (event) => {
  const id = await requireOwnPlant(event)

  // Photos, care entries and comments are removed by the database cascade.
  await useDb().delete(plants).where(eq(plants.id, id))
  return { id }
})
