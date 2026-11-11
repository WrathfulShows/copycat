// Copycat Hair Extensions & Eyelashes Catalog
// All prices in minor currency units (cents/pence) for Dojo payment processing

export type Department = 'extensions' | 'lashes';

export type ExtensionCategory =
  | 'injection-tapes'
  | 'prebonds'
  | 'genius-wefts'
  | 'sew-ins';

export type LashCategory =
  | 'fairy-lashes'
  | 'russian-lashes'
  | 'classic-lashes'
  | 'ezcurl-lashes';

export type CategoryId = ExtensionCategory | LashCategory;

export type LashCurl = 'C Curl' | 'D Curl';

export type ShadeId =
  | 'ebony'
  | 'raven'
  | 'chocolate-brown'
  | 'dark-brown'
  | 'warm-auburn'
  | 'honey-blonde'
  | 'champagne-blonde'
  | 'platinum'
  | 'balayage-caramel'
  | 'balayage-ash';

export interface Shade {
  id: ShadeId;
  name: string;
  hex: string;
  description: string;
  /** Real product photograph for this shade (white background, hanger shot). */
  image: string;
}

export type LengthInches = 16 | 18 | 20 | 22 | 24;

export interface LengthOption {
  inches: LengthInches;
  label: string;
  priceModifier: number; // minor units added to basePrice
}

export interface Category {
  id: CategoryId;
  department: Department;
  name: string;
  description: string;
  icon: string;
}

export interface ProductSpec {
  material: string;
  origin?: string;
  weight?: string;
  quantity?: string;
  application?: string;
  curl?: string;
  thickness?: string;
  lengths?: string;
  tray?: string;
}

export interface Product {
  id: string;
  department: Department;
  categoryId: CategoryId;
  name: string;
  tagline: string;
  description: string;
  basePrice: number; // minor currency units (e.g. 8900 = €89.00)
  currency: 'EUR' | 'GBP';
  availableShades?: ShadeId[];
  availableLengths?: LengthInches[];
  availableCurls?: LashCurl[];
  specs: ProductSpec;
  badge?: 'bestseller' | 'new' | 'professional' | 'trade-exclusive';
  featured?: boolean;
  imageAlt: string;
}

// ─── Shade Catalogue ────────────────────────────────────────────────────────

export const shades: Shade[] = [
  {
    id: 'ebony',
    name: 'Ebony #1',
    hex: '#110b08',
    description: 'Deepest jet black with cool undertones and brilliant shine',
    image: '/shades/c1.webp',
  },
  {
    id: 'raven',
    name: 'Raven #1B',
    hex: '#1f1610',
    description: 'Natural soft black with subtle warm sheen',
    image: '/shades/c1b.webp',
  },
  {
    id: 'dark-brown',
    name: 'Dark Brown #2',
    hex: '#2b1b12',
    description: 'Deep espresso brunette with multi-dimensional depth',
    image: '/shades/c2.webp',
  },
  {
    id: 'chocolate-brown',
    name: 'Chocolate Brown #4',
    hex: '#3d2518',
    description: 'Rich warm cocoa with mahogany highlights',
    image: '/shades/c4.webp',
  },
  {
    id: 'warm-auburn',
    name: 'Warm Auburn #33',
    hex: '#6e2b17',
    description: 'Vibrant copper chestnut with golden reflects',
    image: '/shades/c10.webp',
  },
  {
    id: 'honey-blonde',
    name: 'Honey Blonde #18',
    hex: '#a5825c',
    description: 'Warm golden wheat blonde with natural salon dimension',
    image: '/shades/p10-60.webp',
  },
  {
    id: 'champagne-blonde',
    name: 'Champagne Blonde #22',
    hex: '#ddc9a6',
    description: 'Neutral creamy beige blonde for luminous tone',
    image: '/shades/c60a.webp',
  },
  {
    id: 'platinum',
    name: 'Pure Platinum #60',
    hex: '#ddd2bd',
    description: 'Clean Scandinavian icy blonde without yellow undertones',
    image: '/shades/c60b.webp',
  },
  {
    id: 'balayage-caramel',
    name: 'Caramel Balayage',
    hex: '#a37b4e',
    description: 'Dark root melting gracefully into golden honey caramel tips',
    image: '/shades/p8-16.webp',
  },
  {
    id: 'balayage-ash',
    name: 'Smokey Brown Blend',
    hex: '#4a3a2c',
    description: 'Cool espresso root transitioning into a soft smoky brunette',
    image: '/shades/p4-8.webp',
  },
];

