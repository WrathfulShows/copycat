import { afterAll, describe, expect, it } from 'vitest';
import { neon } from '@neondatabase/serverless';
import { quoteBasket } from './pricing';
import { getOrderStore } from './orders';

/**
 * Contract test for the durable store. It runs only when DATABASE_URL points at
 * a migrated Neon database:
 *
 *   DATABASE_URL="postgres://..." npm run test
 *
 * Apply the schema first with `npm run db:migrate`. Skipped locally so the
 * default suite needs neither a database nor network access.
 */
const url = process.env.DATABASE_URL;

describe.skipIf(!url)('order store (Postgres)', () => {
  const db = neon(url as string);
  const created: string[] = [];
  const events: string[] = [];

  afterAll(async () => {
    for (const id of created) {
      await db`DELETE FROM orders WHERE id = ${id}`;
    }
    for (const eventId of events) {
      await db`DELETE FROM order_events WHERE event_id = ${eventId}`;
    }
  });

  it('persists an order and finds it by payment intent', async () => {
    const store = getOrderStore();
    const quote = quoteBasket(
      [{ productId: 'lash-fairy-pro', curl: 'C Curl', quantity: 2 }],
      'IE'
    );

    const order = await store.create({
      quote,
      customer: {
        name: 'Contract Test',
        salon: 'CI Salon',
        email: 'ci@example.com',
        address: '1 Test Street, Dublin',
        country: 'IE',
      },
    });
    created.push(order.id);

    const intentId = `pi_contract_${Date.now()}`;
    await store.attachPaymentIntent(order.id, 'dojo', intentId);

    const byIntent = await store.findByPaymentIntent(intentId);
    expect(byIntent?.id).toBe(order.id);
    expect(byIntent?.total).toBe(quote.total);
    expect(byIntent?.lines[0].shadeName).toBeNull();
    expect(byIntent?.customer.salon).toBe('CI Salon');

    await store.markPaid(order.id, '2026-11-11T12:00:00.000Z');
    const paid = await store.get(order.id);
    expect(paid?.status).toBe('paid');
    expect(paid?.paidAt).toBe('2026-11-11T12:00:00.000Z');

    // The paid transition is idempotent and never rewrites paid_at.
    await store.markPaid(order.id, '2026-11-12T12:00:00.000Z');
    expect((await store.get(order.id))?.paidAt).toBe('2026-11-11T12:00:00.000Z');
  });

  it('claims webhook events once and releases them on failure', async () => {
    const store = getOrderStore();
    const eventId = `evt_contract_${Date.now()}`;
    events.push(eventId);

    expect(await store.claimEvent(eventId)).toBe(true);
    expect(await store.claimEvent(eventId)).toBe(false);

    await store.releaseEvent(eventId);
    expect(await store.claimEvent(eventId)).toBe(true);
  });
});
