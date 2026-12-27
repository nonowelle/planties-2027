import { beforeAll, describe, expect, it } from 'vitest'
import { addPlant, fern, photo, signIn, type Client } from './helpers'

let ada: Client
beforeAll(async () => {
  ada = await signIn('ada')
})

describe('the server refuses', () => {
  it.each([
    ['a blank name', { name: '   ' }],
    ['a date that does not exist', { purchasedOn: '2026-02-31' }],
    ['an unknown family', { family: 'Tree' }],
    ['a script in the name', { name: '<script>alert(1)</script>' }],
    ['HTML in the notes', { notes: 'Hello <img src=x onerror=alert(1)>' }],
    ['an unfinished tag', { watering: '<img src=x' }],
  ])('a plant with %s', async (_, change) => {
    expect((await ada('POST', '/api/plants', { ...fern, ...change })).status).toBe(400)
  })

  it.each(['care', 'comments'])('blank text and HTML in %s', async (place) => {
    const path = `/api/plants/${await addPlant(ada)}/${place}`
    expect((await ada('POST', path, { body: ' ' })).status).toBe(400)
    expect((await ada('POST', path, { body: '<b>Hi</b>' })).status).toBe(400)
  })

  it('files that are not photos, are too large, or are too many', async () => {
    const path = `/api/plants/${await addPlant(ada)}/photos`
    expect((await ada('POST', path, photo('image/svg+xml'))).status).toBe(400)
    expect((await ada('POST', path, photo('image/png', 10 * 1024 * 1024 + 1))).status).toBe(413)
    for (let i = 0; i < 10; i++) expect((await ada('POST', path, photo())).status).toBe(201)
    expect((await ada('POST', path, photo())).status).toBe(409)
  })
})

it('ordinary text with < and > is fine', async () => {
  const id = await addPlant(ada, { ...fern, notes: 'I <3 it, 5 < 10 > 2' })
  expect((await ada('GET', `/api/plants/${id}`)).data.notes).toBe('I <3 it, 5 < 10 > 2')
})
