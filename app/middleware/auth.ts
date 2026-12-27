// Add `definePageMeta({ middleware: 'auth' })` to pages that need an account.
export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn } = useUserSession()
  if (loggedIn.value) return

  useCookie(RETURN_TO_COOKIE, { maxAge: 60 * 10, sameSite: 'lax' }).value = to.fullPath
  return navigateTo('/login')
})
