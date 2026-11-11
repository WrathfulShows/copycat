import { describe, expect, it } from 'vitest';
import { CheckoutError, quoteBasket } from './pricing';

const tape = {
  productId: 'ext-injection-tape-pro',
  shadeId: '1',
  lengthInches: 18,
  quantity: 2,
};

const lash = {
  productId: 'lash-fairy-pro',
  curl: 'D Curl',
  quantity: 1,
};

describe('quoteBasket', () => {
  it('recomputes every price from the catalogue', () => {
    const quote = quoteBasket([tape, lash], 'IE');

    // €89.00 + €12.00 (18") = €101.00 each; €18.50 for the lash tray.
    expect(quote.lines[0].unitPrice).toBe(10_100);
    expect(quote.lines[0].lineTotal).toBe(20_200);
    expect(quote.lines[1].unitPrice).toBe(1_850);
    expect(quote.subtotal).toBe(22_050);
    expect(quote.shipping).toBe(0); // over the €150 threshold
    expect(quote.total).toBe(22_050);
    expect(quote.currency).toBe('EUR');
  });

  it('ignores prices claimed by the browser', () => {
    const quote = quoteBasket(
      [{ ...tape, quantity: 1, unitPrice: 1, lineTotal: 1, price: 1 }],
      'IE'
    );

    expect(quote.lines[0].unitPrice).toBe(10_100);
    expect(quote.total).toBe(10_100 + 750);
  });

  it('charges the Irish flat rate under the free-delivery threshold', () => {
    const quote = quoteBasket([lash], 'IE');
    expect(quote.subtotal).toBe(1_850);
    expect(quote.shipping).toBe(750);
    expect(quote.total).toBe(2_600);
  });

  it('charges the UK rate under the threshold', () => {
    const quote = quoteBasket([lash], 'UK');
    expect(quote.shipping).toBe(1_200);
    expect(quote.total).toBe(3_050);
  });

  it('makes delivery free above the threshold', () => {
    // Lash trays at €18.50: 9 trays = €166.50.
    const quote = quoteBasket([{ ...lash, quantity: 9 }], 'UK');
    expect(quote.subtotal).toBe(16_650);
    expect(quote.shipping).toBe(0);
  });

  it('keeps shade and length labels for the confirmation', () => {
    const quote = quoteBasket([tape], 'IE');
    expect(quote.lines[0].shadeName).toBe('#1');
    expect(quote.lines[0].lengthLabel).toBe('18"');
  });

  it('rejects an empty bag', () => {
    expect(() => quoteBasket([], 'IE')).toThrow(CheckoutError);
    expect(() => quoteBasket([], 'IE')).toThrow('Your bag is empty.');
  });

  it('rejects non-array input', () => {
    expect(() => quoteBasket(null, 'IE')).toThrow(CheckoutError);
    expect(() => quoteBasket({ items: [] }, 'IE')).toThrow(CheckoutError);
  });

  it('rejects unknown products', () => {
    expect(() =>
      quoteBasket([{ ...tape, productId: 'made-up-product' }], 'IE')
    ).toThrow('Unknown product');
  });

  it('rejects a shade the product does not sell', () => {
    expect(() => quoteBasket([{ ...tape, shadeId: 'ebony' }], 'IE')).toThrow(
      'Choose a valid shade'
    );
  });

  it('rejects a length the product does not sell', () => {
    expect(() => quoteBasket([{ ...tape, lengthInches: 30 }], 'IE')).toThrow(
      'Choose a valid length'
    );
  });

  it('requires a length when the product is sold by length', () => {
    expect(() => quoteBasket([{ ...tape, lengthInches: undefined }], 'IE')).toThrow(
      'Choose a valid length'
    );
  });

  it('requires a curl for lash trays', () => {
    expect(() => quoteBasket([{ ...lash, curl: undefined }], 'IE')).toThrow(
      'Choose a valid curl'
    );
  });

  it.each([0, -1, 1.5, 100, '2', null])('rejects quantity %s', (quantity) => {
    expect(() => quoteBasket([{ ...tape, quantity }], 'IE')).toThrow(
      'Invalid quantity'
    );
  });

  it('caps the number of lines in one order', () => {
    const lines = Array.from({ length: 51 }, () => ({ ...lash }));
    expect(() => quoteBasket(lines, 'IE')).toThrow('Too many lines');
  });
});
