export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const PHOTO_MAX_BYTES = 10 * 1024 * 1024
export const PHOTOS_PER_PLANT = 10

/** Asks Cloudinary for a cropped copy at the size we show, in the best format for the browser. */
export function resizedPhoto(url: string, width: number, height: number) {
  return url.replace('/upload/', `/upload/c_fill,g_auto,w_${width},h_${height},f_auto,q_auto/`)
}
