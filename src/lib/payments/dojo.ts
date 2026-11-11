/**
 * Dojo Payments client — hosted Checkout Page only.
 *
 * Verified against docs.dojo.tech on 2026-11-11:
 * - POST https://api.dojo.tech/payment-intents
 * - Authorization: `Basic <secret key>` (literal prefix, not base64)
 * - Version header selects the API version
 * - Response includes `paymentLink` for the hosted page
 * - Webhooks sign the raw body with HMAC-SHA256 → `sha256=AA-BB-…`
 */

const DOJO_API_BASE = process.env.DOJO_API_BASE?.replace(/\/$/, '') || 'https://api.dojo.tech';
const DOJO_API_VERSION = process.env.DOJO_API_VERSION || '2026-02-27';

export interface DojoPaymentIntent {
  id: string;
  status: string;
  paymentLink: string;
  reference?: string;
  amount?: { value: number; currencyCode: string };
}

export class DojoError extends Error {
  status: number;
  detail: string;

  constructor(message: string, status: number, detail = '') {
    super(message);
    this.name = 'DojoError';
    this.status = status;
    this.detail = detail;
  }
}

export function isDojoConfigured(): boolean {
  return Boolean(process.env.DOJO_SECRET_KEY);
}

function headers(): HeadersInit {
  const key = process.env.DOJO_SECRET_KEY;
  if (!key) throw new DojoError('Dojo is not configured.', 503);

  return {
    Authorization: `Basic ${key}`,
    Version: DOJO_API_VERSION,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
}

export async function createDojoPaymentIntent(input: {
  amountMinor: number;
  currency: 'EUR';
  reference: string;
  description: string;
  redirectUrl: string;
}): Promise<DojoPaymentIntent> {
  const response = await fetch(`${DOJO_API_BASE}/payment-intents`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({
      amount: { value: input.amountMinor, currencyCode: input.currency },
      reference: input.reference,
      description: input.description,
      config: { redirectUrl: input.redirectUrl },
    }),
    cache: 'no-store',
  });

  const text = await response.text();

  if (!response.ok) {
    throw new DojoError(
      'Dojo rejected the payment intent request.',
      response.status,
      text.slice(0, 500)
    );
  }

  let data: Partial<DojoPaymentIntent>;
  try {
    data = JSON.parse(text) as Partial<DojoPaymentIntent>;
  } catch {
    throw new DojoError('Dojo returned an unreadable response.', 502, text.slice(0, 500));
  }

  if (!data.id || !data.paymentLink) {
    throw new DojoError('Dojo response was missing the payment link.', 502, text.slice(0, 500));
  }

  return {
    id: data.id,
    status: data.status ?? 'Created',
    paymentLink: data.paymentLink,
    reference: data.reference,
    amount: data.amount,
  };
}

/** Read-only status lookup for the success page. Never used to mark an order paid. */
export async function getDojoPaymentIntent(id: string): Promise<DojoPaymentIntent | null> {
  const response = await fetch(`${DOJO_API_BASE}/payment-intents/${encodeURIComponent(id)}`, {
    method: 'GET',
    headers: headers(),
    cache: 'no-store',
  });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new DojoError('Could not read the Dojo payment intent.', response.status);
  }

  const data = (await response.json()) as DojoPaymentIntent;
  return data;
}

export const DOJO_API_VERSION_USED = DOJO_API_VERSION;
