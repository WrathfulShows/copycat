import {
  products,
  getPriceForLength,
  getShadeById,
  type LengthInches,
  type LashCurl,
  type ShadeId,
} from '@/data/products';
import { CURRENCY, shippingFor, type ShippingCountry } from './config';

/** A line as sent by the browser. Only ids and quantities are trusted. */
export interface QuoteLineInput {
  productId: unknown;
  shadeId?: unknown;
  lengthInches?: unknown;
  curl?: unknown;
  quantity: unknown;
}

export interface QuoteLine {
  productId: string;
  name: string;
  shadeId: ShadeId | null;
  shadeName: string | null;
  lengthInches: LengthInches | null;
  lengthLabel: string | null;
  curl: LashCurl | null;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Quote {
  lines: QuoteLine[];
  subtotal: number;
  shipping: number;
  total: number;
  currency: typeof CURRENCY;
  country: ShippingCountry;
}

export class CheckoutError extends Error {
  status: number;
  code: string;

  constructor(message: string, code: string, status = 400) {
    super(message);
    this.name = 'CheckoutError';
    this.code = code;
    this.status = status;
  }
}

const MAX_QUANTITY = 99;

/**
 * Recompute a basket from the catalogue. Every price comes from products.ts;
 * anything the browser claimed about money is ignored.
 */
export function quoteBasket(input: unknown, country: ShippingCountry): Quote {
  if (!Array.isArray(input) || input.length === 0) {
    throw new CheckoutError('Your bag is empty.', 'empty_bag');
  }
  if (input.length > 50) {
    throw new CheckoutError('Too many lines in one order.', 'too_many_lines');
  }

  const lines: QuoteLine[] = input.map((raw, index) => {
    if (!raw || typeof raw !== 'object') {
      throw new CheckoutError(`Invalid line ${index + 1}.`, 'invalid_line');
    }
    return quoteLine(raw as QuoteLineInput, index);
  });

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const shipping = shippingFor(country, subtotal);

  return {
    lines,
    subtotal,
    shipping,
    total: subtotal + shipping,
    currency: CURRENCY,
    country,
  };
}

function quoteLine(input: QuoteLineInput, index: number): QuoteLine {
  const label = `line ${index + 1}`;
  const productId = typeof input.productId === 'string' ? input.productId : null;
  const product = productId ? products.find((p) => p.id === productId) : undefined;

  if (!product) {
    throw new CheckoutError(`Unknown product on ${label}.`, 'unknown_product');
  }

  const quantity = input.quantity;
  if (
    typeof quantity !== 'number' ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > MAX_QUANTITY
  ) {
    throw new CheckoutError(`Invalid quantity on ${label}.`, 'invalid_quantity');
  }

  if (product.currency !== CURRENCY) {
    throw new CheckoutError(
      `${product.name} is not priced in ${CURRENCY}.`,
      'unsupported_currency'
    );
  }

  // Shade: must be one the product actually sells.
  let shadeId: ShadeId | null = null;
  if (product.availableShades?.length) {
    const requested = input.shadeId;
    if (typeof requested === 'string' && product.availableShades.includes(requested as ShadeId)) {
      shadeId = requested as ShadeId;
    } else {
      throw new CheckoutError(`Choose a valid shade for ${product.name}.`, 'invalid_shade');
    }
  }

  // Length: must be one the product actually sells.
  let lengthInches: LengthInches | null = null;
  if (product.availableLengths?.length) {
    const requested = input.lengthInches;
    if (
      typeof requested === 'number' &&
      product.availableLengths.includes(requested as LengthInches)
    ) {
      lengthInches = requested as LengthInches;
    } else {
      throw new CheckoutError(`Choose a valid length for ${product.name}.`, 'invalid_length');
    }
  }

  // Curl: lashes only.
  let curl: LashCurl | null = null;
  if (product.availableCurls?.length) {
    const requested = input.curl;
    if (typeof requested === 'string' && product.availableCurls.includes(requested as LashCurl)) {
      curl = requested as LashCurl;
    } else {
      throw new CheckoutError(`Choose a valid curl for ${product.name}.`, 'invalid_curl');
    }
  }

  const unitPrice = lengthInches
    ? getPriceForLength(product, lengthInches)
    : product.basePrice;

  const shade = shadeId ? getShadeById(shadeId) : undefined;

  return {
    productId: product.id,
    name: product.name,
    shadeId,
    shadeName: shade?.name ?? null,
    lengthInches,
    lengthLabel: lengthInches ? `${lengthInches}"` : null,
    curl,
    quantity,
    unitPrice,
    lineTotal: unitPrice * quantity,
  };
}
