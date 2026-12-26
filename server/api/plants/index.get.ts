import { desc, eq, sql } from 'drizzle-orm'
import { defineEventHandler } from 'nuxt/server'
import { photos, plants, users } from '../../db/schema.ts'

// Everyone's plants, newest first.
export default defineEventHandler(async (event): Promise<PlantSummary[]> => {
  await requireUserSession(event)

  return useDb()
    .select({
      id: plants.id,
      name: plants.name,
      family: plants.family,
      owner: { id: users.id, name: users.name },
      photoUrl: sql<string | null>`(
        select ${photos.url} from ${photos}
        where ${photos.plantId} = ${plants.id}
        order by ${photos.id} limit 1
      )`,
    })
    .from(plants)
    .innerJoin(users, eq(plants.ownerId, users.id))
    .orderBy(desc(plants.id))
})
