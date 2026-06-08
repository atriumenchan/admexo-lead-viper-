<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

### Product overview

Single Next.js 16 app (`aileadbundle`) — marketing funnel for the Admexo Viper Lead Engine course bundle. Routes: `/optin` (landing), `/checkout`, `/thank-you`, `/login`, `/dashboard`. External services: **Supabase** (auth + Postgres) and **Stripe** (checkout + webhooks).

### Running locally

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:3000 |
| `npm run build` | Production build (includes TypeScript check) |
| `npm run start` | Serve production build |

No ESLint or unit-test scripts are configured. Playwright scripts in `scripts/` require `npx playwright install chromium` on first use.

### Environment variables

Create `.env.local` (gitignored) for full functionality. Without real Supabase credentials, middleware skips auth checks and `/optin` + `/checkout` render in preview mode; `/login` still errors at runtime because the browser Supabase client requires `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Apply `database_schema.txt` in the Supabase SQL Editor. For local Stripe webhooks: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.

### Dev server notes

- Home (`/`) redirects to `/optin`.
- Use a tmux session for long-running `npm run dev` (e.g. session name `nextjs-dev-server`).
- `lib/supabase/middleware.ts` treats placeholder or missing Supabase URLs as dev/preview mode (no auth gate on `/dashboard`).
