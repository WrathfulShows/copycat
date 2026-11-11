/**
 * Store configuration shared by the client and server.
 * Keep this dependency-free so it is safe to import anywhere.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, '') || 'https://copycathair.ie';

export const SUPPORT_EMAIL = 'trade@copycathair.ie';
export const SUPPORT_PHONE = '+353 1 234 5678';
export const SUPPORT_PHONE_TEL = '+35312345678';

export const CURRENCY = 'EUR' as const;

/** Free delivery threshold in minor units (€150.00). */
export const FREE_SHIPPING_THRESHOLD = 15_000;

export type ShippingCountry = 'IE' | 'UK';

export const SHIPPING_COUNTRIES: { code: ShippingCountry; label: string }[] = [
  { code: 'IE', label: 'Ireland' },
  { code: 'UK', label: 'United Kingdom' },
];

/** Flat delivery rate in minor units, per destination. */
export const SHIPPING_RATES: Record<ShippingCountry, number> = {
  IE: 750,
  UK: 1200,
};

export function isShippingCountry(value: unknown): value is ShippingCountry {
  return value === 'IE' || value === 'UK';
}

export function shippingFor(country: ShippingCountry, subtotalMinor: number): number {
  if (subtotalMinor >= FREE_SHIPPING_THRESHOLD) return 0;
  return SHIPPING_RATES[country];
}
