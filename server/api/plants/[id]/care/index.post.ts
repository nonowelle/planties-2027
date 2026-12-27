import { defineEventHandler, readValidatedBody, setResponseStatus } from 'nuxt/server'
import { careEntries } from '../../../../db/schema.ts'

export default defineEventHandler(async (event): Promise<CareEntry> => {
  const plantId = await requireOwnPlant(event)
  const { body } = await readValidatedBody(event, careFormSchema)

  const [entry] = await useDb().insert(careEntries).values({ plantId, body }).returning()

  setResponseStatus(event, 201)
  return { id: entry!.id, body: entry!.body, createdAt: entry!.createdAt.toISOString() }
})
