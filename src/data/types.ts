/**
 * Product data types shared across catalog and cart.
 * @catalog and @checkout agents build on top of these.
 */

export type ExtensionMethod =
  | 'tape-in'
  | 'weft'
  | 'micro-ring'
  | 'clip-in'
  | 'pre-bonded';

export type HairTexture = 'straight' | 'wavy' | 'curly';
export type HairGrade = 'standard' | 'premium' | 'luxury';

export interface ColourVariant {
  id: string;
  name: string;
  /** hex swatch colour */
  swatch: string;
  /**
   * Relative availability: 'in_stock' | 'low_stock' | 'out_of_stock'
   */
  stock: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export interface LengthVariant {
  id: string;
  /** Length in inches */
  inches: number;
  /** Weight in grams */
  grams: number;
  price: number;
  /** Pack quantity (e.g. 20 pieces per pack for tape-in) */
  packQty: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  method: ExtensionMethod;
  grade: HairGrade;
  texture: HairTexture;
  description: string;
  /** Markdown long description */
  longDescription?: string;
  /** Array of image URLs — first is primary */
  images: string[];
  colours: ColourVariant[];
  lengths: LengthVariant[];
  /** Tags for filtering */
  tags: string[];
  featured?: boolean;
  newArrival?: boolean;
  createdAt: string;
}

/** Cart line item */
export interface CartItem {
  productId: string;
  productName: string;
  productSlug: string;
  image: string;
  method: ExtensionMethod;
  colourId: string;
  colourName: string;
  lengthId: string;
  lengthInches: number;
  packQty: number;
  unitPrice: number;
  quantity: number;
}

/** Computed cart totals */
export interface CartTotals {
  subtotal: number;
  deliveryThreshold: number;
  deliveryCharge: number;
  total: number;
  itemCount: number;
  qualifiesForFreeDelivery: boolean;
}
