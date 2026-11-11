import { randomBytes, randomUUID } from 'node:crypto';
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

interface OrderStore {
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

/**
 * In-memory store: fine for local development and tests, never for production.
 * A durable Postgres implementation is required before launch; checkout refuses
 * to run in production without one (see assertPersistentStorage).
 */
class MemoryOrderStore implements OrderStore {
  private orders = new Map<string, Order>();
  private events = new Set<string>();

  async create(input: NewOrderInput): Promise<Order> {
    const now = new Date().toISOString();
    const order: Order = {
      id: `CC-${Date.now().toString(36).toUpperCase()}-${randomUUID().slice(0, 4).toUpperCase()}`,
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

// Survive dev Fast Refresh without losing the basket that is mid-checkout.
const globalForOrders = globalThis as unknown as { __copycatOrderStore?: MemoryOrderStore };

export function getOrderStore(): OrderStore {
  if (!globalForOrders.__copycatOrderStore) {
    globalForOrders.__copycatOrderStore = new MemoryOrderStore();
  }
  return globalForOrders.__copycatOrderStore;
}

/**
 * Production must not use the in-memory store: orders would vanish on deploy and
 * webhooks would fail to find them. Until the Postgres store lands, production
 * checkout refuses to run — even when DATABASE_URL is set, because nothing reads
 * it yet. Refusing is better than silently losing paid orders.
 */
export function assertPersistentStorage(): void {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Durable order storage is not implemented yet.');
  }
}
