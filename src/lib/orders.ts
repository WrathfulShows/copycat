import { randomBytes, randomUUID } from 'node:crypto';
import { neon } from '@neondatabase/serverless';
import type { QuoteLine } from './pricing';
import type { ShippingCountry } from './config';

/**
 * Order lifecycle. Only a verified provider webhook may move an order to `paid`.
 */
export type OrderStatus = 'pending' | 'paid' | 'cancelled' | 'refunded';

export interface OrderCustomer {
  name: string;
  salon: string;
  email: string;
  phone?: string;
  address: string;
  country: ShippingCountry;
  notes?: string;
}

export interface Order {
  id: string;
  /** Unguessable token so the success page can read status without exposing data. */
  token: string;
  status: OrderStatus;
  currency: 'EUR';
  lines: QuoteLine[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: OrderCustomer;
  paymentProvider: 'dojo' | 'mock' | null;
  paymentIntentId: string | null;
  createdAt: string;
  updatedAt: string;
  paidAt: string | null;
  confirmationEmailSentAt: string | null;
}

export interface NewOrderInput {
  quote: {
    lines: QuoteLine[];
    subtotal: number;
    shipping: number;
    total: number;
    currency: 'EUR';
    country: ShippingCountry;
  };
  customer: OrderCustomer;
}

export interface OrderStore {
  create(input: NewOrderInput): Promise<Order>;
  get(id: string): Promise<Order | null>;
  findByPaymentIntent(paymentIntentId: string): Promise<Order | null>;
  attachPaymentIntent(
    id: string,
    provider: 'dojo' | 'mock',
    paymentIntentId: string
  ): Promise<Order>;
  markPaid(id: string, paidAt?: string): Promise<Order>;
  setStatus(id: string, status: OrderStatus): Promise<Order>;
  markConfirmationEmailSent(id: string): Promise<void>;
  /** Returns true only the first time an event id is seen. */
  claimEvent(eventId: string): Promise<boolean>;
  /** Release a claim after a processing failure so a retry can run. */
  releaseEvent(eventId: string): Promise<void>;
}

function newOrderId(): string {
  return `CC-${Date.now().toString(36).toUpperCase()}-${randomUUID()
    .slice(0, 4)
    .toUpperCase()}`;
}

/**
 * In-memory store: fine for local development and tests, never for production.
 * Durable orders come from PostgresStore whenever DATABASE_URL is set.
 */
class MemoryOrderStore implements OrderStore {
  private orders = new Map<string, Order>();
  private events = new Set<string>();

  async create(input: NewOrderInput): Promise<Order> {
    const now = new Date().toISOString();
    const order: Order = {
      id: newOrderId(),
      token: randomBytes(24).toString('hex'),
      status: 'pending',
      currency: input.quote.currency,
      lines: input.quote.lines,
      subtotal: input.quote.subtotal,
      shipping: input.quote.shipping,
      total: input.quote.total,
      customer: input.customer,
      paymentProvider: null,
      paymentIntentId: null,
      createdAt: now,
      updatedAt: now,
      paidAt: null,
      confirmationEmailSentAt: null,
    };
    this.orders.set(order.id, order);
    return order;
  }

  async get(id: string): Promise<Order | null> {
    return this.orders.get(id) ?? null;
  }

  async findByPaymentIntent(paymentIntentId: string): Promise<Order | null> {
    for (const order of Array.from(this.orders.values())) {
      if (order.paymentIntentId === paymentIntentId) return order;
    }
    return null;
  }

  async attachPaymentIntent(
    id: string,
    provider: 'dojo' | 'mock',
    paymentIntentId: string
  ): Promise<Order> {
    const order = await this.require(id);
    order.paymentProvider = provider;
    order.paymentIntentId = paymentIntentId;
    order.updatedAt = new Date().toISOString();
    return order;
  }

  async markPaid(id: string, paidAt = new Date().toISOString()): Promise<Order> {
    const order = await this.require(id);
    if (order.status === 'paid') return order;
    order.status = 'paid';
    order.paidAt = paidAt;
    order.updatedAt = paidAt;
    return order;
  }

  async setStatus(id: string, status: OrderStatus): Promise<Order> {
    const order = await this.require(id);
    order.status = status;
    order.updatedAt = new Date().toISOString();
    return order;
  }

  async markConfirmationEmailSent(id: string): Promise<void> {
    const order = await this.require(id);
    order.confirmationEmailSentAt = new Date().toISOString();
  }

  async claimEvent(eventId: string): Promise<boolean> {
    if (this.events.has(eventId)) return false;
    this.events.add(eventId);
    return true;
  }

  async releaseEvent(eventId: string): Promise<void> {
    this.events.delete(eventId);
  }

