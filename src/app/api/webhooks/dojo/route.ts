import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

// ---------------------------------------------------------------------------
// POST /api/webhooks/dojo
// ---------------------------------------------------------------------------
// Receives Dojo payment webhook events.
// Verifies the HMAC-SHA256 signature using DOJO_WEBHOOK_SECRET.
//
// Dojo sends: Dojo-Signature header = "t=<timestamp>,v1=<hmac>"
// See: https://docs.dojo.tech/payments/webhooks

interface DojoWebhookEvent {
  id: string;
  type: string;
  createdAt: string;
  data: {
    paymentIntentId?: string;
    status?: string;
    amount?: { value: number; currencyCode: string };
    reference?: string;
    [key: string]: unknown;
  };
}

function verifySignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string
): boolean {
  if (!signatureHeader) return false;

  // Parse "t=<timestamp>,v1=<signature>"
  const parts = Object.fromEntries(
    signatureHeader.split(',').map((p) => p.split('=') as [string, string])
  );
  const timestamp = parts['t'];
  const v1 = parts['v1'];
  if (!timestamp || !v1) return false;

  // Dojo signs: "<timestamp>.<rawBody>"
  const signedPayload = `${timestamp}.${rawBody}`;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(signedPayload, 'utf8')
    .digest('hex');

  // Constant-time comparison safely guarding against length mismatch
  const v1Buf = Buffer.from(v1, 'hex');
  const expBuf = Buffer.from(expected, 'hex');
  if (v1Buf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(v1Buf, expBuf);
}

async function handlePaymentCompleted(event: DojoWebhookEvent) {
  console.log('[Dojo Webhook] Payment completed:', {
    paymentIntentId: event.data.paymentIntentId,
    amount: event.data.amount,
    reference: event.data.reference,
  });
  // TODO: fulfil order in your database here
}

async function handlePaymentFailed(event: DojoWebhookEvent) {
  console.log('[Dojo Webhook] Payment failed:', {
    paymentIntentId: event.data.paymentIntentId,
    reference: event.data.reference,
  });
  // TODO: update order status, notify customer, etc.
}

async function handlePaymentReversed(event: DojoWebhookEvent) {
  console.log('[Dojo Webhook] Payment reversed/refunded:', {
    paymentIntentId: event.data.paymentIntentId,
    reference: event.data.reference,
  });
  // TODO: reverse fulfillment, update inventory
}

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.DOJO_WEBHOOK_SECRET;
  const signatureHeader = request.headers.get('Dojo-Signature');
  const rawBody = await request.text();

  // Skip signature verification in sandbox mode
  if (webhookSecret && process.env.DOJO_SANDBOX_MODE !== 'true') {
    if (!verifySignature(rawBody, signatureHeader, webhookSecret)) {
      console.warn('[Dojo Webhook] Signature verification failed');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }
  }

  let event: DojoWebhookEvent;
  try {
    event = JSON.parse(rawBody) as DojoWebhookEvent;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  console.log('[Dojo Webhook] Received event:', event.type, event.id);

  try {
    switch (event.type) {
      case 'payment_intent.payment_completed':
        await handlePaymentCompleted(event);
        break;
      case 'payment_intent.payment_failed':
        await handlePaymentFailed(event);
        break;
      case 'payment_intent.payment_reversed':
      case 'payment_intent.refunded':
        await handlePaymentReversed(event);
        break;
      default:
        console.log('[Dojo Webhook] Unhandled event type:', event.type);
    }
  } catch (err) {
    console.error('[Dojo Webhook] Handler error:', err);
    // Return 200 to prevent Dojo retrying for a handler bug
    return NextResponse.json({ received: true, warning: 'Handler error logged' });
  }

  return NextResponse.json({ received: true });
}
