import { eq } from 'drizzle-orm'
import { createError, getRouterParam, type RequestEvent } from 'nuxt/server'
import { plants } from '../db/schema.ts'

/** Returns the id of the plant in the URL, or stops the request if it isn't the member's own. */
export async function requireOwnPlant(event: RequestEvent) {
  const { user } = await requireUserSession(event)

  const id = Number(getRouterParam(event, 'id'))
  const [plant] = Number.isInteger(id)
    ? await useDb().select({ ownerId: plants.ownerId }).from(plants).where(eq(plants.id, id))
    : []

  if (!plant) throw createError({ status: 404, message: 'Plant not found' })
  if (plant.ownerId !== user.id) throw createError({ status: 403, message: 'This is not your plant' })
  return id
}
