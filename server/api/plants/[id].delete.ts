import { eq } from 'drizzle-orm'
import { defineEventHandler } from 'nuxt/server'
import { photos, plants } from '../../db/schema.ts'

export default defineEventHandler(async (event) => {
  const id = await requireOwnPlant(event)
  const db = useDb()

  const files = await db.select({ publicId: photos.publicId }).from(photos).where(eq(photos.plantId, id))
  // Photo records, care entries and comments are removed by the database cascade.
  await db.delete(plants).where(eq(plants.id, id))
  await deletePhotoFiles(files.map(file => file.publicId))
  return { id }
})
