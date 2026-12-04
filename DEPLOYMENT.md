# Deploying Tavel Package

## 1. Prerequisites (blocking)

The dev database is a local SQLite file (`dev.db`). Vercel's filesystem is
ephemeral and read-only at runtime, so **this app cannot run in production
until `DATABASE_URL` points at a real Postgres database** (Supabase).

Also required before payments work: Razorpay API keys.

Get these first — see the "Credentials needed" section below — then continue.

## 2. Database: already switched to Postgres

`prisma/schema.prisma` already targets `provider = "postgresql"`, and
`src/lib/prisma.ts` / `prisma/seed.ts` already use the `@prisma/adapter-pg`
Postgres adapter — nothing to change here. The schema's first migration is
committed at `prisma/migrations/20260826000000_init/`.

Applying that schema to your actual Supabase database is covered in step 5
below — it uses Supabase's own SQL Editor rather than a local `prisma
migrate` command, since this repo was developed inside a sandboxed
environment with no raw-TCP network access to Postgres (only HTTPS to
allowed hosts). That's fine for Vercel, which has normal outbound network
access — this only affects how the *first* migration gets applied.

## 3. Environment variables (set in Vercel Project Settings -> Environment Variables)

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | Supabase -> Settings -> Database -> Connection string (use the **Transaction pooler** URI for serverless) |
| `JWT_SECRET` | **Required in production** (min 32 chars; the app refuses to sign or accept sessions without it). Generate with `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional; turns on "Continue with Google" at `/login`. Google Cloud Console → APIs & Services → Credentials → Create OAuth client ID (Web application). Authorised redirect URI: `{SITE_URL}/api/auth/google/callback`. `SITE_URL` must be set to the live domain |
| `ADMIN_EMAILS` | Optional, comma-separated. These Google accounts become admins on first Google sign-in. Existing admin accounts (Admin → Team) are recognised by email without being listed here |
| `RAZORPAY_KEY_ID` | Razorpay Dashboard -> Settings -> API Keys |
| `RAZORPAY_KEY_SECRET` | Same page |
| `RAZORPAY_WEBHOOK_SECRET` | Set when creating the webhook in step 5 below |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Same value as `RAZORPAY_KEY_ID` |
| `PIXABAY_API_KEY` | [pixabay.com/service/about/api](https://pixabay.com/service/about/api/) — optional, powers the admin panel's "Fetch photo from Pixabay" buttons |
| `SITE_URL` | Your production URL, e.g. `https://leadsite.vercel.app` or a custom domain |
| `RESEND_API_KEY` | [resend.com/api-keys](https://resend.com/api-keys). Sends the new-lead alert to the admin and the thank-you email to the customer |
| `EMAIL_FROM` | Sender on a domain verified in Resend, e.g. `Tavel Package <hello@tavelpackage.in>`. Until a domain is verified, Resend only delivers to the Resend account owner's own address, so customers will not get their email |
| `ADMIN_NOTIFY_EMAIL` | Optional. Who gets new-lead alerts, comma-separated (default `arfatshah.qa@gmail.com,aribanigar034@gmail.com`) |
| `CUSTOMER_REPLY_TO` | Optional. Where customers' replies to their thank-you email go (default `aribanigar034@gmail.com`) |

## 4. Vercel import screen (the one you have open)

- **Application Preset**: leave as "Other" (this is a plain Next.js app;
  Vercel should still auto-detect Next.js correctly from `next.config.ts` —
  if a "Next.js" preset option appears, prefer that one instead).
- **Root Directory**: `./` (correct as shown).
- **Build and Output Settings**: leave defaults — `npm run build` already
  runs `prisma generate && next build` (updated in `package.json`), and
  Next's own output detection handles the rest.
- **Environment Variables**: expand this section and add all the variables
  from the table above before clicking Deploy.
- Click **Deploy**.

## 5. Apply the database schema once, via Supabase's SQL Editor

Vercel doesn't run database migrations automatically, and this schema needs
to be applied before the site will work (destinations/packages pages,
admin login, everything reads from these tables). Do this once, in your
browser, no terminal needed:

1. Generate the SQL file (already done for you — it's `deploy.sql` at the
   repo root; regenerate any time with `npx tsx scripts/generate-deploy-sql.ts
   > deploy.sql` if the schema or seed data changes).
2. Open your Supabase project -> **SQL Editor** (left sidebar) -> **New query**.
3. Paste the entire contents of `deploy.sql` into the editor.
4. Click **Run**.

This creates every table, applies the schema, and seeds: the admin login,
4 credit packs, 5 sample destinations with cities and packages, and 13
sample leads — enough to see the full site working immediately. It also
records the migration in `_prisma_migrations`, so any future `prisma
migrate deploy` (from a machine with normal network access) stays in sync.

If you'd rather apply it from a terminal instead (e.g. from your own
machine, which — unlike the sandbox this was built in — has normal network
access), this also works:
```bash
DATABASE_URL="<production DATABASE_URL>" npx prisma migrate deploy
DATABASE_URL="<production DATABASE_URL>" npm run db:seed
```

### Later schema changes

New migrations land in `prisma/migrations/`. Apply them to production before
(or right after) deploying the code, either with `./scripts/deploy-db.sh` or by
pasting the new `migration.sql` into Supabase's SQL Editor. For example
`20261102000000_lead_pricing` creates the table behind Admin -> Lead Pricing;
until it exists, unlocks use the default prices (100 standard / 200 hot).

## 6. Register the Razorpay webhook

Once you have a live URL:
1. Razorpay Dashboard -> Settings -> Webhooks -> Add New Webhook
2. URL: `https://<your-domain>/api/razorpay/webhook`
3. Active events: `payment.captured`
4. Set a webhook secret, and put the same value in Vercel's
   `RAZORPAY_WEBHOOK_SECRET` env var (redeploy after adding it).

## 7. First login

- Admin panel: `/admin/login` — seeded admin is `admin@wanderleads.com` /
  `admin12345` (from `prisma/seed.ts`) — **change this password immediately**
  by adding a new team member in `/admin/team` with a real password and
  retiring the seeded one, since the seed script is public in this repo.

## Credentials needed from you before steps 2-6 can run for real

- Supabase Postgres connection string
- Razorpay Key ID + Key Secret (test mode is fine to start)

Everything else in this doc is ready to execute the moment those are provided.

## Netlify

The site also deploys on Netlify with no code changes. `netlify.toml` holds
the build settings; Netlify detects Next.js and adds its OpenNext adapter
(`@netlify/plugin-nextjs`, supports Next.js 13.5 and later) on its own, so
server pages run as Netlify Functions, `revalidatePath()` and ISR use
Netlify's cache, `after()` emails run as background work, and `next/image`
uses the Netlify Image CDN. Prisma 7's client needs no native engine, so
nothing platform-specific is needed for the database.

1. Netlify -> Add new site -> Import an existing project -> GitHub ->
   `viakashmir/leadsite`, branch `main`. Leave base directory empty; build
   command and publish directory come from `netlify.toml`
   (`npm run build`, `.next`, Node 22).
2. Site configuration -> Environment variables: add every variable from
   section 3. `DATABASE_URL` (Supabase **transaction pooler**, port 6543),
   `SITE_URL` and `JWT_SECRET` must be available to **Builds and
   Functions**: the build reads the database to export photos and prerender
   the sitemap pages. Mark secrets as secret.
3. Functions region: Site configuration -> Build & deploy -> Functions ->
   region, choose **EU (Ireland, eu-west-1)** if your plan offers it, next
   to the Supabase database. The default US region adds a transatlantic
   round trip to every database query made at request time.
4. Deploy. Check the build log for `Generating static pages ... (N/N)` and
   that no page reports "Export encountered an error". If the build runs out
   of time while prerendering, set `SKIP_PRERENDER=1` for builds: pages then
   render on their first visit and are cached.
5. Domain: Domain management -> add `www.tavelpackage.in` (and the apex),
   then update DNS at the registrar as Netlify shows. Keep `SITE_URL`
   pointing at the live domain.
6. Point the outside services at the new host if the domain changes:
   Google OAuth redirect URI `{SITE_URL}/api/auth/google/callback`, Razorpay
   webhook `{SITE_URL}/api/razorpay/webhook`.
7. Only one host should deploy `main`. Once Netlify serves the domain,
   disconnect the Git repository in the Vercel project (or delete it), or
   every push builds twice.

Deploy previews and branch deploys use the same environment variables, so
they talk to the **production** database. Turn them off (Site configuration
-> Build & deploy -> Branches and deploy contexts) or give those contexts a
separate database.

The usage rules in `AGENTS.md` still apply on Netlify: batch work into about
one deploy a day, keep public pages prerendered (`revalidate = false`), and
send only changed URLs to IndexNow.
