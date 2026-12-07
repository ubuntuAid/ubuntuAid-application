# UbuntuAid web app

Next.js (App Router), TypeScript, Tailwind and next-intl (en, fr, sw, ar).

## Run locally (Node 24)

```bash
npm install
cp .env.example .env.local   # point STRAPI_URL at the backend (branch strapi5)
npm run dev                  # http://localhost:3000
```

Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

The fr, sw and ar translations in `src/messages/` are machine drafts and need
review by native speakers before launch.

The old Vite app is in `legacy/` for reference until launch.

Forms and sign-in need Strapi running, and `WEB_PROXY_SECRET` in `.env.local` set to the
same value as in Strapi. Locally, SMS codes are printed in the Strapi terminal.
