import { createDojoPaymentIntent, isDojoConfigured } from './dojo';

export type ProviderKind = 'dojo' | 'mock';

export interface CreateIntentInput {
  amountMinor: number;
  reference: string;
  description: string;
  redirectUrl: string;
}

export interface CreateIntentResult {
  kind: ProviderKind;
  paymentIntentId: string;
  redirectUrl: string;
}

export class ProviderUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ProviderUnavailableError';
  }
}

/**
 * Resolve the payment provider.
 *
 * - `dojo`  when a secret key is present.
 * - `mock`  only when explicitly requested outside production. It is a local
 *           harness for testing the order state machine, never a payment.
 * - none    → checkout must refuse. Fail closed, never fake an approval.
 */
export function activeProvider(): ProviderKind | null {
  if (process.env.NODE_ENV === 'production') {
    return isDojoConfigured() ? 'dojo' : null;
  }

  if (process.env.PAYMENT_PROVIDER === 'mock') return 'mock';
  if (isDojoConfigured()) return 'dojo';
  return null;
}

export async function createPaymentIntent(input: CreateIntentInput): Promise<CreateIntentResult> {
  const provider = activeProvider();

  if (provider === 'dojo') {
    const intent = await createDojoPaymentIntent({
      amountMinor: input.amountMinor,
      currency: 'EUR',
      reference: input.reference,
      description: input.description,
      redirectUrl: input.redirectUrl,
    });

    return {
      kind: 'dojo',
      paymentIntentId: intent.id,
      redirectUrl: intent.paymentLink,
    };
  }

  if (provider === 'mock') {
    // Local harness: bounce through a clearly labelled page that drives the same
    // webhook-shaped state transition. Refused in production by activeProvider().
    const successUrl = new URL(input.redirectUrl);
    const mockUrl = new URL('/checkout/mock-pay', successUrl.origin);
    const order = successUrl.searchParams.get('order');
    const token = successUrl.searchParams.get('token');
    if (order) mockUrl.searchParams.set('order', order);
    if (token) mockUrl.searchParams.set('token', token);

    return {
      kind: 'mock',
      paymentIntentId: `mock_${input.reference}`,
      redirectUrl: mockUrl.toString(),
    };
  }

  throw new ProviderUnavailableError(
    'Card payments are not configured. Set DOJO_SECRET_KEY (sandbox) to enable hosted checkout.'
  );
}

/** Mock payments are only reachable outside production. */
export function mockPaymentsAllowed(): boolean {
  return process.env.NODE_ENV !== 'production' && process.env.PAYMENT_PROVIDER === 'mock';
}
