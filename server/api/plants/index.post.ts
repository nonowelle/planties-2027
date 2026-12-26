import { defineEventHandler, readValidatedBody, setResponseStatus } from 'nuxt/server'
import { plants } from '../../db/schema.ts'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const form = await readValidatedBody(event, plantFormSchema)

  const [plant] = await useDb()
    .insert(plants)
    .values({ ...form, ownerId: user.id })
    .returning({ id: plants.id })

  setResponseStatus(event, 201)
  return { id: plant!.id }
})
