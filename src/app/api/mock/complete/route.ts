import { NextResponse } from 'next/server';
import { getOrderStore } from '@/lib/orders';
import { mockPaymentsAllowed } from '@/lib/payments';
import { sendOrderConfirmation, sendOwnerNewOrder } from '@/lib/email';

export const runtime = 'nodejs';

/**
 * Local-only harness that drives the same order transitions as a provider
 * webhook. It cannot run in production and never touches card data.
 */
export async function POST(request: Request) {
  if (!mockPaymentsAllowed()) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  }

  let body: { orderId?: unknown; token?: unknown; outcome?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Invalid body.' }, { status: 400 });
  }

  const orderId = typeof body.orderId === 'string' ? body.orderId : '';
  const token = typeof body.token === 'string' ? body.token : '';
  const outcome = body.outcome === 'cancelled' ? 'cancelled' : 'paid';

  const store = getOrderStore();
  const order = await store.get(orderId);
  if (!order || order.token !== token) {
    return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  }

  if (outcome === 'cancelled') {
    await store.setStatus(order.id, 'cancelled');
    return NextResponse.json({ ok: true, status: 'cancelled' });
  }

  const paid = await store.markPaid(order.id);
  if (!paid.confirmationEmailSentAt) {
    const sent = await sendOrderConfirmation(paid);
    await sendOwnerNewOrder(paid);
    if (sent) await store.markConfirmationEmailSent(paid.id);
  }

  return NextResponse.json({ ok: true, status: 'paid' });
}
