import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { quoteBasket } from './pricing';
import {
  assertPersistentStorage,
  getOrderStore,
  orderStoreIsDurable,
  type NewOrderInput,
} from './orders';

const customer: NewOrderInput['customer'] = {
  name: 'Test Stylist',
  salon: 'Studio Test',
  email: 'test@example.com',
  address: '1 Test Street, Dublin',
  country: 'IE',
};

function orderInput(quantity = 1): NewOrderInput {
  return {
    quote: quoteBasket(
      [
        {
          productId: 'lash-fairy-pro',
          curl: 'C Curl',
          quantity,
        },
      ],
      'IE'
    ),
    customer,
  };
}

function resetStore(): void {
  delete (globalThis as { __copycatOrderStore?: unknown }).__copycatOrderStore;
}

beforeEach(() => {
  vi.stubEnv('DATABASE_URL', '');
  resetStore();
});

afterEach(() => {
  vi.unstubAllEnvs();
  resetStore();
});

describe('order store (in-memory)', () => {
  it('creates a pending order with an unguessable token', async () => {
    const store = getOrderStore();
    const order = await store.create(orderInput());

    expect(order.status).toBe('pending');
    expect(order.id).toMatch(/^CC-[A-Z0-9]+-[A-Z0-9]{4}$/);
    expect(order.token).toHaveLength(48);
    expect(order.currency).toBe('EUR');
    expect(order.paidAt).toBeNull();
    expect(order.paymentIntentId).toBeNull();
    expect(order.total).toBe(2_600);
  });

  it('returns null for orders that do not exist', async () => {
    expect(await getOrderStore().get('CC-NOPE')).toBeNull();
    expect(await getOrderStore().findByPaymentIntent('pi_nope')).toBeNull();
  });

  it('attaches a payment intent and finds the order by it', async () => {
    const store = getOrderStore();
    const order = await store.create(orderInput());
    const attached = await store.attachPaymentIntent(order.id, 'dojo', 'pi_test_123');

    expect(attached.paymentProvider).toBe('dojo');
    expect(attached.paymentIntentId).toBe('pi_test_123');

    const found = await store.findByPaymentIntent('pi_test_123');
    expect(found?.id).toBe(order.id);
  });

  it('marks paid once and keeps the original paid timestamp', async () => {
    const store = getOrderStore();
    const order = await store.create(orderInput());

    const first = await store.markPaid(order.id, '2026-01-01T10:00:00.000Z');
    expect(first.status).toBe('paid');
    expect(first.paidAt).toBe('2026-01-01T10:00:00.000Z');

    const second = await store.markPaid(order.id, '2026-01-02T10:00:00.000Z');
    expect(second.paidAt).toBe('2026-01-01T10:00:00.000Z');
  });

  it('records cancellation and refund state', async () => {
    const store = getOrderStore();
    const order = await store.create(orderInput());

    expect((await store.setStatus(order.id, 'cancelled')).status).toBe('cancelled');
    expect((await store.setStatus(order.id, 'refunded')).status).toBe('refunded');
  });

  it('records that the confirmation email was sent', async () => {
    const store = getOrderStore();
    const order = await store.create(orderInput());

    await store.markConfirmationEmailSent(order.id);
    const saved = await store.get(order.id);
    expect(saved?.confirmationEmailSentAt).toBeTruthy();
  });

  it('throws when acting on an unknown order', async () => {
    const store = getOrderStore();
    await expect(store.markPaid('CC-MISSING')).rejects.toThrow('not found');
    await expect(store.setStatus('CC-MISSING', 'paid')).rejects.toThrow('not found');
  });

  it('claims each webhook event exactly once and releases on failure', async () => {
    const store = getOrderStore();

    expect(await store.claimEvent('evt_1')).toBe(true);
    expect(await store.claimEvent('evt_1')).toBe(false);
    expect(await store.claimEvent('evt_2')).toBe(true);

    await store.releaseEvent('evt_1');
    expect(await store.claimEvent('evt_1')).toBe(true);
  });
});

describe('storage configuration', () => {
  it('is not durable without DATABASE_URL', () => {
    expect(orderStoreIsDurable()).toBe(false);
  });

  it('is durable once DATABASE_URL is set', () => {
    vi.stubEnv('DATABASE_URL', 'postgres://user:pass@example.invalid/db');
    resetStore();
    expect(orderStoreIsDurable()).toBe(true);
  });

  it('refuses production checkout without a durable store', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('DATABASE_URL', '');
    expect(() => assertPersistentStorage()).toThrow('Durable order storage');
  });

  it('allows production checkout with a durable store', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('DATABASE_URL', 'postgres://user:pass@example.invalid/db');
    expect(() => assertPersistentStorage()).not.toThrow();
  });

  it('never refuses checkout outside production', () => {
    vi.stubEnv('NODE_ENV', 'development');
    vi.stubEnv('DATABASE_URL', '');
    expect(() => assertPersistentStorage()).not.toThrow();
  });
});
