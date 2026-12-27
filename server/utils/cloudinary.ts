import { v2 as cloudinary } from 'cloudinary'
import { createError } from 'nuxt/server'

/** Cloudinary's uploader, signed in with our keys. */
function useUploader() {
  const { cloudName, apiKey, apiSecret } = useRuntimeConfig().cloudinary
  if (!cloudName || !apiKey || !apiSecret) {
    throw createError({ status: 503, message: 'Photo storage is not set up: add the NUXT_CLOUDINARY_* values to .env' })
  }
  cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret })
  return cloudinary.uploader
}

export async function uploadPhoto(photo: Blob) {
  const uploader = useUploader()
  const options = {
    folder: 'planties',
    resource_type: 'image' as const,
    // Cloudinary looks at the content itself, so a renamed file won't pass.
    allowed_formats: ['jpg', 'png', 'webp'],
  }
  const data = Buffer.from(await photo.arrayBuffer())

  return new Promise<{ url: string, publicId: string }>((resolve, reject) => {
    uploader.upload_stream(options, (error, result) => {
      if (result) return resolve({ url: result.secure_url, publicId: result.public_id })

      const hint = error?.http_code === 401 || error?.http_code === 403
        ? ' Check that the API key in .env is right and is allowed to create and delete files.'
        : ''
      console.error(`Cloudinary refused a photo: ${error?.message}.${hint}`)
      reject(createError({ status: 502, message: 'Photo upload failed' }))
    }).end(data)
  })
}

/** Removes files that are no longer used. A failure is logged and never stops the request. */
export async function deletePhotoFiles(publicIds: string[]) {
  await Promise.all(publicIds.map(async (publicId) => {
    try {
      await useUploader().destroy(publicId, { invalidate: true })
    }
    catch (error) {
      console.error(`Could not delete ${publicId} from Cloudinary:`, error)
    }
  }))
}