  private async require(id: string): Promise<Order> {
    const order = this.orders.get(id);
    if (!order) throw new Error(`Order ${id} not found`);
    return order;
  }
}

// ---------------------------------------------------------------------------
// Postgres store (Neon serverless over HTTP). Schema: migrations/001_orders.sql
// ---------------------------------------------------------------------------

interface OrderRow {
  id: string;
  token: string;
  status: OrderStatus;
  currency: 'EUR';
  lines: unknown;
  subtotal: number | string;
  shipping: number | string;
  total: number | string;
  customer: unknown;
  payment_provider: 'dojo' | 'mock' | null;
  payment_intent_id: string | null;
  created_at: string | Date;
  updated_at: string | Date;
  paid_at: string | Date | null;
  confirmation_email_sent_at: string | Date | null;
}

function parseJson<T>(value: unknown): T {
  return (typeof value === 'string' ? JSON.parse(value) : value) as T;
}

function toIso(value: string | Date | null): string | null {
  if (value === null) return null;
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function toOrder(row: OrderRow): Order {
  return {
    id: row.id,
    token: row.token,
    status: row.status,
    currency: row.currency,
    lines: parseJson<QuoteLine[]>(row.lines),
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    total: Number(row.total),
    customer: parseJson<OrderCustomer>(row.customer),
    paymentProvider: row.payment_provider,
    paymentIntentId: row.payment_intent_id,
    createdAt: toIso(row.created_at) as string,
    updatedAt: toIso(row.updated_at) as string,
    paidAt: toIso(row.paid_at),
    confirmationEmailSentAt: toIso(row.confirmation_email_sent_at),
  };
}

type Sql = ReturnType<typeof neon>;

let cachedSql: { url: string; client: Sql } | null = null;

function sql(): Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set.');
  if (!cachedSql || cachedSql.url !== url) {
    cachedSql = { url, client: neon(url) };
  }
  return cachedSql.client;
}

class PostgresOrderStore implements OrderStore {
  async create(input: NewOrderInput): Promise<Order> {
    const db = sql();
    const now = new Date().toISOString();
    const order: Order = {
      id: newOrderId(),
      token: randomBytes(24).toString('hex'),
      status: 'pending',
      currency: input.quote.currency,
      lines: input.quote.lines,
      subtotal: input.quote.subtotal,
      shipping: input.quote.shipping,
      total: input.quote.total,
      customer: input.customer,
      paymentProvider: null,
      paymentIntentId: null,
      createdAt: now,
      updatedAt: now,
      paidAt: null,
      confirmationEmailSentAt: null,
    };

    await db`
      INSERT INTO orders (
        id, token, status, currency, lines, subtotal, shipping, total,
        customer, created_at, updated_at
      )
      VALUES (
        ${order.id}, ${order.token}, ${order.status}, ${order.currency},
        ${JSON.stringify(order.lines)}::jsonb, ${order.subtotal}, ${order.shipping},
        ${order.total}, ${JSON.stringify(order.customer)}::jsonb,
        ${order.createdAt}, ${order.updatedAt}
      )
    `;

    return order;
  }

  async get(id: string): Promise<Order | null> {
    const rows = (await sql()`
      SELECT * FROM orders WHERE id = ${id} LIMIT 1
    `) as unknown as OrderRow[];
    return rows.length > 0 ? toOrder(rows[0]) : null;
  }

  async findByPaymentIntent(paymentIntentId: string): Promise<Order | null> {
    const rows = (await sql()`
      SELECT * FROM orders WHERE payment_intent_id = ${paymentIntentId} LIMIT 1
    `) as unknown as OrderRow[];
    return rows.length > 0 ? toOrder(rows[0]) : null;
  }

  async attachPaymentIntent(
    id: string,
    provider: 'dojo' | 'mock',
    paymentIntentId: string
  ): Promise<Order> {
    await sql()`
      UPDATE orders
      SET payment_provider = ${provider},
          payment_intent_id = ${paymentIntentId},
          updated_at = ${new Date().toISOString()}
      WHERE id = ${id}
    `;
    return this.require(id);
  }

  async markPaid(id: string, paidAt = new Date().toISOString()): Promise<Order> {
    await sql()`
      UPDATE orders
      SET status = 'paid',
          paid_at = COALESCE(paid_at, ${paidAt}),
          updated_at = ${paidAt}
      WHERE id = ${id} AND status <> 'paid'
    `;
    return this.require(id);
  }

  async setStatus(id: string, status: OrderStatus): Promise<Order> {
    await sql()`
      UPDATE orders
      SET status = ${status}, updated_at = ${new Date().toISOString()}
      WHERE id = ${id}
    `;
    return this.require(id);
  }

  async markConfirmationEmailSent(id: string): Promise<void> {
    await sql()`
      UPDATE orders
      SET confirmation_email_sent_at = ${new Date().toISOString()}
      WHERE id = ${id}
    `;
  }

  async claimEvent(eventId: string): Promise<boolean> {
    const rows = (await sql()`
      INSERT INTO order_events (event_id)
      VALUES (${eventId})
      ON CONFLICT (event_id) DO NOTHING
      RETURNING event_id
    `) as unknown as { event_id: string }[];
    return rows.length > 0;
  }

  async releaseEvent(eventId: string): Promise<void> {
    await sql()`DELETE FROM order_events WHERE event_id = ${eventId}`;
  }

  private async require(id: string): Promise<Order> {
    const order = await this.get(id);
    if (!order) throw new Error(`Order ${id} not found`);
    return order;
  }
}

// Survive dev Fast Refresh without losing the basket that is mid-checkout.
const globalForOrders = globalThis as unknown as {
  __copycatOrderStore?: { durable: boolean; store: OrderStore };
};

export function orderStoreIsDurable(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getOrderStore(): OrderStore {
  const durable = orderStoreIsDurable();

  if (
    globalForOrders.__copycatOrderStore &&
    globalForOrders.__copycatOrderStore.durable === durable
  ) {
    return globalForOrders.__copycatOrderStore.store;
  }

  const store: OrderStore = durable ? new PostgresOrderStore() : new MemoryOrderStore();
  globalForOrders.__copycatOrderStore = { durable, store };
  return store;
}

/**
 * Production must not use the in-memory store: orders would vanish on deploy and
 * webhooks would fail to find them. Refuse checkout instead of losing sales.
 */
export function assertPersistentStorage(): void {
  if (process.env.NODE_ENV === 'production' && !orderStoreIsDurable()) {
    throw new Error('Durable order storage is not configured for production.');
  }
}
