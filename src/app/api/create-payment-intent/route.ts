import { NextRequest, NextResponse } from 'next/server';

// ---------------------------------------------------------------------------
// POST /api/create-payment-intent
// ---------------------------------------------------------------------------
// Creates a Dojo payment intent.
// See: https://docs.dojo.tech/payments/accept-payments/payment-intents
//
// Body: { amount: number (minor units), currency: 'GBP'|'EUR', reference?: string }
// Returns: { clientSecret: string, id: string } or error

const DOJO_API_URL = 'https://api.dojo.tech/payment-intents';
const DOJO_API_VERSION = '2024-01-01';

function getBasicAuthHeader(): string {
  const secretKey = process.env.DOJO_SECRET_KEY;
  if (!secretKey) {
    throw new Error('DOJO_SECRET_KEY is not set');
  }
  // Dojo uses HTTP Basic Auth: Base64("sk_...:")
  const credentials = `${secretKey}:`;
  const encoded = Buffer.from(credentials, 'utf-8').toString('base64');
  return `Basic ${encoded}`;
}

interface CreatePaymentIntentBody {
  amount: number;      // minor currency units
  currency: 'GBP' | 'EUR';
  reference?: string;
  description?: string;
}

export async function POST(request: NextRequest) {
  const secretKey = process.env.DOJO_SECRET_KEY;
  const isSandbox =
    process.env.DOJO_SANDBOX_MODE === 'true' ||
    !secretKey ||
    secretKey === 'sk_sandbox_your_key_here';

  // Sandbox mode: return a simulated client secret without calling external Dojo API
  if (isSandbox) {
    let body: CreatePaymentIntentBody;
    try {
      body = (await request.json()) as CreatePaymentIntentBody;
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    if (typeof body.amount !== 'number' || body.amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount. Must be a positive integer in minor currency units.' },
        { status: 400 }
      );
    }

    const fakeIntentId = `pi_sandbox_${Date.now()}`;
    return NextResponse.json({
      id: fakeIntentId,
      clientSecret: `${fakeIntentId}_secret_sandbox`,
      amount: Math.round(body.amount),
      currency: body.currency || 'GBP',
      status: 'Created',
      mode: 'sandbox',
    });
  }

  try {
    const body = (await request.json()) as CreatePaymentIntentBody;

    // Validate
    if (typeof body.amount !== 'number' || body.amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount. Must be a positive integer in minor currency units.' },
        { status: 400 }
      );
    }
    if (!['GBP', 'EUR'].includes(body.currency)) {
      return NextResponse.json(
        { error: 'Invalid currency. Supported: GBP, EUR.' },
        { status: 400 }
      );
    }

    const payload = {
      amount: {
        value: Math.round(body.amount), // ensure integer
        currencyCode: body.currency,
      },
      reference: body.reference ?? `order_${Date.now()}`,
      description: body.description ?? 'CopyCat Hair Extensions Order',
      paymentMethods: ['Card'],
      captureMode: 'Auto',
    };

    const dojoResponse = await fetch(DOJO_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': getBasicAuthHeader(),
        'Version': DOJO_API_VERSION,
      },
      body: JSON.stringify(payload),
    });

    if (!dojoResponse.ok) {
      const errorText = await dojoResponse.text();
      console.error('[Dojo] Payment intent creation failed:', dojoResponse.status, errorText);
      return NextResponse.json(
        { error: 'Payment provider error. Please try again.' },
        { status: 502 }
      );
    }

    const data = (await dojoResponse.json()) as {
      id: string;
      clientSessionSecret: string;
      status: string;
    };

    return NextResponse.json({
      id: data.id,
      clientSecret: data.clientSessionSecret,
      status: data.status,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[Dojo] Error creating payment intent:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
