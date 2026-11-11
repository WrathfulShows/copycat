-- CopyCat Hair Extensions — orders schema.
-- Apply with: psql "$DATABASE_URL" -f migrations/001_orders.sql
-- or paste into the Neon SQL editor.
--
-- Prices are always integer minor units (EUR cents). Line items and customer
-- details are stored as JSONB snapshots: the catalogue may change later, but
-- an order must always show exactly what was bought at the price paid.

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  token TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'paid', 'cancelled', 'refunded')),
  currency TEXT NOT NULL DEFAULT 'EUR',
  lines JSONB NOT NULL,
  subtotal INTEGER NOT NULL,
  shipping INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL,
  customer JSONB NOT NULL,
  payment_provider TEXT CHECK (payment_provider IN ('dojo', 'mock')),
  payment_intent_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ,
  confirmation_email_sent_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_intent ON orders (payment_intent_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at DESC);

-- Webhook idempotency: one row per provider event we have acted on.
-- The primary key makes duplicate deliveries a no-op; deletes release a claim
-- when processing fails so the provider's retry can run again.
CREATE TABLE IF NOT EXISTS order_events (
  event_id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
