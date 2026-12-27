import { and, eq } from 'drizzle-orm'
import { createError, defineEventHandler, getRouterParam } from 'nuxt/server'
import { photos } from '../../../../db/schema.ts'

export default defineEventHandler(async (event) => {
  const plantId = await requireOwnPlant(event)
  const id = Number(getRouterParam(event, 'photoId'))

  // Matching the plant too stops an owner from deleting photos of someone else's plant.
  const [photo] = Number.isInteger(id)
    ? await useDb()
        .delete(photos)
        .where(and(eq(photos.id, id), eq(photos.plantId, plantId)))
        .returning({ publicId: photos.publicId })
    : []
  if (!photo) throw createError({ status: 404, message: 'Photo not found' })

  await deletePhotoFiles([photo.publicId])
  return { id }
})
