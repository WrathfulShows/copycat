import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Dojo signs the raw webhook body with HMAC-SHA256 and sends the digest as
 * uppercase hex bytes joined with dashes, prefixed `sha256=`.
 * See docs.dojo.tech/development-resources/webhooks.
 */
export function buildDojoSignature(rawBody: string, secret: string): string {
  const digest = createHmac('sha256', secret).update(rawBody, 'utf8').digest();
  return `sha256=${Array.from(digest)
    .map((byte) => byte.toString(16).padStart(2, '0').toUpperCase())
    .join('-')}`;
}

export function verifyDojoSignature(
  rawBody: string,
  secret: string,
  header: string | null
): boolean {
  if (!header || !secret) return false;

  const expected = buildDojoSignature(rawBody, secret);
  const received = header.trim();

  // Compare case-insensitively (Dojo documents uppercase, but do not assume).
  const a = Buffer.from(expected.toLowerCase(), 'utf8');
  const b = Buffer.from(received.toLowerCase(), 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
