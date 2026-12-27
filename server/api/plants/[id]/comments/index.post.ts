import { defineEventHandler, readValidatedBody, setResponseStatus } from 'nuxt/server'
import { comments } from '../../../../db/schema.ts'

export default defineEventHandler(async (event): Promise<PlantComment> => {
  const { plant, user } = await requirePlant(event)
  const { body } = await readValidatedBody(event, commentFormSchema)

  const [comment] = await useDb()
    .insert(comments)
    .values({ plantId: plant.id, authorId: user.id, body })
    .returning()

  setResponseStatus(event, 201)
  return {
    id: comment!.id,
    body: comment!.body,
    createdAt: comment!.createdAt.toISOString(),
    author: { id: user.id, name: user.name, avatarUrl: user.avatarUrl },
  }
})