// ─── Length Options ──────────────────────────────────────────────────────────

export const lengthOptions: LengthOption[] = [
  { inches: 16, label: '16"', priceModifier: 0 },
  { inches: 18, label: '18"', priceModifier: 1200 },
  { inches: 20, label: '20"', priceModifier: 2400 },
  { inches: 22, label: '22"', priceModifier: 3600 },
  { inches: 24, label: '24"', priceModifier: 4800 },
];

export const lashCurls: LashCurl[] = ['C Curl', 'D Curl'];

// ─── Categories ──────────────────────────────────────────────────────────────

export const categories: Category[] = [
  // Hair Extensions
  {
    id: 'injection-tapes',
    department: 'extensions',
    name: 'Injection Tapes',
    description: 'Invisible injected polyurethane skin weft tapes for root-mimicking realism',
    icon: 'Layers',
  },
  {
    id: 'prebonds',
    department: 'extensions',
    name: 'Prebonds',
    description: 'Italian keratin pre-bonded tips for secure, long-lasting 360° individual movement',
    icon: 'Zap',
  },
  {
    id: 'genius-wefts',
    department: 'extensions',
    name: 'Genius Wefts',
    description: 'Ultra-thin 0.8mm seam cuttable anywhere without fraying, shedding, or return hair',
    icon: 'Minus',
  },
  {
    id: 'sew-ins',
    department: 'extensions',
    name: 'Sew Ins',
    description: 'Reinforced double-track sew-in hair wefts for beaded rows and voluminous installs',
    icon: 'Scissors',
  },

  // Eyelashes
  {
    id: 'fairy-lashes',
    department: 'lashes',
    name: 'Fairy Lashes',
    description: 'Spiked, textured wispy lashes in C & D curl for trending fairy & manga sets',
    icon: 'Sparkles',
  },
  {
    id: 'russian-lashes',
    department: 'lashes',
    name: 'Russian Lashes',
    description: 'Deep velvet multi-lash volume fans in C & D curl for dense, fluffy glamour',
    icon: 'Feather',
  },
  {
    id: 'classic-lashes',
    department: 'lashes',
    name: 'Classic Lashes',
    description: '1:1 individual single lash trays in C & D curl for timeless, clean definition',
    icon: 'Eye',
  },
  {
    id: 'ezcurl-lashes',
    department: 'lashes',
    name: 'Ezcurl Lashes',
    description: 'Easy-fan rapid blooming lashes in C & D curl with magnetic anti-split roots',
    icon: 'RotateCw',
  },
];

// ─── Product Database ────────────────────────────────────────────────────────

