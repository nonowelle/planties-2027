import { eq } from 'drizzle-orm'
import { defineEventHandler, readValidatedBody } from 'nuxt/server'
import { plants } from '../../db/schema.ts'

export default defineEventHandler(async (event) => {
  const id = await requireOwnPlant(event)
  const form = await readValidatedBody(event, plantFormSchema)

  await useDb().update(plants).set(form).where(eq(plants.id, id))
  return { id }
})
