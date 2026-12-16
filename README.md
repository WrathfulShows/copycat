# CopyCat Hair Extensions

Trade/wholesale storefront for salons and stylists: human hair extensions (injection tapes, prebonds, genius wefts, sew-ins), lash trays (fairy, russian, classic, ezcurl in C & D curl) and salon tools & supplies. Next.js App Router + TypeScript + Tailwind, EUR pricing in minor units.

## Current status

Working: home page, catalogue with department/category/curl filters, category and product pages, cart drawer, hosted-checkout plumbing, order status page, verified Dojo webhook, transactional email hooks. Product imagery uses the supplied CopyCat photographs for hair, lashes and salon supplies.

**Not working yet — do not take this live:**

- **Sandbox Dojo keys are not set.** Checkout refuses with a clear message and an email fallback. Locally you can set `PAYMENT_PROVIDER=mock` to exercise the order state machine on a labelled mock page.
- **Production needs a migrated database.** Orders persist to Postgres when `DATABASE_URL` is set (Neon or a Neon-compatible HTTP endpoint); without it production checkout refuses rather than use the in-memory dev store. Apply `migrations/001_orders.sql` first.
- Emails log instead of sending until `RESEND_API_KEY` is set.
- Cookie consent and analytics loading are built; with no `NEXT_PUBLIC_GA_MEASUREMENT_ID` set, no third-party script loads at all.
- Legal pages (privacy, terms) and company details are pre-launch drafts that need owner review.

The finish plan is in `AGENTS.md` and was agreed with the owner before this pass.

## Run

```bash
npm install
cp .env.example .env.local   # never commit this file
npm run dev                  # http://localhost:3000
npm run build
```

## Test

```bash
npm run test          # vitest: pricing, orders, webhook signatures, provider selection
npm run test:e2e      # Playwright: catalogue → checkout → paid confirmation (desktop + mobile)
npm run preflight     # typecheck + lint + unit tests
npm run verify        # everything: preflight + Playwright + production build
```

The first Playwright run needs browsers: `npx playwright install chromium`. E2E uses a dev server on port 3100 with `PAYMENT_PROVIDER=mock`; it never touches Dojo.

The Postgres store has a contract test that only runs when a migrated database is available:

```bash
DATABASE_URL="postgres://…" npm run db:migrate
DATABASE_URL="postgres://…" npm run test
```

## Layout

```
src/app/            routes (app router)
src/components/     catalog, cart, ui
src/context/        cart state (localStorage)
src/data/           products.ts = source of truth for catalog + prices
public/             product imagery
```

## Environment

See `.env.example`. Provider secrets are server-only. Anything the browser needs must be `NEXT_PUBLIC_*` and contain no secrets.

Checkout is real infrastructure but not live until sandbox keys are configured: with no provider, checkout refuses and offers an email fallback. `PAYMENT_PROVIDER=mock` is a local-only harness and 404s in production.

`DATABASE_URL` must speak the Neon serverless HTTP protocol (Neon, or a compatible proxy) because orders go through `@neondatabase/serverless`.

## Go-live checklist

- [ ] `DOJO_SECRET_KEY` + `DOJO_WEBHOOK_SECRET` (sandbox first, live only with owner approval); register the webhook for `payment_intent.status_updated`.
- [x] Durable order storage (`migrations/001_orders.sql`); production checkout refuses without `DATABASE_URL`.
- [ ] Provision the production database and apply the migration; run the Postgres contract test against it.
- [ ] Test a sandbox card end to end and confirm the success page settles only on the webhook.
- [ ] `RESEND_API_KEY`, `RESEND_FROM`, `OWNER_EMAIL` for order + contact email.
- [x] Real product photography mapped for every shade, lash tray and salon supply.
- [ ] Owner confirms the proposed accessory prices and stock levels.
- [ ] Policy pages reviewed by the owner (company name, VAT number, address, support contact).
- [ ] Confirm GBP: no sterling prices exist yet, so EUR only.
- [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID` (GA4). Analytics loads only after a visitor accepts; the purchase event fires only on a webhook-confirmed paid order.
- [ ] Build, preflight, vitest and Playwright all green.
- [ ] Deploy target decided (Netlify or Cloudflare via OpenNext); never deploy without approval.

## Owner TODOs

Company legal details, VAT treatment, support email/phone, domain, socials and seasonal stock. Shades are named by their reference photo codes (`#1`, `#1b`, `#4-8`, …). Every photo in `public/shades` and `public/products` is attached to a product; `src/data/products.test.ts` fails if an image is missing or orphaned.
