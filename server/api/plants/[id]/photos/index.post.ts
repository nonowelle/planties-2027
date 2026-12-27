import { eq } from 'drizzle-orm'
import { createError, defineEventHandler, getRequestHeader, setResponseStatus } from 'nuxt/server'
import { photos } from '../../../../db/schema.ts'

// Takes one photo per request, in a form field named "photo".
export default defineEventHandler(async (event) => {
  const plantId = await requireOwnPlant(event)
  const tooLarge = () => createError({ status: 413, message: 'Photos can be up to 10 MB' })

  // Refuse oversized requests before reading them; the margin covers the form's own overhead.
  const length = Number(getRequestHeader(event, 'content-length'))
  if (!length || length > PHOTO_MAX_BYTES + 10_000) throw tooLarge()

  const photo = await event.req.formData().then(form => form.get('photo'), () => null)
  if (!(photo instanceof Blob) || !PHOTO_TYPES.includes(photo.type)) {
    throw createError({ status: 400, message: 'Send a JPEG, PNG or WebP photo' })
  }
  if (photo.size > PHOTO_MAX_BYTES) throw tooLarge()

  const db = useDb()
  if (await db.$count(photos, eq(photos.plantId, plantId)) >= PHOTOS_PER_PLANT) {
    throw createError({ status: 409, message: `A plant can have up to ${PHOTOS_PER_PLANT} photos` })
  }

  const file = await uploadPhoto(photo)
  try {
    const [saved] = await db.insert(photos).values({ plantId, ...file }).returning({ id: photos.id, url: photos.url })
    setResponseStatus(event, 201)
    return saved!
  }
  catch (error) {
    // For example, the plant was deleted meanwhile: don't leave the file behind.
    await deletePhotoFiles([file.publicId])
    throw error
  }
})
