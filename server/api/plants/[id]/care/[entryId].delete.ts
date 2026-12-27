import { and, eq } from 'drizzle-orm'
import { createError, defineEventHandler, getRouterParam } from 'nuxt/server'
import { careEntries } from '../../../../db/schema.ts'

export default defineEventHandler(async (event) => {
  const plantId = await requireOwnPlant(event)
  const id = Number(getRouterParam(event, 'entryId'))

  // Matching the plant too stops an owner from deleting entries of someone else's plant.
  const deleted = Number.isInteger(id)
    ? await useDb()
        .delete(careEntries)
        .where(and(eq(careEntries.id, id), eq(careEntries.plantId, plantId)))
        .returning({ id: careEntries.id })
    : []
  if (!deleted.length) throw createError({ status: 404, message: 'Entry not found' })

  return { id }
})
