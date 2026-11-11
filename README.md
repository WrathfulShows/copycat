# CopyCat Hair Extensions

Trade/wholesale storefront for salons and stylists: human hair extensions (injection tapes, prebonds, genius wefts, sew-ins) and lash trays (fairy, russian, classic, ezcurl in C & D curl). Next.js App Router + TypeScript + Tailwind, EUR pricing in minor units.

## Current status

Working: home page, catalogue with department/category/curl filters, category and product pages, cart drawer, hosted-checkout plumbing, order status page, verified Dojo webhook, transactional email hooks.

**Not working yet — do not take this live:**

- **Sandbox Dojo keys are not set.** Checkout refuses with a clear message and an email fallback. Locally you can set `PAYMENT_PROVIDER=mock` to exercise the order state machine on a labelled mock page.
- **Order storage is in-memory.** Production checkout refuses to run without `DATABASE_URL`; a Postgres store still needs implementing before launch.
- Emails log instead of sending until `RESEND_API_KEY` is set.
- No analytics or cookie consent yet.
- Legal pages (privacy, terms) and company details are pre-launch drafts that need owner review.
- Lash tray images are illustrative SVG artwork, not photographs of the physical trays.

The finish plan is in `AGENTS.md` and was agreed with the owner before this pass.

## Run

```bash
npm install
cp .env.example .env.local   # never commit this file
npm run dev                  # http://localhost:3000
npm run build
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

Nothing is simulated: checkout does not take payment. It sends the order to the trade team by email until hosted Dojo checkout is connected with sandbox keys.

## Go-live checklist

- [ ] `DOJO_SECRET_KEY` + `DOJO_WEBHOOK_SECRET` (sandbox first, live only with owner approval); register the webhook for `payment_intent.status_updated`.
- [ ] Replace the in-memory order store with Postgres (`DATABASE_URL`) and apply `migrations/`; checkout refuses in production without it.
- [ ] Test a sandbox card end to end and confirm the success page settles only on the webhook.
- [ ] `RESEND_API_KEY`, `RESEND_FROM`, `OWNER_EMAIL` for order + contact email.
- [ ] Real product photography and confirmed prices/stock from the owner.
- [ ] Policy pages reviewed by the owner (company name, VAT number, address, support contact).
- [ ] Confirm GBP: no sterling prices exist yet, so EUR only.
- [ ] Analytics IDs, loaded only after cookie consent.
- [ ] Build, preflight, vitest and Playwright all green.
- [ ] Deploy target decided (Netlify or Cloudflare via OpenNext); never deploy without approval.

## Owner TODOs

Company legal details, VAT treatment, support email/phone, domain, socials and seasonal stock. Shades are named by their reference photo codes (`#1`, `#1b`, `#4-8`, …); four photos (`c6`, `p6-24`, `p18-18s`, `cc-copper`) are in `public/shades` but not yet sold.
