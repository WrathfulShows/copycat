import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  activeProvider,
  createPaymentIntent,
  mockPaymentsAllowed,
  ProviderUnavailableError,
} from './index';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('provider selection', () => {
  it('fails closed in production without a Dojo key', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('DOJO_SECRET_KEY', '');
    expect(activeProvider()).toBeNull();
  });

  it('never allows the mock provider in production, even if requested', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('PAYMENT_PROVIDER', 'mock');
    vi.stubEnv('DOJO_SECRET_KEY', '');

    expect(activeProvider()).toBeNull();
    expect(mockPaymentsAllowed()).toBe(false);
  });

  it('uses Dojo in production when a key is present', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('DOJO_SECRET_KEY', 'sk_sandbox_test');
    expect(activeProvider()).toBe('dojo');
  });

  it('allows the mock provider locally when explicitly requested', () => {
    vi.stubEnv('NODE_ENV', 'development');
    vi.stubEnv('PAYMENT_PROVIDER', 'mock');
    expect(activeProvider()).toBe('mock');
    expect(mockPaymentsAllowed()).toBe(true);
  });

  it('returns no provider locally when nothing is configured', () => {
    vi.stubEnv('NODE_ENV', 'development');
    vi.stubEnv('PAYMENT_PROVIDER', '');
    vi.stubEnv('DOJO_SECRET_KEY', '');
    expect(activeProvider()).toBeNull();
  });

  it('refuses to create a payment intent when no provider is configured', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    vi.stubEnv('PAYMENT_PROVIDER', '');
    vi.stubEnv('DOJO_SECRET_KEY', '');

    await expect(
      createPaymentIntent({
        amountMinor: 1000,
        reference: 'CC-TEST',
        description: 'test',
        redirectUrl: 'http://localhost:3000/checkout/success',
      })
    ).rejects.toBeInstanceOf(ProviderUnavailableError);
  });

  it('sends mock payments to the labelled harness page, not the success page', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    vi.stubEnv('PAYMENT_PROVIDER', 'mock');

    const intent = await createPaymentIntent({
      amountMinor: 1000,
      reference: 'CC-TEST',
      description: 'test',
      redirectUrl: 'http://localhost:3000/checkout/success?order=CC-1&token=abc123',
    });

    expect(intent.kind).toBe('mock');
    const url = new URL(intent.redirectUrl);
    expect(url.pathname).toBe('/checkout/mock-pay');
    expect(url.searchParams.get('order')).toBe('CC-1');
    expect(url.searchParams.get('token')).toBe('abc123');
  });
});
