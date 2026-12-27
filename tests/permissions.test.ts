import { beforeAll, describe, expect, it } from 'vitest'
import { addPlant, fern, photo, signIn, visitor, type Client } from './helpers'

let ada: Client
let bob: Client
let plant: string

beforeAll(async () => {
  ada = await signIn('ada')
  bob = await signIn('bob')
  plant = `/api/plants/${await addPlant(ada)}`
})

describe('visitors who are not signed in', () => {
  it.each(['/plants', '/collection', '/plants/new'])('are sent from %s to the sign-in page', async (path) => {
    expect(await visitor('GET', path)).toMatchObject({ status: 302, location: '/login' })
  })

  it.each([
    ['GET', ''], ['PUT', ''], ['DELETE', ''],
    ['GET', '/care'], ['POST', '/care'], ['DELETE', '/care/1'],
    ['GET', '/comments'], ['POST', '/comments'], ['DELETE', '/comments/1'],
    ['POST', '/photos'], ['DELETE', '/photos/1'],
  ])('cannot %s a plant%s', async (method, path) => {
    expect((await visitor(method, plant + path)).status).toBe(401)
  })

  it('cannot list or add plants', async () => {
    expect((await visitor('GET', '/api/plants')).status).toBe(401)
    expect((await visitor('POST', '/api/plants', fern)).status).toBe(401)
  })
})

describe('plants', () => {
  it('can be seen by every member, without email addresses', async () => {
    const { status, data, text } = await bob('GET', plant)
    expect(status).toBe(200)
    expect(data).toMatchObject({ name: 'Fern', owner: { name: 'ada' } })
    expect(text).not.toContain('@')
    expect((await bob('GET', '/api/plants')).text).not.toContain('@')
  })

  it('can only be changed or deleted by their owner', async () => {
    expect((await bob('PUT', plant, fern)).status).toBe(403)
    expect((await bob('DELETE', plant)).status).toBe(403)
    expect((await ada('PUT', plant, { ...fern, watering: 'Daily' })).status).toBe(200)
    expect((await ada('GET', plant)).data.watering).toBe('Daily')
  })

  it('always belong to the member who adds them', async () => {
    const { data } = await bob('POST', '/api/plants', { ...fern, ownerId: 1 })
    expect((await bob('GET', `/api/plants/${data.id}`)).data.owner.name).toBe('bob')
  })
})

describe('care log', () => {
  it('is private to the plant\'s owner', async () => {
    const { data: entry } = await ada('POST', `${plant}/care`, { body: 'Repotted in secret' })
    expect((await bob('GET', `${plant}/care`)).status).toBe(403)
    expect((await bob('POST', `${plant}/care`, { body: 'Hi' })).status).toBe(403)
    expect((await bob('DELETE', `${plant}/care/${entry.id}`)).status).toBe(403)

    const page = plant.replace('/api', '')
    expect((await ada('GET', page)).text).toContain('Repotted in secret')
    expect((await bob('GET', page)).text).not.toContain('Repotted in secret')
  })

  it('cannot be changed by going through another plant', async () => {
    const { data: entry } = await ada('POST', `${plant}/care`, { body: 'Watered' })
    expect((await bob('DELETE', `/api/plants/${await addPlant(bob)}/care/${entry.id}`)).status).toBe(404)
  })
})

describe('comments', () => {
  it('can be added by any member, and deleted only by their author', async () => {
    const { status, data } = await bob('POST', `${plant}/comments`, { body: 'Lovely!' })
    expect(status).toBe(201)
    expect((await ada('GET', `${plant}/comments`)).data[0]).toMatchObject({ body: 'Lovely!', author: { name: 'bob' } })
    // Not even by the owner of the plant.
    expect((await ada('DELETE', `${plant}/comments/${data.id}`)).status).toBe(403)
    expect((await bob('DELETE', `${plant}/comments/${data.id}`)).status).toBe(200)
  })
})

describe('photos', () => {
  it('can only be added or removed by the plant\'s owner', async () => {
    const { status, data } = await ada('POST', `${plant}/photos`, photo())
    expect(status).toBe(201)
    expect((await bob('POST', `${plant}/photos`, photo())).status).toBe(403)
    expect((await bob('DELETE', `${plant}/photos/${data.id}`)).status).toBe(403)
    expect((await bob('DELETE', `/api/plants/${await addPlant(bob)}/photos/${data.id}`)).status).toBe(404)
    expect((await ada('DELETE', `${plant}/photos/${data.id}`)).status).toBe(200)
  })
})

it('deleting a plant removes it for everyone', async () => {
  const path = `/api/plants/${await addPlant(ada)}`
  await ada('POST', `${path}/photos`, photo())
  await bob('POST', `${path}/comments`, { body: 'Nice' })
  expect((await ada('DELETE', path)).status).toBe(200)
  expect((await bob('GET', path)).status).toBe(404)
  expect((await bob('GET', `${path}/comments`)).status).toBe(404)
})
