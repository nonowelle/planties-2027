# Planties

Plant sharing app: collect your plants, log their care, and see what others are growing.

Built with Nuxt, Vue, Pinia and Nuxt UI. See [PLAN.md](PLAN.md) for progress.

## Run it locally

Requires Node 24.15 or a later 24 release.

Copy `.env.example` to `.env` and add your Google sign-in and Cloudinary keys, then:

```sh
npm install
npm run db:migrate   # create the local database
npm run db:seed      # optional: sample members and plants
npm run dev
```

Then open http://localhost:3000.

## Tests

`npm test` builds the app and checks who can see and change what, and what the server refuses.
It uses its own empty database and stand-ins for Google and Cloudinary, so your data is safe.

## Database

SQLite, in `.data/planties.db`. The tables are defined in `server/db/schema.ts`.
After changing them, run `npm run db:generate` then `npm run db:migrate`.
Run `npm run db:studio` to browse the data.

## Put it online

The app runs on [Vercel](https://vercel.com) with its database on [Turso](https://turso.tech).

1. **Database.** In Turso, create a database, then copy its URL (`libsql://...`) and create a token that can read and write.
2. **Tables.** Put both in a file named `.env.production` (Git ignores it), then run `npm run db:migrate:production`:

   ```
   NUXT_DATABASE_URL=libsql://...
   NUXT_DATABASE_AUTH_TOKEN=...
   ```

3. **App.** In Vercel, import the GitHub repository and choose the branch to publish. Before deploying, add these environment variables:

   | Name | Value |
   | --- | --- |
   | `NUXT_DATABASE_URL`, `NUXT_DATABASE_AUTH_TOKEN` | same as above |
   | `NUXT_OAUTH_GOOGLE_CLIENT_ID`, `NUXT_OAUTH_GOOGLE_CLIENT_SECRET` | same as in `.env` |
   | `NUXT_CLOUDINARY_CLOUD_NAME`, `NUXT_CLOUDINARY_API_KEY`, `NUXT_CLOUDINARY_API_SECRET` | same as in `.env` |
   | `NUXT_APP_SECRET` | a new one, from `openssl rand -base64 32` |

4. **Google.** In the Google Cloud console, add `https://<your-app>.vercel.app/auth/google` as an authorized redirect URI.
   While the consent screen is in testing, only its test users can sign in; publish it to let everyone in.

After changing the tables, run `npm run db:migrate:production` before deploying the code that needs them.
