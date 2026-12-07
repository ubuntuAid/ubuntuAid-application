# ubuntuAid-application — CLAUDE.md

Public web app for UbuntuAid: refugees read legal guides and request help (no account needed);
providers (pro bono lawyers, paralegals) respond from a dashboard; the UbuntuAid team verifies and approves providers.
Backend is Strapi 5 in `../ubuntuAid-backend`. Versions: latest stable, Node 24 LTS — see "Versions policy" in `../CLAUDE.md`.
Workspace context and the plan:
`../CLAUDE.md` and `../ROADMAP.md`.

## Status — read first
- Rebuild in progress on branch **`nextjs`**. The old React + Vite app lives in `legacy/`
  as a design/content reference only — don't add features to it; delete it at launch.
- `main` still deploys the old Vite app until the Next.js app reaches feature parity.

## Stack
Next.js (App Router) · TypeScript (strict) · Tailwind CSS · `next-intl` (en, fr, sw, ar + RTL)
· `next/image` with Cloudinary · zod for validation · deployed on Vercel (or Netlify).

## Commands
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build — must pass before every PR
npm run start
npm run lint
npm run typecheck  # tsc --noEmit
```
`.env.local` (never commit; keep `.env.example` in sync):
```
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=          # read-only token from Strapi admin → Settings → API Tokens
REVALIDATE_SECRET=         # shared with the Strapi webhook
WEB_PROXY_SECRET=          # same value as in Strapi (per-visitor rate limits)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
Only `NEXT_PUBLIC_*` vars reach the browser — never put tokens there.

## Layout
```
src/
  app/[locale]/
    layout.tsx               html lang/dir, header, footer, NextIntlClientProvider
    page.tsx                 home
    guides/[slug]/page.tsx   static + revalidated
    our-lawyers/page.tsx, our-lawyers/[slug]/page.tsx
    help/page.tsx            Get Help flow (client form → server action)
    help/status/page.tsx     check request by reference code
    dashboard/...            provider area (protected by proxy.ts)
    login/, offer-aid/
  app/api/revalidate/route.ts   Strapi webhook target
  actions/                   server actions (createHelpRequest, submitReview, login…)
  components/                ui/ (buttons, inputs), layout/, providers/, guides/, help/
  lib/strapi.ts              typed server-only Strapi client (`import 'server-only'`)
  lib/media.ts               image URL helper
  lib/auth.ts                read/write httpOnly session cookie
  i18n/                      routing.ts, request.ts
  messages/{en,fr,sw,ar}.json
  proxy.ts                   locale detection + /dashboard protection (Next.js 16 name for middleware.ts)
```

## Navigation & design
Keep these unless the team decides otherwise.
- **Header:** logo | Get help, Guides, Our lawyers, About | language dropdown (globe icon) |
  "Sign in". Mobile: slide-out menu. Nothing else goes in the main nav (links in
  `components/layout/links.ts`).
- **Signed-in area:** `/dashboard` lives in the `(portal)` route group with its own slim bar
  (`components/layout/PortalBar.tsx`: logo, language menu, Sign out) and no public header or
  footer. Public pages live in `(site)` with the header and footer. Never show "Sign in" to
  someone who is signed in; new signed-in pages go in `(portal)`.
- **"Our lawyers"** is the name everywhere, at `/our-lawyers` (`/providers` redirects).
- **One "Sign in" page** for all accounts, with no "helper" wording: email, password, "Forgot
  password?", and "Need legal help? You don't need an account. Get help". After sign-in,
  `/dashboard` shows by role: verified provider (assigned requests), other providers
  (application status), partner (organisation requests, summary fields only), else a neutral note.
- **"Check my request"** is not in the nav: under the hero button, on the confirmation screen,
  in the reference-code SMS and in the footer.
