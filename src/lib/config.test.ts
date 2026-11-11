import { describe, expect, it } from 'vitest';
import {
  FREE_SHIPPING_THRESHOLD,
  isShippingCountry,
  shippingFor,
  SHIPPING_RATES,
} from './config';

describe('shipping', () => {
  it('charges the Irish rate below the threshold', () => {
    expect(shippingFor('IE', FREE_SHIPPING_THRESHOLD - 1)).toBe(SHIPPING_RATES.IE);
  });

  it('charges the UK rate below the threshold', () => {
    expect(shippingFor('UK', 0)).toBe(SHIPPING_RATES.UK);
  });

  it('is free at the threshold', () => {
    expect(shippingFor('IE', FREE_SHIPPING_THRESHOLD)).toBe(0);
    expect(shippingFor('UK', FREE_SHIPPING_THRESHOLD)).toBe(0);
  });

  it('is free above the threshold', () => {
    expect(shippingFor('UK', FREE_SHIPPING_THRESHOLD + 5_000)).toBe(0);
  });

  it('accepts only Ireland and the United Kingdom', () => {
    expect(isShippingCountry('IE')).toBe(true);
    expect(isShippingCountry('UK')).toBe(true);
    expect(isShippingCountry('GB')).toBe(false);
    expect(isShippingCountry('US')).toBe(false);
    expect(isShippingCountry(null)).toBe(false);
    expect(isShippingCountry(undefined)).toBe(false);
  });
});
