# AGENTS.md — CopyCat Hair Extensions

## Brand
- Name: CopyCat Hair Extensions. Trade/wholesale supplier to salons and stylists in Ireland & the UK.
- Products: human hair extensions (injection tapes, prebonds, genius wefts, sew-ins), lashes (fairy, russian, classic, ezcurl in C & D curl) and salon tools & supplies (hair tools, nano rings, lash tools).
- Layout inspiration ONLY from solosalonsupplies.ie and similar trade suppliers. Never copy their text, images or branding.
- Palette: ivory / mocha / ash (see `tailwind.config.js`). Display font Cormorant Garamond, body font Jost.
- Currency is EUR, amounts always in minor units (cents). GBP is not priced yet — do not invent GBP prices.

## Stack
- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind 4 (CSS-first tokens in `src/app/globals.css`). Node 20+ locally; target Node 22.
- ESLint 9 flat config (`npm run lint`). `npm run typecheck` for types.
- No new dependency, MCP server or model provider without asking first.

## Source of truth
- `src/data/products.ts` is the ONLY source of truth for products, variants, shades, lengths, curls and prices.
- Prices are server-recomputed on checkout from this file. Never trust a price sent by the browser.
- Product imagery lives in `public/shades/` (shade reference photos) and `public/products/` (lash trays, salon supplies and detail shots). Every product/shade must resolve to a real image file, and `src/data/products.test.ts` fails on missing or orphaned images.
- Free shipping threshold and shipping rates are config, not literals in components.

## Commerce rules (non-negotiable)
- **The site never collects card numbers, expiry dates or CVVs.** Payment happens on the provider's hosted page. No exceptions.
- Only a verified provider webhook may mark an order `paid`. Success pages read status; they never assume payment.
- Fail closed: missing provider config must refuse checkout, never fall back to a simulated "approved" state.
- Simulated/mock payments are dev-only, clearly labelled, and must be impossible in production.
- Emails, pixels (`purchase`) and cart-clearing happen only after a confirmed `paid` status.
- Consent: no non-essential script before opt-in. Analytics loads only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set AND the visitor chose "Accept all"; the footer reopens the banner. Purchase events are deduplicated per order.
- Order, customer and provider secrets never reach the client bundle.

## Payments (Dojo)
- Provider: Dojo payment intents + hosted Checkout Page, sandbox credentials only.
- Verified against docs.dojo.tech on 2026-11-11: `POST https://api.dojo.tech/payment-intents`, `Authorization: Basic <secret key>` (literal prefix, not base64), `Version` header (default `2026-02-27`), response `paymentLink` → `https://pay.dojo.tech/checkout/<id>`.
- Re-verify the auth/version details before changing them; Context7 has no Dojo Payments library, so use the official docs.
- Webhook signature is `sha256=AA-BB-…` (uppercase hex, dash-separated) over the raw body, HMAC-SHA256 with the webhook secret. Always verify with a timing-safe compare.
- Webhook handling must be idempotent (event-claim table + release on failure) and must not swallow real failures with a fake 200.
- `PAYMENT_PROVIDER=mock` is a local-only harness (`/checkout/mock-pay`, no card fields) that must 404 in production; production refuses checkout when no Dojo key is set.

## Orders / email / secrets
- Orders: Postgres via `@neondatabase/serverless` when `DATABASE_URL` is set (schema in `migrations/001_orders.sql`, apply with `npm run db:migrate`); in-memory fallback for local dev. `assertPersistentStorage()` refuses production checkout without `DATABASE_URL`, so paid orders can never live only in memory. The store caching is keyed on whether storage is durable.
- Email: Resend via fetch. Without a key, log only — never throw during a webhook.
- Never read, print or commit `.env*`. `.env.example` is the only env file in git.

## Pages / SEO
- Pages: home, catalog, category, product, cart/drawer, checkout, success, cancel, trade account, about, colour match, contact, FAQ, delivery & returns, privacy, terms.
- Every linked route must exist. No dead nav links, ever.
- Per-page metadata, Product JSON-LD, sitemap, robots, OG image, 404 and error pages.

## Quality gates
- `npm run verify` must pass: typecheck, lint, vitest, Playwright (mobile + desktop) and `next build`.
- Accessibility: keyboard reachable, focus trapped in modal/drawer, restored on close, labelled controls.
- Before any git push, deploy, or real payment key use: ask first.

## Done means
- Build + preflight green, tests green, no dead links, no card fields, no secrets in the bundle, README go-live checklist updated.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