- **"Offer aid"** is the hero's secondary button (beside "Get help"), the "For lawyers" home section and a footer link.
- **Home, in order:** first screen (hero + free, checked, private strip; at least the screen height) → How it works (what happens to a request) →
  "We find the lawyer for you" (`FindLawyer`: tabs, accordion under 768px) → topic cards → 3
  verified lawyers + "See all lawyers" → Reach us your way (SMS and call "coming soon" until
  built) → For lawyers → footer in three columns.
- **Our lawyers** is a card grid with filters (topic, language, district, pro bono) as a plain
  GET form. "Get help" stays the main action: the team matches people with a lawyer.
- **Style:** white, with full-width bands on the home page (light blue tint on every other section, so neighbours never share a background; solid `brand-green-dark` for "For lawyers", white text), a two-colour headline,
  one icon per topic, generous spacing, max width 1100px, Atkinson Hyperlegible Next, large calm
  headings, soft corners (`rounded-md`, 6px, on buttons, inputs, cards and badges; `rounded-xl`,
  12px, on large panels; circles for avatars; full-width bands and the header "Sign in" block stay
  square; the illustrations in `components/home/` keep their own, following `docs/design/`), a tinted title band on pages (`components/ui/PageHeader.tsx`), long forms split into titled sections, thin borders and minimal shadow, `brand-blue` for primary
  actions, `brand-green-dark` for accents (never light green on white for text), `lucide-react`
  line icons, no carousels, no large photos (never distressing images of refugees). Use the
  classes in `components/ui/styles.ts` on every page.
- **Mobile first:** check at 360px, on slow 3G and on `/ar` (RTL); tap targets at least 44px;
  visible focus states; menus work without JavaScript (`<details>`).

## Conventions
- **Server Components by default.** Add `"use client"` only for interactivity (forms,
  language switcher, menus). Keep client components small.
- **All Strapi calls go through the server:** cached public content in `src/lib/strapi.ts`,
  per-visitor calls (forms, sign-in, dashboard) in `src/lib/api.ts`, which is never cached. No direct browser calls to
  Strapi, no hard-coded hosts. Use cache tags (`provider`, `guide`, …) so `/api/revalidate`
  can refresh exactly what changed.
- Strapi 5 responses are flat (`item.name`, `item.documentId`). Type every response.
- Public content pages are static (`generateStaticParams`) with on-demand revalidation.
- Mutations use **server actions** with zod validation; return field errors inline — never `alert()`.
- **Every user-facing string uses next-intl** (`useTranslations` / `getTranslations`). Add keys
  to all four message files; English is the fallback. Check Arabic layout with `dir="rtl"` —
  use logical Tailwind classes (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`), not `ml-`/`mr-`.
- Every page sets `generateMetadata` (title, description, alternates per locale).
- **Low-bandwidth first:** test at 360px and "Slow 3G"; `next/image` with sizes; no heavy
  client libraries (no carousels/sliders, no UI kits); fonts via `next/font`.
- Accessible: semantic HTML, `<label htmlFor>`, focus states, colour contrast AA.
- **Typography:** brand font **Atkinson Hyperlegible Next** (variable, wght 200–800, self-hosted
  via `@fontsource-variable/atkinson-hyperlegible-next` + `next/font/local`; never a runtime request
  to fonts.googleapis.com, never a CSS `@import`). Latin subset, **normal style only** (no italic file).
  It has no Arabic glyphs: for `ar` use the **system Arabic font** stack
  (`"Noto Sans Arabic", "Noto Naskh Arabic", "Segoe UI", Tahoma, system-ui`) via `:root:lang(ar)` —
  no Arabic font download (Android already ships Noto Arabic).
- Brand colours as Tailwind theme tokens: `brand-blue #0A72BA`, `brand-green #6AA84F`.
- Auth: Strapi JWT lives only in an httpOnly, secure, sameSite cookie set by a server action.
  The help-request flow never requires login.

## Never
- Expose `STRAPI_API_TOKEN` or any private field to the client or the console.
- Show demo/sample people as real providers, or use photos without consent.
- Add Bootstrap or another UI library alongside Tailwind.
- Store personal data in `localStorage`.
