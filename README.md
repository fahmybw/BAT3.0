# BAT MVP

AI social media agency platform built with Next.js + Prisma.

## Run locally

```bash
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Demo login: `demo@bat.local` / `password123`.
OTP is printed to terminal in local mock email mode.

## Folder structure

- `src/app` - routes (marketing, auth, app, APIs)
- `src/components` - UI + layout components
- `src/lib` - auth, db, ai, email, security, poster, utils
- `prisma` - schema and seed script

## Assumptions / placeholders

- Posting integrations use `MockPoster` and store posted logs in DB.
- URL ingestion uses basic HTML-to-text extraction.
- If `OPENAI_API_KEY` is missing, AI generation falls back to mock mode.
- 2FA OTP and password reset emails use Resend if configured; else console mock.

## Vercel deployment

1. Push repo to GitHub and import into Vercel.
2. Add Postgres DB (Vercel Postgres or external), then set:
   - `DATABASE_PROVIDER=postgresql`
   - `DATABASE_URL=<postgres-url>`
3. Add `OPENAI_API_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`.
4. Run Prisma migration in deployment command:
   - `npx prisma migrate deploy && npm run build`
5. Configure Vercel Cron to call `/api/cron/run` every 10 minutes.
   Example `vercel.json`:
   ```json
   {
     "crons": [{ "path": "/api/cron/run", "schedule": "*/10 * * * *" }]
   }
   ```

## How to use BAT

1. Sign up (creates org automatically) then sign in with OTP.
2. Add Brain source (note/url) and ingest; browse memory in BAT Brain.
3. Chat in Talk to BAT; replies use memory snippets.
4. Generate content in Create Content; items are saved to history.
5. Generate Content Calendar, approve items, then run cron endpoint to mock-post approved scheduled items.
6. Browse Libraries and adjust Security settings.
