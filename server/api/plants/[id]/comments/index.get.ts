import { desc, eq } from 'drizzle-orm'
import { defineEventHandler } from 'nuxt/server'
import { comments, users } from '../../../../db/schema.ts'

// Every member can read the comments on any plant. Newest first.
export default defineEventHandler(async (event): Promise<PlantComment[]> => {
  const { plant } = await requirePlant(event)

  const rows = await useDb()
    .select({
      id: comments.id,
      body: comments.body,
      createdAt: comments.createdAt,
      author: { id: users.id, name: users.name, avatarUrl: users.avatarUrl },
    })
    .from(comments)
    .innerJoin(users, eq(comments.authorId, users.id))
    .where(eq(comments.plantId, plant.id))
    .orderBy(desc(comments.id))

  return rows.map(row => ({ ...row, createdAt: row.createdAt.toISOString() }))
})
