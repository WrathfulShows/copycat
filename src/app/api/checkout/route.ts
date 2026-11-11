import { NextResponse } from 'next/server';
import { quoteBasket, CheckoutError } from '@/lib/pricing';
import { assertPersistentStorage, getOrderStore, type OrderCustomer } from '@/lib/orders';
import { activeProvider, createPaymentIntent, ProviderUnavailableError } from '@/lib/payments';
import { DojoError } from '@/lib/payments/dojo';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { isShippingCountry, SITE_URL, SUPPORT_EMAIL } from '@/lib/config';

export const runtime = 'nodejs';

interface CheckoutBody {
  items?: unknown;
  customer?: unknown;
}

function str(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

function parseCustomer(value: unknown): OrderCustomer {
  if (!value || typeof value !== 'object') {
    throw new CheckoutError('Customer details are required.', 'invalid_customer');
  }
  const raw = value as Record<string, unknown>;

  const name = str(raw.name, 80);
  const salon = str(raw.salon, 120);
  const email = str(raw.email, 160);
  const address = str(raw.address, 300);
  const country = raw.country;

  if (!name) throw new CheckoutError('Enter your name.', 'invalid_name');
  if (!salon) throw new CheckoutError('Enter your salon or business name.', 'invalid_salon');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new CheckoutError('Enter a valid email address.', 'invalid_email');
  }
  if (!address) throw new CheckoutError('Enter a delivery address.', 'invalid_address');
  if (!isShippingCountry(country)) {
    throw new CheckoutError('Choose Ireland or the United Kingdom.', 'invalid_country');
  }

  const phone = typeof raw.phone === 'string' ? str(raw.phone, 40) : null;
  const notes = typeof raw.notes === 'string' ? str(raw.notes, 500) : null;

  return {
    name,
    salon,
    email,
    address,
    country,
    ...(phone ? { phone } : {}),
    ...(notes ? { notes } : {}),
  };
}

export async function POST(request: Request) {
  if (!rateLimit(`checkout:${clientIp(request)}`, 10, 60_000)) {
    return NextResponse.json(
      { error: 'Too many attempts. Wait a minute and try again.' },
      { status: 429 }
    );
  }

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  try {
    try {
      assertPersistentStorage();
    } catch {
      return NextResponse.json(
        { error: 'Online ordering is not configured yet.', code: 'storage_unavailable' },
        { status: 503 }
      );
    }

    const customer = parseCustomer(body.customer);
    const quote = quoteBasket(body.items, customer.country);

    const provider = activeProvider();
    if (!provider) {
      return NextResponse.json(
        {
          error:
            `Card payment is not available right now. Email ${SUPPORT_EMAIL} and we will send a secure payment link.`,
          code: 'provider_unavailable',
        },
        { status: 503 }
      );
    }

    const store = getOrderStore();
    const order = await store.create({ quote, customer });

    const redirectUrl = `${SITE_URL}/checkout/success?order=${encodeURIComponent(
      order.id
    )}&token=${order.token}`;

    const intent = await createPaymentIntent({
      amountMinor: quote.total,
      reference: order.id,
      description: `CopyCat trade order ${order.id}`,
      redirectUrl,
    });

    await store.attachPaymentIntent(order.id, intent.kind, intent.paymentIntentId);

    return NextResponse.json({
      orderId: order.id,
      token: order.token,
      paymentLink: intent.redirectUrl,
    });
  } catch (error) {
    if (error instanceof CheckoutError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status: error.status }
      );
    }
    if (error instanceof ProviderUnavailableError) {
      return NextResponse.json(
        { error: error.message, code: 'provider_unavailable' },
        { status: 503 }
      );
    }
    if (error instanceof DojoError) {
      console.error('[checkout] Dojo error:', error.status, error.detail);
      return NextResponse.json(
        { error: 'The payment provider could not start checkout. Please try again.', code: 'provider_error' },
        { status: 502 }
      );
    }
    console.error('[checkout] unexpected error:', error);
    return NextResponse.json(
      { error: 'Checkout could not start. Please try again.', code: 'checkout_failed' },
      { status: 500 }
    );
  }
}
