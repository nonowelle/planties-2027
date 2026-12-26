import { deleteCookie, getCookie, sendRedirect } from 'nuxt/server'
import { users } from '../../db/schema.ts'

interface GoogleUser {
  sub: string
  email: string
  name?: string
  picture?: string
}

// Handles both the trip to Google and the way back.
export default defineOAuthGoogleEventHandler({
  async onSuccess(event, { user }: { user: GoogleUser }) {
    const profile = {
      name: user.name || 'Plant lover',
      email: user.email,
      avatarUrl: user.picture ?? null,
    }

    // First visit creates the member; later visits refresh their profile.
    const [member] = await useDb()
      .insert(users)
      .values({ googleId: user.sub, ...profile })
      .onConflictDoUpdate({ target: users.googleId, set: profile })
      .returning()

    await replaceUserSession(event, {
      user: { id: member!.id, name: member!.name, avatarUrl: member!.avatarUrl },
    })

    const returnTo = safeReturnPath(getCookie(event, RETURN_TO_COOKIE))
    deleteCookie(event, RETURN_TO_COOKIE, { path: '/' })
    return sendRedirect(event, returnTo)
  },

  onError(event, error) {
    console.error('Google sign-in failed:', error.message)
    return sendRedirect(event, '/login?error=google')
  },
})
