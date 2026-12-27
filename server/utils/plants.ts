import { eq } from 'drizzle-orm'
import { createError, getRouterParam, type RequestEvent } from 'nuxt/server'
import { plants } from '../db/schema.ts'

/** Returns the plant in the URL and the signed-in member, or stops the request. */
export async function requirePlant(event: RequestEvent) {
  const { user } = await requireUserSession(event)

  const id = Number(getRouterParam(event, 'id'))
  const [plant] = Number.isInteger(id)
    ? await useDb().select({ id: plants.id, ownerId: plants.ownerId }).from(plants).where(eq(plants.id, id))
    : []

  if (!plant) throw createError({ status: 404, message: 'Plant not found' })
  return { plant, user }
}

/** Returns the id of the plant in the URL, or stops the request if it isn't the member's own. */
export async function requireOwnPlant(event: RequestEvent) {
  const { plant, user } = await requirePlant(event)
  if (plant.ownerId !== user.id) throw createError({ status: 403, message: 'This is not your plant' })
  return plant.id
}
