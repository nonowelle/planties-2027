# Planties

Plant sharing app: collect your plants, log their care, and see what others are growing.

Built with Nuxt, Vue, Pinia and Nuxt UI. See [PLAN.md](PLAN.md) for progress.

## Run it locally

Requires Node 24.15 or later.

Copy `.env.example` to `.env` and add your Google sign-in and Cloudinary keys, then:

```sh
npm install
npm run db:migrate   # create the local database
npm run db:seed      # optional: sample members and plants
npm run dev
```

Then open http://localhost:3000.

## Database

SQLite, in `.data/planties.db`. The tables are defined in `server/db/schema.ts`.
After changing them, run `npm run db:generate` then `npm run db:migrate`.
Run `npm run db:studio` to browse the data.
