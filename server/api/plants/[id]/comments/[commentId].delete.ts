import { and, eq } from 'drizzle-orm'
import { createError, defineEventHandler, getRouterParam } from 'nuxt/server'
import { comments } from '../../../../db/schema.ts'

// Only the author can delete a comment; owning the plant isn't enough.
export default defineEventHandler(async (event) => {
  const { plant, user } = await requirePlant(event)
  const db = useDb()

  const id = Number(getRouterParam(event, 'commentId'))
  const [comment] = Number.isInteger(id)
    ? await db
        .select({ authorId: comments.authorId })
        .from(comments)
        .where(and(eq(comments.id, id), eq(comments.plantId, plant.id)))
    : []

  if (!comment) throw createError({ status: 404, message: 'Comment not found' })
  if (comment.authorId !== user.id) throw createError({ status: 403, message: 'This is not your comment' })

  await db.delete(comments).where(eq(comments.id, id))
  return { id }
})
