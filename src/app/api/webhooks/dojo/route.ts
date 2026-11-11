import { NextResponse } from 'next/server';
import { getOrderStore } from '@/lib/orders';
import { verifyDojoSignature } from '@/lib/webhook-signature';
import { sendOrderConfirmation, sendOwnerNewOrder } from '@/lib/email';

export const runtime = 'nodejs';

interface DojoWebhookPayload {
  id?: unknown;
  event?: unknown;
  data?: {
    paymentIntentId?: unknown;
    paymentStatus?: unknown;
  };
}

/**
 * Dojo `payment_intent.status_updated` receiver.
 *
 * - Signature verified against the raw body before anything is parsed.
 * - Event ids claimed once; duplicates are acknowledged without reprocessing.
 * - Only `Captured` marks an order paid. Emails fire after that, at most once.
 * - Failures return 5xx so Dojo retries; nothing is swallowed with a fake 200.
 */
export async function POST(request: Request) {
  const secret = process.env.DOJO_WEBHOOK_SECRET;
  if (!secret) {
    console.error('[dojo-webhook] DOJO_WEBHOOK_SECRET is not set; refusing webhook.');
    return NextResponse.json({ error: 'Webhook not configured.' }, { status: 503 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get('dojo-signature');

  if (!verifyDojoSignature(rawBody, secret, signature)) {
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 });
  }

  let payload: DojoWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as DojoWebhookPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }

  const eventId = payload.id;
  const eventType = payload.event;
  const paymentIntentId = payload.data?.paymentIntentId;
  const paymentStatus = payload.data?.paymentStatus;

  if (typeof eventId !== 'string' || typeof paymentIntentId !== 'string') {
    return NextResponse.json({ error: 'Malformed event.' }, { status: 400 });
  }

  if (eventType !== 'payment_intent.status_updated') {
    // Signed but not an event we act on.
    return NextResponse.json({ received: true, ignored: true });
  }

  const store = getOrderStore();
  const claimed = await store.claimEvent(eventId);
  if (!claimed) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    const order = await store.findByPaymentIntent(paymentIntentId);
    if (!order) {
      // Real failure: let Dojo retry rather than acknowledge a lost payment.
      await store.releaseEvent(eventId);
      console.error(`[dojo-webhook] no order for payment intent ${paymentIntentId}`);
      return NextResponse.json({ error: 'Unknown payment intent.' }, { status: 500 });
    }

    switch (paymentStatus) {
      case 'Captured': {
        const paid = await store.markPaid(order.id);
        if (!paid.confirmationEmailSentAt) {
          const sent = await sendOrderConfirmation(paid);
          await sendOwnerNewOrder(paid);
          if (sent) await store.markConfirmationEmailSent(paid.id);
        }
        break;
      }
      case 'Canceled':
        await store.setStatus(order.id, 'cancelled');
        break;
      case 'Refunded':
      case 'Reversed':
        await store.setStatus(order.id, 'refunded');
        break;
      case 'Created':
      case 'Authorized':
        // Still pending; a later event will settle it.
        break;
      default:
        console.warn(`[dojo-webhook] unexpected payment status: ${String(paymentStatus)}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    await store.releaseEvent(eventId);
    console.error('[dojo-webhook] processing failed:', error);
    return NextResponse.json({ error: 'Webhook processing failed.' }, { status: 500 });
  }
}
