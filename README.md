# CopyCat Hair Extensions

Trade/wholesale storefront for salons and stylists: human hair extensions (injection tapes, prebonds, genius wefts, sew-ins) and lash trays (fairy, russian, classic, ezcurl in C & D curl). Next.js App Router + TypeScript + Tailwind, EUR pricing in minor units.

## Current status

Working: home page, catalog with department/category/curl filters, product quick-view, cart drawer, checkout UI.

**Not working yet — do not take this live:**

- Checkout is a **simulation**. It collects card details in-page and shows a fake confirmation. No money moves, no order is stored, no email is sent.
- Most navigation targets do not exist yet (`/trade-account`, `/about`, `/faq`, `/delivery`, `/privacy`, `/terms`, `/contact`, `/catalog/<category>`).
- Products have no real photography; images are CSS gradients.
- No provider webhook fulfilment, no order database, no emails, no analytics, no sitemap.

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
src/app/api/        payment intent + provider webhook routes
src/components/     catalog, cart, ui
src/context/        cart state (localStorage)
src/data/           products.ts = source of truth for catalog + prices
public/             product imagery
```

## Environment

See `.env.example`. Provider secrets are server-only. Anything the browser needs must be `NEXT_PUBLIC_*` and contain no secrets.

Without a Dojo key the app currently runs in a simulated sandbox mode — this is a placeholder to be replaced, not a feature.

## Go-live checklist

- [ ] Replace the simulated checkout with Dojo hosted payments; no card fields in the app.
- [ ] `DOJO_SECRET_KEY` + `DOJO_WEBHOOK_SECRET` (sandbox first, live only with owner approval).
- [ ] `DATABASE_URL` set and `migrations/` applied; orders must survive a restart.
- [ ] `RESEND_API_KEY`, `RESEND_FROM`, `OWNER_EMAIL` for order + contact email.
- [ ] Real product photography and confirmed prices/stock from the owner.
- [ ] Policy pages reviewed by the owner (company name, VAT number, address, support contact).
- [ ] Confirm GBP: no sterling prices exist yet, so EUR only.
- [ ] Analytics IDs, loaded only after cookie consent.
- [ ] Build, preflight, vitest and Playwright all green.
- [ ] Deploy target decided (Netlify or Cloudflare via OpenNext); never deploy without approval.

## Owner TODOs

Company legal details, VAT treatment, support email/phone, domain, socials, seasonal stock, and the shade-name to photo mapping.
