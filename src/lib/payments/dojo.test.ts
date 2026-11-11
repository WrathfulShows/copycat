import { afterEach, describe, expect, it, vi } from 'vitest';
import { createDojoPaymentIntent, DojoError, getDojoPaymentIntent } from './dojo';

type FetchArgs = [string, RequestInit & { headers: Record<string, string> }];

function mockFetch(response: Response) {
  const fn = vi.fn(async () => response);
  vi.stubGlobal('fetch', fn);
  return fn as unknown as ReturnType<typeof vi.fn> & {
    mock: { calls: FetchArgs[] };
  };
}

const intentBody = {
  amountMinor: 2_600,
  currency: 'EUR' as const,
  reference: 'CC-TEST-1',
  description: 'CopyCat trade order CC-TEST-1',
  redirectUrl: 'https://copycathair.ie/checkout/success?order=CC-TEST-1&token=t',
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('Dojo payment intents', () => {
  it('creates a hosted payment intent with the documented auth and version headers', async () => {
    vi.stubEnv('DOJO_SECRET_KEY', 'sk_sandbox_test_key');
    const fetchMock = mockFetch(
      new Response(
        JSON.stringify({
          id: 'pi_123',
          status: 'Created',
          paymentLink: 'https://pay.dojo.tech/checkout/pi_123',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const intent = await createDojoPaymentIntent(intentBody);

    expect(intent.id).toBe('pi_123');
    expect(intent.paymentLink).toBe('https://pay.dojo.tech/checkout/pi_123');

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.dojo.tech/payment-intents');
    expect(init.method).toBe('POST');
    // Dojo expects the literal key, not a base64 Basic credential.
    expect(init.headers.Authorization).toBe('Basic sk_sandbox_test_key');
    expect(init.headers.Version).toBe('2026-02-27');
    expect(init.headers['Content-Type']).toBe('application/json');

    expect(JSON.parse(init.body as string)).toEqual({
      amount: { value: 2_600, currencyCode: 'EUR' },
      reference: 'CC-TEST-1',
      description: 'CopyCat trade order CC-TEST-1',
      config: { redirectUrl: intentBody.redirectUrl },
    });
  });

  it('refuses to call Dojo without a key', async () => {
    vi.stubEnv('DOJO_SECRET_KEY', '');
    await expect(createDojoPaymentIntent(intentBody)).rejects.toBeInstanceOf(DojoError);
  });

  it('surfaces a rejected request as a DojoError with the status', async () => {
    vi.stubEnv('DOJO_SECRET_KEY', 'sk_sandbox_test_key');
    mockFetch(new Response('{"error":"bad request"}', { status: 400 }));

    await expect(createDojoPaymentIntent(intentBody)).rejects.toMatchObject({
      status: 400,
    });
  });

  it('rejects a response without a payment link', async () => {
    vi.stubEnv('DOJO_SECRET_KEY', 'sk_sandbox_test_key');
    mockFetch(new Response(JSON.stringify({ id: 'pi_123', status: 'Created' }), { status: 200 }));

    await expect(createDojoPaymentIntent(intentBody)).rejects.toThrow(
      'missing the payment link'
    );
  });

  it('reads an intent status for the success page', async () => {
    vi.stubEnv('DOJO_SECRET_KEY', 'sk_sandbox_test_key');
    mockFetch(
      new Response(JSON.stringify({ id: 'pi_123', status: 'Captured' }), { status: 200 })
    );

    const intent = await getDojoPaymentIntent('pi_123');
    expect(intent?.status).toBe('Captured');
  });

  it('returns null when the intent does not exist', async () => {
    vi.stubEnv('DOJO_SECRET_KEY', 'sk_sandbox_test_key');
    mockFetch(new Response('{}', { status: 404 }));
    expect(await getDojoPaymentIntent('pi_missing')).toBeNull();
  });
});
