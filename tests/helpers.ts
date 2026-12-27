import { inject } from 'vitest'

const appUrl = inject('appUrl')

/** Sends requests to the app; `body` is sent as JSON unless it is form data. */
function createClient(cookie: string) {
  return async (method: string, path: string, body?: object) => {
    const isForm = body instanceof FormData
    const response = await fetch(appUrl + path, {
      method,
      redirect: 'manual',
      headers: { cookie, ...(body && !isForm ? { 'content-type': 'application/json' } : {}) },
      body: isForm ? body : body && JSON.stringify(body),
    })
    const text = await response.text()
    const isJson = response.headers.get('content-type')?.includes('json')
    return { status: response.status, location: response.headers.get('location'), text, data: isJson ? JSON.parse(text) : undefined }
  }
}

export type Client = ReturnType<typeof createClient>

export const visitor = createClient('')

function cookies(response: Response) {
  return response.headers.getSetCookie().map(cookie => cookie.split(';')[0]!).join('; ')
}

/** Signs in through the real flow, with a stand-in for Google. */
export async function signIn(name: string) {
  const start = await fetch(`${appUrl}/auth/google`, { redirect: 'manual' })
  const state = new URL(start.headers.get('location')!).searchParams.get('state')!
  const back = await fetch(`${appUrl}/auth/google?${new URLSearchParams({ code: name, state })}`, {
    redirect: 'manual',
    headers: { cookie: cookies(start) },
  })
  return createClient(cookies(back))
}

export const fern = { name: 'Fern', purchasedOn: '2026-02-03', family: 'Flower', watering: 'Every week', notes: '' }

export async function addPlant(member: Client, plant = fern) {
  return (await member('POST', '/api/plants', plant)).data.id as number
}

export function photo(type = 'image/png', size = 100) {
  const form = new FormData()
  form.append('photo', new Blob([new Uint8Array(size)], { type }), 'photo')
  return form
}
