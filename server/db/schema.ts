import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { PLANT_FAMILIES } from '../../shared/utils/plants.ts'

const id = () => integer('id').primaryKey({ autoIncrement: true })
const createdAt = () => integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())

export const users = sqliteTable('users', {
  id: id(),
  googleId: text('google_id').notNull().unique(),
  name: text('name').notNull(),
  // Not unique: members are identified by their Google account, and emails can change hands.
  email: text('email').notNull(),
  avatarUrl: text('avatar_url'),
  createdAt: createdAt(),
})

export const plants = sqliteTable('plants', {
  id: id(),
  ownerId: integer('owner_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  // A calendar date (YYYY-MM-DD), stored as text so time zones can't shift it.
  purchasedOn: text('purchased_on').notNull(),
  family: text('family', { enum: PLANT_FAMILIES }).notNull(),
  watering: text('watering').notNull(),
  notes: text('notes').notNull().default(''),
  createdAt: createdAt(),
}, table => [
  index('plants_owner_idx').on(table.ownerId),
  index('plants_family_idx').on(table.family),
])

export const photos = sqliteTable('photos', {
  id: id(),
  plantId: integer('plant_id').notNull().references(() => plants.id, { onDelete: 'cascade' }),
  url: text('url').notNull(),
  // Cloudinary's identifier, needed to delete the file there.
  publicId: text('public_id').notNull(),
  createdAt: createdAt(),
}, table => [index('photos_plant_idx').on(table.plantId)])

export const careEntries = sqliteTable('care_entries', {
  id: id(),
  plantId: integer('plant_id').notNull().references(() => plants.id, { onDelete: 'cascade' }),
  body: text('body').notNull(),
  createdAt: createdAt(),
}, table => [index('care_entries_plant_idx').on(table.plantId)])

export const comments = sqliteTable('comments', {
  id: id(),
  plantId: integer('plant_id').notNull().references(() => plants.id, { onDelete: 'cascade' }),
  authorId: integer('author_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  body: text('body').notNull(),
  createdAt: createdAt(),
}, table => [index('comments_plant_idx').on(table.plantId)])
