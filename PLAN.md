# Planties rebuild plan

Rebuild of [nonowelle/planties](https://github.com/nonowelle/planties) (Express, EJS, MongoDB, Bootstrap) in Nuxt.
One step at a time: each step leaves a working app and is reviewed before the next one starts.

## Stack

| Concern | Old | New |
| --- | --- | --- |
| App and API | Express + EJS | Nuxt 4 (Vue 3, TypeScript), API in `server/api` |
| Client state | none (page reloads) | Pinia |
| UI | Bootstrap 4 + jQuery | Nuxt UI 4 + Tailwind 4 |
| Database | MongoDB + Mongoose | SQLite (libSQL) + Drizzle ORM |
| Sign-in | Username and password (Passport) | SSO with Google (`nuxt-auth-utils`) |
| Validation | Joi | Zod, shared by forms and API |
| Photos | Multer + Cloudinary | Cloudinary |

## Features to keep

- Sign in and out. All plant pages require it.
- See everyone's plants with their owner, and filter by family.
- See my own collection.
- Plant details: photos, purchase date, family, watering, notes.
- Add, edit and delete a plant (edit and delete: owner only).
- Care log: add and delete entries (visible to the owner only).
- Comments: anyone signed in can add one; authors can delete their own.

## Steps

- [x] **1. Foundation.** Nuxt, Nuxt UI, Pinia, layout, home page.
- [x] **2. Database.** Tables for users, plants, photos, care entries and comments; migrations; sample data.
- [x] **3. Sign in with SSO.** Login, logout, session, protected pages, navigation for signed-in users.
- [x] **4. See plants.** API, Pinia store, "All plants" with family filter, "My collection", details page.
- [x] **5. Add, edit and delete a plant.** Shared form, validation, owner checks on the server.
- [x] **6. Photos.** Upload, gallery, remove.
- [x] **7. Care log.** Add and delete entries, now with a date on each one.
- [x] **8. Comments.** Add and delete.
- [ ] **9. Finish.** Tests (done), error page (done), going online: follow "Put it online" in the README.

## Rules for every step

- Text typed by members goes through `plainText()`, which rejects HTML tags. Never show it with `v-html`.

## Fixed along the way

- Deleting a plant used to leave its care entries and Cloudinary photos behind. Now they go too.
- Old care entries had no date, which made the log hard to use.