export const products: Product[] = [
  // =========================================================================
  // HAIR EXTENSIONS
  // =========================================================================

  // 1. Injection Tapes
  {
    id: 'ext-injection-tape-pro',
    department: 'extensions',
    categoryId: 'injection-tapes',
    name: 'Signature Injection Tape-In Extensions',
    tagline: 'The invisible scalp-sprouting revolution.',
    description:
      'Engineered with advanced polyurethane injection technology where every strand is individually injected into the flexible tape base. Mimics natural scalp hair growth seamlessly, making it virtually undetectable even with hair tied high. Double drawn 100% Remy human hair with intact cuticles.',
    basePrice: 8900, // €89.00
    currency: 'EUR',
    availableShades: [
      'ebony',
      'raven',
      'dark-brown',
      'chocolate-brown',
      'honey-blonde',
      'champagne-blonde',
      'platinum',
      'balayage-caramel',
      'balayage-ash',
    ],
    availableLengths: [16, 18, 20, 22, 24],
    specs: {
      material: '100% Cuticle-Aligned Double Drawn Remy Human Hair',
      origin: 'European Virgin Source',
      weight: '50g per pack',
      quantity: '20 pieces (10 sandwiches)',
      application: 'Medical-grade hypoallergenic adhesive tabs (6–8 week salon wear)',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Signature Injection Tape-In Extensions',
  },
  {
    id: 'ext-injection-tape-slim',
    department: 'extensions',
    categoryId: 'injection-tapes',
    name: 'Micro-Slim Injection Tape Hair',
    tagline: 'Featherweight crown and temple filler.',
    description:
      'Half-width injected tapes designed specifically for delicate hairline, crown, and temple areas where standard tapes show. Provides discreet volume without adding bulk or scalp tension.',
    basePrice: 7900,
    currency: 'EUR',
    availableShades: ['ebony', 'raven', 'chocolate-brown', 'honey-blonde', 'champagne-blonde', 'platinum'],
    availableLengths: [16, 18, 20],
    specs: {
      material: '100% Double Drawn Remy Hair',
      weight: '30g per pack',
      quantity: '20 micro pieces (10 sandwiches)',
      application: 'Ultra-thin injected bond for fine hair',
    },
    badge: 'professional',
    imageAlt: 'Micro-Slim Injection Tape Hair',
  },

  // 2. Prebonds
  {
    id: 'ext-prebonds-italian-keratin',
    department: 'extensions',
    categoryId: 'prebonds',
    name: 'Italian Keratin Flat-Tip Prebonds',
    tagline: 'Maximum 360° rotation and endurance.',
    description:
      'High-grade pure Italian keratin fusion bonds crafted to mold cleanly around natural hair. Won\'t turn brittle or white under salon heat, offering 3 to 5 months of seamless wear. Flat-tip design lies flush against the scalp for total comfort.',
    basePrice: 7900, // €79.00
    currency: 'EUR',
    availableShades: [
      'ebony',
      'raven',
      'dark-brown',
      'chocolate-brown',
      'warm-auburn',
      'honey-blonde',
      'champagne-blonde',
      'platinum',
      'balayage-caramel',
    ],
    availableLengths: [16, 18, 20, 22, 24],
    specs: {
      material: '100% Remy Human Hair (Cuticle Intact)',
      weight: '50g (1g per strand)',
      quantity: '50 individual bonded tips',
      application: 'Hot fusion / ultrasonic cold fusion',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Italian Keratin Flat-Tip Prebonds',
  },
  {
    id: 'ext-prebonds-nano-tip',
    department: 'extensions',
    categoryId: 'prebonds',
    name: 'Prebonded U-Tip Fusion Extensions',
    tagline: 'Precision curve for effortless rolling.',
    description:
      'Curved U-shaped keratin tips designed for rapid salon application. Allows stylist to roll the keratin bond into a tiny rice-grain sized fusion point for effortless concealment in fine hair.',
    basePrice: 7500,
    currency: 'EUR',
    availableShades: ['ebony', 'raven', 'dark-brown', 'chocolate-brown', 'champagne-blonde', 'platinum'],
    availableLengths: [18, 20, 22],
    specs: {
      material: '100% Remy Human Hair',
      weight: '50g (0.8g per strand)',
      quantity: '60 bonded strands',
      application: 'Heat clamp fusion',
    },
    badge: 'trade-exclusive',
    imageAlt: 'Prebonded U-Tip Fusion Extensions',
  },

  // 3. Genius Wefts
  {
    id: 'ext-genius-weft-pro',
    department: 'extensions',
    categoryId: 'genius-wefts',
    name: 'Ultra-Flat Seamless Genius Weft',
    tagline: 'Cut anywhere. Zero shedding. Zero return hair.',
    description:
      'The modern evolution of hair wefts. Combines the ultra-thin, scalp-hugging profile of hand-tied wefts with the durability of machine wefts. Can be cut anywhere along the track without unravelling or shedding. No "mustache" return hair to irritate the client\'s scalp.',
    basePrice: 13500, // €135.00
    currency: 'EUR',
    availableShades: [
      'ebony',
      'raven',
      'dark-brown',
      'chocolate-brown',
      'honey-blonde',
      'champagne-blonde',
      'platinum',
      'balayage-caramel',
      'balayage-ash',
    ],
    availableLengths: [16, 18, 20, 22, 24],
    specs: {
      material: '100% Double Drawn European Remy Hair',
      weight: '100g per weft pack',
      quantity: '1 continuous 36" micro-seam weft',
      application: 'Beaded row, braided track, or sew-in installation',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Ultra-Flat Seamless Genius Weft',
  },
  {
    id: 'ext-genius-weft-heavy',
    department: 'extensions',
    categoryId: 'genius-wefts',
    name: 'Genius Weft Double-Density Edition',
    tagline: 'Maximum weight on the thinnest micro-track.',
    description:
      '150 grams of thick double drawn hair compressed onto an ultra-slim 0.8mm silicone-reinforced track. Ideal for creating dramatic transformations on thick hair with fewer track rows.',
    basePrice: 17500,
    currency: 'EUR',
    availableShades: ['ebony', 'dark-brown', 'honey-blonde', 'champagne-blonde', 'platinum'],
    availableLengths: [20, 22, 24],
    specs: {
      material: 'Double Drawn Virgin Grade Remy Hair',
      weight: '150g mega weft',
      quantity: '1 heavy-density weft',
      application: 'Multi-bead track install',
    },
    badge: 'new',
    imageAlt: 'Genius Weft Double-Density Edition',
  },

  // 4. Sew Ins
  {
    id: 'ext-sew-in-classic',
    department: 'extensions',
    categoryId: 'sew-ins',
    name: 'Classic Machine Sew-In Weft',
    tagline: 'Heavy-duty volume for professional braided rows.',
    description:
      'Traditional triple-stitched machine weft engineered for strength, longevity, and high density. Built to withstand daily brushing, heat styling, and salon color work without shedding. The gold standard for classic sew-in weaves and beaded row methods.',
    basePrice: 11500, // €115.00
    currency: 'EUR',
    availableShades: [
      'ebony',
      'raven',
      'dark-brown',
      'chocolate-brown',
      'warm-auburn',
      'honey-blonde',
      'champagne-blonde',
      'platinum',
      'balayage-ash',
    ],
    availableLengths: [16, 18, 20, 22, 24],
    specs: {
      material: '100% Premium Remy Human Hair',
      weight: '120g salon pack',
      quantity: '1 continuous reinforced weft track',
      application: 'Braided sew-in, Hollywood weave, or beaded row',
    },
    badge: 'professional',
    featured: true,
    imageAlt: 'Classic Machine Sew-In Weft',
  },
  {
    id: 'ext-sew-in-hand-tied',
    department: 'extensions',
    categoryId: 'sew-ins',
    name: 'Artisan Hand-Tied Sew-In Wefts',
    tagline: 'Delicate craftsmanship for ultra-gentle layering.',
    description:
      'Hand-crafted individual wefts bundled for stacking. Extremely pliable and delicate on sensitive scalps. Stacks seamlessly up to 4 wefts per beaded row without tension.',
    basePrice: 14500,
    currency: 'EUR',
    availableShades: ['ebony', 'chocolate-brown', 'honey-blonde', 'champagne-blonde', 'platinum', 'balayage-caramel'],
    availableLengths: [18, 20, 22],
    specs: {
      material: '100% Pure Virgin Human Hair',
      weight: '100g bundle (8 x 12.5g wefts)',
      quantity: '8 pre-cut hand-tied wefts',
      application: 'Hand-tied row sew-in (do not cut tracks)',
    },
    badge: 'trade-exclusive',
    imageAlt: 'Artisan Hand-Tied Sew-In Wefts',
  },

  // =========================================================================
  // EYELASH PRODUCTS (Each available in C Curl and D Curl)
  // =========================================================================

  // 1. Fairy Lashes
  {
    id: 'lash-fairy-pro',
    department: 'lashes',
    categoryId: 'fairy-lashes',
    name: 'Pro Fairy Wispy Lashes',
    tagline: 'Multi-length spikes for fairy & manga styling.',
    description:
      'Spiked, textured wispy lashes engineered with staggered length geometry for the viral fairy, manga, and wet-look salon sets. Feather-light Korean PBT synthetic silk gives multi-dimensional texture without weighing down delicate natural lashes. Available in precision C and D curls.',
    basePrice: 1850, // €18.50
    currency: 'EUR',
    availableCurls: ['C Curl', 'D Curl'],
    specs: {
      curl: 'C Curl (natural lift) & D Curl (dramatic volume) available',
      thickness: '0.07mm ultra-fine spikes with 0.05mm base lashes',
      lengths: '8mm to 15mm multi-length mixed salon tray',
      material: 'Cruelty-Free Korean PBT Synthetic Silk',
      tray: '16 foil-back lines (zero residue on lash tile)',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Pro Fairy Wispy Lashes (C & D Curl)',
  },
  {
    id: 'lash-fairy-matte-black',
    department: 'lashes',
    categoryId: 'fairy-lashes',
    name: 'Velvet Fairy Wispy Tray',
    tagline: 'Ultra-matte deep pitch finish.',
    description:
      'Engineered with an ultra-matte, non-reflective velvety black pigment. Designed for lash artists creating textured, layered sets with pronounced spike focal points. Holds true curl shape even in high humidity.',
    basePrice: 1950,
    currency: 'EUR',
    availableCurls: ['C Curl', 'D Curl'],
    specs: {
      curl: 'C & D Curl heat-treated curvature',
      thickness: '0.07mm wispy spikes',
      lengths: 'Mixed tray: 9mm, 11mm, 13mm, 15mm spikes',
      material: 'Deep Pitch Velvet PBT',
      tray: '16 lines with silver foil backing',
    },
    badge: 'new',
    imageAlt: 'Velvet Fairy Wispy Tray',
  },

  // 2. Russian Lashes
  {
    id: 'lash-russian-volume',
    department: 'lashes',
    categoryId: 'russian-lashes',
    name: 'Luxury Russian Volume Lashes',
    tagline: 'Feather-light fans from 3D to 8D density.',
    description:
      'Dense, velvety, pitch-black Russian volume lash trays engineered for handmade fanning and pinching techniques. Ultra-fine micro-fibers allow up to 8D fans while remaining completely weightless on the natural lash. Deep true black with no blue or green undertones.',
    basePrice: 2100, // €21.00
    currency: 'EUR',
    availableCurls: ['C Curl', 'D Curl'],
    specs: {
      curl: 'C Curl (classic sweep) & D Curl (intense eye-opening)',
      thickness: '0.03mm / 0.05mm ultra-fine volume grade',
      lengths: 'Mixed 8mm–15mm tray (16 lines)',
      material: 'Micro-Pore Synthetic PBT Silk',
      tray: 'Low-tack 2mm orange strip for clean fan pickup',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Luxury Russian Volume Lashes (C & D Curl)',
  },
  {
    id: 'lash-russian-mega',
    department: 'lashes',
    categoryId: 'russian-lashes',
    name: 'Mega Volume Russian Lash Tray',
    tagline: '0.03mm featherweight for 10D+ blackout glam.',
    description:
      'The ultimate lash for clients demanding maximum drama and dark lash-line coverage. Ultra-pliable 0.03mm fibers fan out like butter with zero resistance and hold firm in both C and D curls.',
    basePrice: 2250,
    currency: 'EUR',
    availableCurls: ['C Curl', 'D Curl'],
    specs: {
      curl: 'C & D Curl precision retention',
      thickness: '0.03mm featherweight',
      lengths: 'Single length trays: 10mm, 12mm, 14mm, 16mm available',
      material: 'High-Density Dark Matte PBT',
      tray: '16 rows foil peel backing',
    },
    badge: 'professional',
    imageAlt: 'Mega Volume Russian Lash Tray',
  },

  // 3. Classic Lashes
  {
    id: 'lash-classic-individual',
    department: 'lashes',
    categoryId: 'classic-lashes',
    name: 'Signature Classic 1:1 Lashes',
    tagline: 'Timeless mascara-effect individual extension.',
    description:
      'Crisp, clean single-strand classic lashes for the 1:1 application technique. Tapered at the top 1/3 of the lash to emulate natural human lash anatomy with rich glossy depth. Strong, consistent curl retention in C and D curl options.',
    basePrice: 1650, // €16.50
    currency: 'EUR',
    availableCurls: ['C Curl', 'D Curl'],
    specs: {
      curl: 'C Curl (natural soft curve) & D Curl (dramatic open-eye)',
      thickness: '0.15mm natural lash diameter',
      lengths: '8mm to 15mm mixed length tray',
      material: 'Laser-Cut Korean Synthetic Silk',
      tray: '16 lines, easy-peel adhesive strip',
    },
    badge: 'professional',
    featured: true,
    imageAlt: 'Signature Classic 1:1 Lashes (C & D Curl)',
  },
  {
    id: 'lash-classic-flat',
    department: 'lashes',
    categoryId: 'classic-lashes',
    name: 'Cashmere Flat Split-Tip Classic Lashes',
    tagline: 'Oval base with split tips for double the volume.',
    description:
      'Innovative flat ellipse base hugs the natural lash with superior retention while weighing half as much as a standard round lash. Split-tip technology produces an illusion of increased density with a cashmere-soft touch.',
    basePrice: 1850,
    currency: 'EUR',
    availableCurls: ['C Curl', 'D Curl'],
    specs: {
      curl: 'C & D Curl long-lasting heat lock',
      thickness: '0.15mm weight (feels like 0.07mm)',
      lengths: '8mm–14mm mixed tray',
      material: 'Cashmere-Soft Ellipse PBT',
      tray: '16 rows on foil strip',
    },
    badge: 'new',
    imageAlt: 'Cashmere Flat Split-Tip Classic Lashes',
  },

  // 4. Ezcurl Lashes
  {
    id: 'lash-ezcurl-fast-fan',
    department: 'lashes',
    categoryId: 'ezcurl-lashes',
    name: 'Ezcurl Rapid Auto-Blooming Lashes',
    tagline: 'Perfect blooming fans in seconds. Zero splitting.',
    description:
      'Revolutionary rapid-fan technology with a magnetic micro-adhesive root that locks the base together the moment you pick up the lashes. Stylists create symmetrical 3D to 6D fans effortlessly in half the normal appointment time. Guaranteed curl hold in C Curl and D Curl.',
    basePrice: 1950, // €19.50
    currency: 'EUR',
    availableCurls: ['C Curl', 'D Curl'],
    specs: {
      curl: 'C Curl & D Curl heat-sealed curvature',
      thickness: '0.05mm / 0.07mm rapid fanning',
      lengths: '8mm to 15mm mixed tray (16 lines)',
      material: 'Memory-Flex Korean PBT Silk',
      tray: 'Double-row sticky root strip prevents root split',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Ezcurl Rapid Auto-Blooming Lashes (C & D Curl)',
  },
  {
    id: 'lash-ezcurl-express',
    department: 'lashes',
    categoryId: 'ezcurl-lashes',
    name: 'Ezcurl Speed-Lash Salon Tray',
    tagline: 'High-speed salon turnover with flawless geometry.',
    description:
      'Designed specifically for high-volume commercial salons. Cuts Russian volume appointment times by up to 45 minutes while delivering dense, fluffy, uniform results. Available in both open-eye C Curl and dramatic D Curl.',
    basePrice: 2050,
    currency: 'EUR',
    availableCurls: ['C Curl', 'D Curl'],
    specs: {
      curl: 'C & D Curl permanent autoclave cure',
      thickness: '0.07mm volume grade',
      lengths: '8mm–14mm mixed tray (16 lines)',
      material: 'Matte-Black Auto-Fan PBT',
      tray: 'Foil-backed anti-static strip',
    },
    badge: 'professional',
    imageAlt: 'Ezcurl Speed-Lash Salon Tray',
  },
];

// ─── Imagery ────────────────────────────────────────────────────────────────

/** The full-palette image shown as the second gallery item on hair products. */
export const PALETTE_IMAGE = '/shades/palette.svg';

/** Illustrative tray art for lash products until real photography exists. */
export const LASH_ART: Record<LashCategory, string> = {
  'fairy-lashes': '/lashes/fairy.svg',
  'russian-lashes': '/lashes/russian.svg',
  'classic-lashes': '/lashes/classic.svg',
  'ezcurl-lashes': '/lashes/ezcurl.svg',
};

const FALLBACK_HAIR_IMAGE = '/shades/c2.webp';

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Stable URL segment for a product. Derived from the name, so keep names stable. */
export function productSlug(product: Product): string {
  return slugify(product.name);
}

/** Primary image for a product, honouring the selected shade when there is one. */
export function productImage(product: Product, shadeId?: ShadeId | null): string {
  if (product.department === 'lashes') {
    return LASH_ART[product.categoryId as LashCategory] ?? LASH_ART['classic-lashes'];
  }
  const id = shadeId ?? product.availableShades?.[0];
  return (id && getShadeById(id)?.image) || FALLBACK_HAIR_IMAGE;
}

/** Canonical, shareable product URL. */
export function productHref(product: Product): string {
  return `/catalog/${product.categoryId}/${productSlug(product)}`;
}

/**
 * Default shade for a product's first render. Offset by catalogue position so a
 * grid does not show the same reference photo on every card.
 */
export function defaultShadeFor(product: Product): ShadeId | null {
  const ids = product.availableShades ?? [];
  if (ids.length === 0) return null;
  const index = products.findIndex((p) => p.id === product.id);
  return ids[Math.max(index, 0) % ids.length];
}

export function getProductBySlug(categoryId: CategoryId, slug: string): Product | undefined {
  return products.find((p) => p.categoryId === categoryId && productSlug(p) === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.id === slug);
}

// ─── Helpers ────────────────────────────────────────────────────────────────

export function formatPrice(minorUnits: number, currency: 'EUR' | 'GBP' = 'EUR'): string {
  return new Intl.NumberFormat(currency === 'EUR' ? 'en-IE' : 'en-GB', {
    style: 'currency',
    currency,
  }).format(minorUnits / 100);
}

export function getPriceForLength(product: Product, length: LengthInches): number {
  const opt = lengthOptions.find((l) => l.inches === length);
  return product.basePrice + (opt?.priceModifier ?? 0);
}

export function getShadeById(id: ShadeId): Shade | undefined {
  return shades.find((s) => s.id === id);
}

export function getCategoryById(id: CategoryId): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getProductsByDepartment(department: Department): Product[] {
  return products.filter((p) => p.department === department);
}
