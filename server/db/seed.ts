// Fills the database with sample members and plants. Run with `npm run db:seed`.
// Safe to run again: it only replaces the sample members, never real accounts.
import { like } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/libsql'
import { careEntries, comments, plants, users } from './schema.ts'

const url = process.env.NUXT_DATABASE_URL || 'file:.data/planties.db'
if (!url.startsWith('file:')) {
  throw new Error('Sample data is for the local database only.')
}
const db = drizzle(url)

await db.transaction(async (tx) => {
  // Their plants, care entries and comments are removed by the cascade.
  await tx.delete(users).where(like(users.googleId, 'sample-%'))

  const [maria, sam] = await tx.insert(users).values([
    { googleId: 'sample-maria', name: 'Maria (sample)', email: 'maria@example.com' },
    { googleId: 'sample-sam', name: 'Sam (sample)', email: 'sam@example.com' },
  ]).returning()

  const [croton, pilea] = await tx.insert(plants).values([
    { ownerId: maria!.id, name: 'Croton', purchasedOn: '2026-03-14', family: 'Green plant', watering: 'Every week', notes: 'Likes bright light.' },
    { ownerId: sam!.id, name: 'Pilea', purchasedOn: '2026-05-02', family: 'Green plant', watering: 'Every week' },
    { ownerId: sam!.id, name: 'Golden barrel', purchasedOn: '2025-11-20', family: 'Cacti', watering: 'Once a month' },
    { ownerId: maria!.id, name: 'Areca', purchasedOn: '2026-08-09', family: 'Palm', watering: 'Twice a week' },
  ]).returning()

  await tx.insert(careEntries).values([
    { plantId: croton!.id, body: 'Repotted in a larger pot.' },
    { plantId: pilea!.id, body: 'Watered and turned toward the window.' },
  ])
  await tx.insert(comments).values([
    { plantId: croton!.id, authorId: sam!.id, body: 'Those colours are gorgeous!' },
  ])
})

console.log('Sample data added.')
db.$client.close()
