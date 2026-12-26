/** Cookie holding the page to go back to after signing in. */
export const RETURN_TO_COOKIE = 'planties-return-to'

/** Returns the path if it points inside this app, otherwise the fallback. */
export function safeReturnPath(path: string | undefined | null, fallback = '/collection') {
  // Browsers read "//host" and "/\host" as links to another site.
  return path && /^\/(?![/\\])/.test(path) ? path : fallback
}
