import { asc, eq } from 'drizzle-orm'
import { createError, defineEventHandler, getRouterParam } from 'nuxt/server'
import { photos, plants, users } from '../../db/schema.ts'

export default defineEventHandler(async (event): Promise<PlantDetails> => {
  await requireUserSession(event)

  const id = Number(getRouterParam(event, 'id'))
  const db = useDb()

  const [plant] = Number.isInteger(id)
    ? await db
        .select({
          id: plants.id,
          name: plants.name,
          family: plants.family,
          purchasedOn: plants.purchasedOn,
          watering: plants.watering,
          notes: plants.notes,
          owner: { id: users.id, name: users.name },
        })
        .from(plants)
        .innerJoin(users, eq(plants.ownerId, users.id))
        .where(eq(plants.id, id))
    : []

  if (!plant) throw createError({ status: 404, message: 'Plant not found' })

  return {
    ...plant,
    photos: await db
      .select({ id: photos.id, url: photos.url })
      .from(photos)
      .where(eq(photos.plantId, id))
      .orderBy(asc(photos.id)),
  }
})
