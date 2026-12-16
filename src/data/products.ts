// Copycat Hair Extensions & Eyelashes Catalog
// All prices in minor currency units (cents/pence) for Dojo payment processing

export type Department = 'extensions' | 'lashes' | 'accessories';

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

export type SupplyCategory = 'hair-tools' | 'nano-rings' | 'lash-tools';

export type CategoryId = ExtensionCategory | LashCategory | SupplyCategory;

export type LashCurl = 'C Curl' | 'D Curl';

export type ShadeId =
  | '1'
  | '1b'
  | '2'
  | '4'
  | '10'
  | '10-60'
  | '60a'
  | '60b'
  | '8-16'
  | '4-8'
  | '6'
  | '6-24'
  | '18-18s'
  | 'copper';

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
  material?: string;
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
  /** Primary image for products without shades (lashes and salon supplies). */
  image?: string;
  /** Extra photographs shown in the product gallery, after the primary image. */
  gallery?: string[];
  imageAlt: string;
}

// ─── Shade Catalogue ────────────────────────────────────────────────────────

export const shades: Shade[] = [
  {
    id: '1',
    name: '#1',
    hex: '#110b08',
    description: 'Deepest jet black with cool undertones and brilliant shine',
    image: '/shades/c1.webp',
  },
  {
    id: '1b',
    name: '#1b',
    hex: '#1f1610',
    description: 'Natural soft black with a subtle warm sheen',
    image: '/shades/c1b.webp',
  },
  {
    id: '2',
    name: '#2',
    hex: '#2b1b12',
    description: 'Deep espresso brunette with multi-dimensional depth',
    image: '/shades/c2.webp',
  },
  {
    id: '4',
    name: '#4',
    hex: '#3d2518',
    description: 'Rich warm cocoa with mahogany highlights',
    image: '/shades/c4.webp',
  },
  {
    id: '4-8',
    name: '#4-8',
    hex: '#4a3a2c',
    description: 'Cool espresso root transitioning into a soft smoky brunette',
    image: '/shades/p4-8.webp',
  },
  {
    id: '6',
    name: '#6',
    hex: '#5c4535',
    description: 'Warm medium chestnut brown with natural golden depth',
    image: '/shades/c6.webp',
  },
  {
    id: '6-24',
    name: '#6-24',
    hex: '#8b735e',
    description: 'Deep brown root transitioning into soft honey brown lengths',
    image: '/shades/p6-24.webp',
  },
  {
    id: '8-16',
    name: '#8-16',
    hex: '#a37b4e',
    description: 'Dark root melting into golden honey tips',
    image: '/shades/p8-16.webp',
  },
  {
    id: '10',
    name: '#10',
    hex: '#6e2b17',
    description: 'Vibrant copper chestnut with golden reflects',
    image: '/shades/c10.webp',
  },
  {
    id: 'copper',
    name: '#copper',
    hex: '#a07457',
    description: 'Rich copper with warm amber reflects',
    image: '/shades/cc-copper.webp',
  },
  {
    id: '10-60',
    name: '#10-60',
    hex: '#a5825c',
    description: 'Warm golden wheat blonde with natural dimension',
    image: '/shades/p10-60.webp',
  },
  {
    id: '18-18s',
    name: '#18-18s',
    hex: '#ad927a',
    description: 'Cool ash-blonde root melting into soft beige ends',
    image: '/shades/p18-18s.webp',
  },
  {
    id: '60a',
    name: '#60a',
    hex: '#ddc9a6',
    description: 'Neutral creamy beige blonde for a luminous tone',
    image: '/shades/c60a.webp',
  },
  {
    id: '60b',
    name: '#60b',
    hex: '#ddd2bd',
    description: 'Clean icy blonde without yellow undertones',
    image: '/shades/c60b.webp',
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

  // Salon Tools & Supplies
  {
    id: 'hair-tools',
    department: 'accessories',
    name: 'Hair Tools & Supplies',
    description: 'Professional tools, adhesives, tapes and removers for extension installs and removals',
    icon: 'Wrench',
  },
  {
    id: 'nano-rings',
    department: 'accessories',
    name: 'Nano Rings & Micro Beads',
    description: 'Preloaded nano rings and silicone-lined micro rings in salon colour ranges',
    icon: 'CircleDot',
  },
  {
    id: 'lash-tools',
    department: 'accessories',
    name: 'Lash Tools & Supplies',
    description: 'Lash adhesives, removers, bonders, tweezers and salon consumables',
    icon: 'Brush',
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
      '1',
      '1b',
      '2',
      '4',
      '10-60',
      '60a',
      '60b',
      '8-16',
      '4-8',
      '6', '6-24', '18-18s', 'copper',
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
    gallery: ['/products/inj-tap.webp', '/products/inj-tape-2.webp'],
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
    availableShades: ['1', '1b', '4', '10-60', '60a', '60b',
      '6', '6-24', '18-18s', 'copper',
    ],
    availableLengths: [16, 18, 20],
    specs: {
      material: '100% Double Drawn Remy Hair',
      weight: '30g per pack',
      quantity: '20 micro pieces (10 sandwiches)',
      application: 'Ultra-thin injected bond for fine hair',
    },
    badge: 'professional',
    gallery: ['/products/inj-tape-2.webp'],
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
      '1',
      '1b',
      '2',
      '4',
      '10',
      '10-60',
      '60a',
      '60b',
      '8-16',
      '6', '6-24', '18-18s', 'copper',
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
    gallery: ['/products/flattip-prod.webp', '/products/flat-tip-2.webp'],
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
    availableShades: ['1', '1b', '2', '4', '60a', '60b',
      '6', '6-24', '18-18s', 'copper',
    ],
    availableLengths: [18, 20, 22],
    specs: {
      material: '100% Remy Human Hair',
      weight: '50g (0.8g per strand)',
      quantity: '60 bonded strands',
      application: 'Heat clamp fusion',
    },
    badge: 'trade-exclusive',
    gallery: ['/products/nanos.webp', '/products/nano-2.webp'],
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
      '1',
      '1b',
      '2',
      '4',
      '10-60',
      '60a',
      '60b',
      '8-16',
      '4-8',
      '6', '6-24', '18-18s', 'copper',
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
    gallery: ['/products/genius-1.webp', '/products/genius-2.webp'],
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
    availableShades: ['1', '2', '10-60', '60a', '60b',
      '6', '6-24', '18-18s', 'copper',
    ],
    availableLengths: [20, 22, 24],
    specs: {
      material: 'Double Drawn Virgin Grade Remy Hair',
      weight: '150g mega weft',
      quantity: '1 heavy-density weft',
      application: 'Multi-bead track install',
    },
    badge: 'new',
    gallery: ['/products/genius-2.webp'],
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
      '1',
      '1b',
      '2',
      '4',
      '10',
      '10-60',
      '60a',
      '60b',
      '4-8',
      '6', '6-24', '18-18s', 'copper',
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
    availableShades: ['1', '4', '10-60', '60a', '60b', '8-16',
      '6', '6-24', '18-18s', 'copper',
    ],
    availableLengths: [18, 20, 22],
    specs: {
      material: '100% Pure Virgin Human Hair',
      weight: '100g bundle (8 x 12.5g wefts)',
      quantity: '8 pre-cut hand-tied wefts',
      application: 'Hand-tied row sew-in (do not cut tracks)',
    },
    badge: 'trade-exclusive',
    gallery: ['/products/butterfly-weft-1.webp', '/products/butterfly-weft-2.webp'],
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
    name: 'CopyCat Pro Fairy Wispy Lashes',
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
    image: '/products/c-fairy.webp',
    imageAlt: 'Pro Fairy Wispy Lashes (C & D Curl)',
  },
  {
    id: 'lash-fairy-matte-black',
    department: 'lashes',
    categoryId: 'fairy-lashes',
    name: 'CopyCat Velvet Fairy Wispy Tray',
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
    image: '/products/c-fairy-2.webp',
    imageAlt: 'Velvet Fairy Wispy Tray',
  },

  // 2. Russian Lashes
  {
    id: 'lash-russian-volume',
    department: 'lashes',
    categoryId: 'russian-lashes',
    name: 'CopyCat Luxury Russian Volume Lashes',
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
    image: '/products/c-russian.webp',
    imageAlt: 'Luxury Russian Volume Lashes (C & D Curl)',
  },
  {
    id: 'lash-russian-mega',
    department: 'lashes',
    categoryId: 'russian-lashes',
    name: 'CopyCat Mega Volume Russian Lash Tray',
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
    image: '/products/c-russian-2.webp',
    imageAlt: 'Mega Volume Russian Lash Tray',
  },

  // 3. Classic Lashes
  {
    id: 'lash-classic-individual',
    department: 'lashes',
    categoryId: 'classic-lashes',
    name: 'CopyCat Signature Classic 1:1 Lashes',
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
    image: '/products/c-classic.webp',
    imageAlt: 'Signature Classic 1:1 Lashes (C & D Curl)',
  },
  {
    id: 'lash-classic-flat',
    department: 'lashes',
    categoryId: 'classic-lashes',
    name: 'CopyCat Cashmere Flat Split-Tip Classic Lashes',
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
    image: '/products/c-classic-2.webp',
    imageAlt: 'Cashmere Flat Split-Tip Classic Lashes',
  },

  // 4. Ezcurl Lashes
  {
    id: 'lash-ezcurl-fast-fan',
    department: 'lashes',
    categoryId: 'ezcurl-lashes',
    name: 'CopyCat Ezcurl Rapid Auto-Blooming Lashes',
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
    image: '/products/c-ezfan.webp',
    imageAlt: 'Ezcurl Rapid Auto-Blooming Lashes (C & D Curl)',
  },
  {
    id: 'lash-ezcurl-express',
    department: 'lashes',
    categoryId: 'ezcurl-lashes',
    name: 'CopyCat Ezcurl Speed-Lash Salon Tray',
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
    image: '/products/c-ezfan-2.webp',
    imageAlt: 'Ezcurl Speed-Lash Salon Tray',
  },
  // =========================================================================
  // SALON TOOLS & SUPPLIES
  // =========================================================================

  // Hair Tools & Supplies
  {
    id: 'acc-retipping-powder',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Retipping Keratin Powder',
    tagline: 'Hot-fusion keratin powder for tip building and repairs.',
    description:
      'Fine-milled keratin powder that melts cleanly under the heat connector to build new tips or repair worn bonds. Forms a smooth, strong bond that grips natural hair without brittleness.',
    basePrice: 1450,
    currency: 'EUR',
    specs: {
      quantity: '1 tin',
      application: 'Hot fusion / tip retipping',
      material: 'Keratin polymer powder',
    },
    image: '/products/retipping-powder.webp',
    imageAlt: 'CopyCat Retipping Keratin Powder tin',
  },
  {
    id: 'acc-bond-breaker-pliers',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Bond Breaker Pliers',
    tagline: 'Crush and break keratin bonds safely.',
    description:
      'Comfort-grip pliers designed to crack keratin bonds without pulling or cutting the natural hair. The rounded jaws apply even pressure for a clean, controlled release.',
    basePrice: 2400,
    currency: 'EUR',
    specs: {
      quantity: '1 pair',
      material: 'Stainless steel with soft grip',
      application: 'Keratin bond removal',
    },
    image: '/products/bond-breaker-pliers.webp',
    imageAlt: 'CopyCat Bond Breaker Pliers',
  },
  {
    id: 'acc-tape-pliers',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Tape Pliers',
    tagline: 'Grip and lift tape tabs without damaging hair.',
    description:
      'Precision pliers for tape-in removal and positioning. The flat jaws grip the adhesive tab cleanly so bonds release without tugging the client\'s natural hair.',
    basePrice: 2200,
    currency: 'EUR',
    specs: {
      quantity: '1 pair',
      material: 'Stainless steel with soft grip',
      application: 'Tape-in removal and fitting',
    },
    image: '/products/tape-pliers.webp',
    imageAlt: 'CopyCat Tape Pliers',
  },
  {
    id: 'acc-plastic-tape-remover',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Plastic Tape Remover',
    tagline: 'Flat plastic tool for lifting tape adhesive.',
    description:
      'A flexible plastic remover that slides under tape tabs to lift them without scraping the hair or scalp. Lightweight enough for extended salon use.',
    basePrice: 650,
    currency: 'EUR',
    specs: {
      quantity: '1 tool',
      material: 'Durable plastic',
      application: 'Tape-in removal',
    },
    image: '/products/plastic-tape-remover.webp',
    imageAlt: 'CopyCat Plastic Tape Remover',
  },
  {
    id: 'acc-hair-gripper',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Hair Gripper',
    tagline: 'Non-slip sectioning grips for clean section work.',
    description:
      'Self-gripping hair pads hold sections in place while you work. The textured weave grips hair firmly without leaving marks or pulling delicate strands.',
    basePrice: 850,
    currency: 'EUR',
    specs: {
      quantity: '1 pair',
      material: 'Textured non-slip fabric',
      application: 'Sectioning and holding hair',
    },
    image: '/products/hair-gripper.webp',
    imageAlt: 'CopyCat Hair Gripper pairing',
  },
  {
    id: 'acc-keratin-bond-remover',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Keratin Bond Remover',
    tagline: 'Dissolves prebonded keratin tips cleanly.',
    description:
      'Gentle remover solution that softens keratin bonds for safe, scrape-free removal. Apply to the bond, wait briefly and ease the extension free.',
    basePrice: 1250,
    currency: 'EUR',
    specs: {
      quantity: '1 bottle',
      application: 'Prebond and keratin tip removal',
    },
    image: '/products/keratin-bond-remover.webp',
    imageAlt: 'CopyCat Keratin Bond Remover bottle',
  },
  {
    id: 'acc-heat-connector',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Heat Connector',
    tagline: 'Controlled heat for keratin tip melting and repairs.',
    description:
      'Ergonomic heat tool with a narrow tip for melting keratin bonds, building new tips and attaching prebonded strands. Reaches working temperature quickly for consistent salon results.',
    basePrice: 3800,
    currency: 'EUR',
    specs: {
      quantity: '1 tool',
      material: 'Heat-resistant barrel with insulated grip',
      application: 'Hot fusion, retipping and bond repair',
    },
    badge: 'professional',
    image: '/products/cc-heat-connector.webp',
    imageAlt: 'CopyCat Heat Connector',
  },
  {
    id: 'acc-bead-plier',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Bead Pliers',
    tagline: 'Close and open micro rings in one squeeze.',
    description:
      'Round-grooved jaws close silicone-lined beads evenly without splitting or crushing the ring. Also used to open rings for removal and repositioning.',
    basePrice: 1900,
    currency: 'EUR',
    specs: {
      quantity: '1 pair',
      material: 'Stainless steel with cushion grip',
      application: 'Micro bead and nano ring installs',
    },
    image: '/products/cc-bead-plier.webp',
    imageAlt: 'CopyCat Bead Pliers',
  },
  {
    id: 'acc-extension-tape-roll',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Extension Tape Roll',
    tagline: '3-yard lace front and extension tape roll.',
    description:
      'Salon-size roll of thin, strong double-sided tape for lace fronts and extension tabs. Cuts cleanly to size and holds securely through long wear days.',
    basePrice: 600,
    currency: 'EUR',
    specs: {
      quantity: '1 roll, 3 yards',
      application: 'Lace fronts and tape-in extension tabs',
    },
    image: '/products/cc-extension-tape-roll.webp',
    imageAlt: 'CopyCat Extension Tape Roll',
  },
  {
    id: 'acc-keratin-glue-white',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Keratin Glue Powder (White)',
    tagline: 'Clear-white keratin powder for seamless bond repairs.',
    description:
      'White keratin glue powder for hot fusion application and retipping. Melts to a clear, flexible bond that holds securely and remains discreet against lighter hair.',
    basePrice: 1500,
    currency: 'EUR',
    specs: {
      quantity: '1 tin',
      application: 'Hot fusion and tip building',
      material: 'White keratin polymer powder',
    },
    image: '/products/cc-keratin-glue-white.webp',
    imageAlt: 'CopyCat Keratin Glue Powder White tin',
  },
  {
    id: 'acc-micro-bead-threader',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Micro Bead Threader',
    tagline: 'Load micro beads onto threads and needles fast.',
    description:
      'Fine loop-ended threader that makes quick work of loading micro beads and pulling sections through rings. Flexible shaft reaches into tight bead jars.',
    basePrice: 750,
    currency: 'EUR',
    specs: {
      quantity: '1 tool',
      application: 'Micro bead loading and beaded row installs',
    },
    image: '/products/cc-micro-bead-threader.webp',
    imageAlt: 'CopyCat Micro Bead Threader',
  },
  {
    id: 'acc-tape-remover',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Tape Remover',
    tagline: 'Spray remover that releases tape-in adhesive.',
    description:
      'Fast-acting spray that breaks down tape adhesive for gentle removal. Helps tabs slide free without pulling the hair, reducing stress on the natural strand.',
    basePrice: 1200,
    currency: 'EUR',
    specs: {
      quantity: '1 spray bottle',
      application: 'Tape-in extension removal',
    },
    image: '/products/cc-tape-remover.webp',
    imageAlt: 'CopyCat Tape Remover spray bottle',
  },
  {
    id: 'acc-colour-ring',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Colour Ring',
    tagline: 'Salon colour ring for accurate shade matching.',
    description:
      'Ring of shade samples for matching clients and checking colour against the CopyCat range before ordering. A must-have for the colour-match service.',
    basePrice: 1500,
    currency: 'EUR',
    specs: {
      quantity: '1 ring',
      application: 'Shade matching and client consultations',
    },
    image: '/products/copycat-colour-ring.webp',
    imageAlt: 'CopyCat Colour Ring',
  },
  {
    id: 'acc-k-tip-cutter',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat K-Tip Cutter',
    tagline: 'Clean, consistent cuts for keratin tips.',
    description:
      'Precision cutter with a concave tip that trims keratin bonds evenly to the ideal length. Creates a neat, smooth tip for comfortable installation.',
    basePrice: 1800,
    currency: 'EUR',
    specs: {
      quantity: '1 tool',
      material: 'Stainless steel',
      application: 'Trimming keratin prebonded tips',
    },
    image: '/products/k-tip-cutter.webp',
    imageAlt: 'CopyCat K-Tip Cutter',
  },
  {
    id: 'acc-oil-free-remover',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Oil Free Remover',
    tagline: 'Oil-free remover for tape and glue residue.',
    description:
      'Lightweight remover that lifts adhesive residue without leaving oil behind, so freshly removed hair is ready for washing and reinstallation.',
    basePrice: 1350,
    currency: 'EUR',
    specs: {
      quantity: '1 bottle',
      application: 'Adhesive residue removal and tape release',
    },
    image: '/products/copycat-oil-free.webp',
    imageAlt: 'CopyCat Oil Free Remover bottle',
  },
  {
    id: 'acc-single-sided-tape',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Single Sided Tape',
    tagline: 'Salon sheets for tape-in replacement tabs.',
    description:
      'Single-sided adhesive sheets for freshening tape-in extensions and securing tabs during fitting. Cuts easily to the width of any tape weft.',
    basePrice: 850,
    currency: 'EUR',
    specs: {
      quantity: '1 pack of sheets',
      application: 'Tape-in refitting and securing tabs',
    },
    image: '/products/single-sided-tape.webp',
    imageAlt: 'CopyCat Single Sided Tape sheets',
  },
  {
    id: 'acc-weft-needle',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Weft Needle',
    tagline: 'Curved needles for secure weft sewing.',
    description:
      'Curved needles designed for sew-in wefts and beaded rows. The smooth curve lets you stitch close to the track without catching the scalp.',
    basePrice: 550,
    currency: 'EUR',
    specs: {
      quantity: '1 pack',
      material: 'Stainless steel',
      application: 'Sew-in weft installation',
    },
    image: '/products/weft-needle.webp',
    imageAlt: 'CopyCat Weft Needle',
  },
  {
    id: 'acc-weft-thread',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Weft Thread',
    tagline: 'Strong salon thread in three shade tones.',
    description:
      'High-tensile thread for sewing wefts and beaded rows. Supplied in black, brown and blonde spools to blend discreetly with every shade.',
    basePrice: 950,
    currency: 'EUR',
    specs: {
      quantity: '3 spools',
      material: 'High-tensile polyester thread',
      application: 'Sew-in weft installation',
    },
    image: '/products/weft-thread.webp',
    imageAlt: 'CopyCat Weft Thread spools',
  },
  {
    id: 'acc-weft-wooden-hook',
    department: 'accessories',
    categoryId: 'hair-tools',
    name: 'CopyCat Weft Wooden Hook',
    tagline: 'Wooden-handled hook for weft placement.',
    description:
      'Fine-tipped wooden hook for guiding wefts and catching threads during sew-in and beaded row installs. Balanced handle gives steady control in tight sections.',
    basePrice: 650,
    currency: 'EUR',
    specs: {
      quantity: '1 tool',
      material: 'Wooden handle with metal hook',
      application: 'Weft placement and sewing',
    },
    image: '/products/weft-wooden-hook.webp',
    imageAlt: 'CopyCat Weft Wooden Hook',
  },

  // Nano Rings & Micro Beads
  {
    id: 'acc-micro-rings',
    department: 'accessories',
    categoryId: 'nano-rings',
    name: 'CopyCat Micro Rings',
    tagline: 'Silicone-lined micro rings in five salon shades.',
    description:
      'Strong metal micro rings with a soft silicone liner to protect the natural hair. Available in a five-shade assortment to blend seamlessly with any client.',
    basePrice: 1150,
    currency: 'EUR',
    specs: {
      quantity: 'Approx. 500 rings',
      material: 'Aluminium with silicone lining',
      application: 'Micro ring and beaded row extensions',
    },
    image: '/products/cc-micro-rings.webp',
    imageAlt: 'CopyCat Micro Rings in five shades',
  },
  {
    id: 'acc-nano-ring-black',
    department: 'accessories',
    categoryId: 'nano-rings',
    name: 'CopyCat Preloaded Nano Rings - Black',
    tagline: 'Preloaded silicone-lined nano rings in black.',
    description:
      'Preloaded nano rings on a ready-to-use strand, saving salon prep time. The silicone lining cushions the hair and keeps the ring secure.',
    basePrice: 1750,
    currency: 'EUR',
    specs: {
      quantity: '300 rings per pack',
      material: 'Silicone-lined micro ring',
      application: 'Nano ring and micro ring extensions',
    },
    image: '/products/copycat-preloaded-nano-ring-black.webp',
    imageAlt: 'CopyCat Preloaded Nano Rings in black',
  },
  {
    id: 'acc-nano-ring-dark-blonde',
    department: 'accessories',
    categoryId: 'nano-rings',
    name: 'CopyCat Preloaded Nano Rings - Dark Blonde',
    tagline: 'Preloaded silicone-lined nano rings in dark blonde.',
    description:
      'Preloaded nano rings on a ready-to-use strand in a warm dark blonde tone that blends with highlighted and honey brunette hair.',
    basePrice: 1750,
    currency: 'EUR',
    specs: {
      quantity: '300 rings per pack',
      material: 'Silicone-lined micro ring',
      application: 'Nano ring and micro ring extensions',
    },
    image: '/products/copycat-preloaded-nano-ring-dark-blonde.webp',
    imageAlt: 'CopyCat Preloaded Nano Rings in dark blonde',
  },
  {
    id: 'acc-nano-ring-dark-brown',
    department: 'accessories',
    categoryId: 'nano-rings',
    name: 'CopyCat Preloaded Nano Rings - Dark Brown',
    tagline: 'Preloaded silicone-lined nano rings in dark brown.',
    description:
      'Preloaded nano rings on a ready-to-use strand in a rich dark brown tone for brunette and espresso shades.',
    basePrice: 1750,
    currency: 'EUR',
    specs: {
      quantity: '300 rings per pack',
      material: 'Silicone-lined micro ring',
      application: 'Nano ring and micro ring extensions',
    },
    image: '/products/copycat-preloaded-nano-ring-dark-brown.webp',
    imageAlt: 'CopyCat Preloaded Nano Rings in dark brown',
  },
  {
    id: 'acc-nano-ring-light-blonde',
    department: 'accessories',
    categoryId: 'nano-rings',
    name: 'CopyCat Preloaded Nano Rings - Light Blonde',
    tagline: 'Preloaded silicone-lined nano rings in light blonde.',
    description:
      'Preloaded nano rings on a ready-to-use strand in a pale blonde tone for cool and creamy blonde clients.',
    basePrice: 1750,
    currency: 'EUR',
    specs: {
      quantity: '300 rings per pack',
      material: 'Silicone-lined micro ring',
      application: 'Nano ring and micro ring extensions',
    },
    image: '/products/copycat-preloaded-nano-ring-light-blonde.webp',
    imageAlt: 'CopyCat Preloaded Nano Rings in light blonde',
  },
  {
    id: 'acc-nano-ring-light-brown',
    department: 'accessories',
    categoryId: 'nano-rings',
    name: 'CopyCat Preloaded Nano Rings - Light Brown',
    tagline: 'Preloaded silicone-lined nano rings in light brown.',
    description:
      'Preloaded nano rings on a ready-to-use strand in a soft light brown tone for caramel and chestnut shades.',
    basePrice: 1750,
    currency: 'EUR',
    specs: {
      quantity: '300 rings per pack',
      material: 'Silicone-lined micro ring',
      application: 'Nano ring and micro ring extensions',
    },
    image: '/products/copycat-preloaded-nano-ring-light-brown.webp',
    imageAlt: 'CopyCat Preloaded Nano Rings in light brown',
  },
  {
    id: 'acc-nano-ring-assorted',
    department: 'accessories',
    categoryId: 'nano-rings',
    name: 'CopyCat Preloaded Nano Rings - Assorted Pack',
    tagline: 'Five salon shades in one mixed pack.',
    description:
      'Mixed pack of preloaded nano rings covering black, dark brown, light brown, dark blonde and light blonde. Ideal for colour-matching kits and busy salons.',
    basePrice: 1750,
    currency: 'EUR',
    specs: {
      quantity: 'Mixed colour pack',
      material: 'Silicone-lined micro ring',
      application: 'Nano ring and micro ring extensions',
    },
    image: '/products/preloaded-nano-rings-range.webp',
    imageAlt: 'CopyCat Preloaded Nano Rings in five shades',
  },

  // Lash Tools & Supplies
  {
    id: 'acc-lash-adhesive-03s',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Eyelash Adhesive 0.3S',
    tagline: 'Fast-setting 0.3-second adhesive for volume sets.',
    description:
      'Fast-curing lash adhesive formulated for experienced artists working at speed. Sets in 0.3 seconds with a strong, flexible hold and low fume.',
    basePrice: 1450,
    currency: 'EUR',
    specs: {
      quantity: '5ml bottle',
      application: '0.3 second set, volume and mega volume',
    },
    badge: 'bestseller',
    image: '/products/copycat-adhesive-03s.webp',
    gallery: ['/products/copycat-adhesive-03s-box.webp'],
    imageAlt: 'CopyCat Eyelash Adhesive 0.3S bottle and box',
  },
  {
    id: 'acc-lash-adhesive-05s',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Eyelash Adhesive 0.5S',
    tagline: 'Balanced 0.5-second adhesive for classic and hybrid sets.',
    description:
      'All-round lash adhesive with a 0.5-second cure that gives artists comfortable working time on classic, hybrid and light volume sets.',
    basePrice: 1450,
    currency: 'EUR',
    specs: {
      quantity: '5ml bottle',
      application: '0.5 second set, classic and hybrid',
    },
    image: '/products/copycat-adhesive-05s.webp',
    gallery: ['/products/copycat-adhesive-05s-box.webp'],
    imageAlt: 'CopyCat Eyelash Adhesive 0.5S bottle and box',
  },
  {
    id: 'acc-lash-ultra-hold',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Ultra Hold Lash Adhesive',
    tagline: 'Maximum retention for humid salons and long wear.',
    description:
      'High-performance adhesive with a secure, long-lasting bond. Tolerates humidity and temperature changes for clients who need maximum retention.',
    basePrice: 1550,
    currency: 'EUR',
    specs: {
      quantity: '5ml bottle',
      application: 'Long-wear retention and humid environments',
    },
    image: '/products/cc-ultra-hold.webp',
    imageAlt: 'CopyCat Ultra Hold Lash Adhesive',
  },
  {
    id: 'acc-lash-super-bonder',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Super Bonder',
    tagline: 'Seals lash adhesive for longer-lasting sets.',
    description:
      'Fast-drying bonder that cures and seals cyanoacrylate adhesive, reducing fumes and helping lashes stay put through washing and humidity.',
    basePrice: 1650,
    currency: 'EUR',
    specs: {
      quantity: '1 bottle',
      application: 'Post-set adhesive curing and sealing',
    },
    image: '/products/cc-super-bonder.webp',
    gallery: ['/products/cc-super-bonder-2.webp'],
    imageAlt: 'CopyCat Super Bonder bottle and box',
  },
  {
    id: 'acc-lash-glue-remover',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Lash Glue Remover',
    tagline: 'Gentle remover for clean lash removal.',
    description:
      'Gel-cream remover that breaks down lash adhesive quickly without stinging. Apply along the lash line and allow lashes to release gently.',
    basePrice: 950,
    currency: 'EUR',
    specs: {
      quantity: '1 jar',
      application: 'Adhesive removal and lash removal',
    },
    image: '/products/cc-lash-glue-remover.webp',
    gallery: ['/products/cc-lash-glue-remover-2.webp'],
    imageAlt: 'CopyCat Lash Glue Remover jar and box',
  },
  {
    id: 'acc-gel-patches',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Gel Patches',
    tagline: 'Soothing under-eye patches for lash appointments.',
    description:
      'Cooling hydrogel patches that sit comfortably under the eye during lash appointments, helping protect the skin and keep clients relaxed.',
    basePrice: 850,
    currency: 'EUR',
    specs: {
      quantity: '50 pairs',
      application: 'Under-eye protection during lash sets',
    },
    image: '/products/cc-gel-patches.webp',
    imageAlt: 'CopyCat Gel Patches under-eye pads',
  },
  {
    id: 'acc-glue-rings',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Glue Rings (100 Pack)',
    tagline: 'Small adhesive rings for controlled glue use.',
    description:
      'Pack of 100 disposable glue rings that let you dispense a fresh drop of adhesive per client section and discard it after use.',
    basePrice: 450,
    currency: 'EUR',
    specs: {
      quantity: '100 rings',
      application: 'Adhesive dispensing during lash sets',
    },
    image: '/products/cc-glue-rings-100pk.webp',
    imageAlt: 'CopyCat Glue Rings 100 pack',
  },
  {
    id: 'acc-eyelash-tape',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Eyelash Tape',
    tagline: 'Soft under-eye tape for lash isolation.',
    description:
      'Gentle, breathable tape that holds lower lashes down during application without pulling delicate skin. Tears cleanly by hand.',
    basePrice: 550,
    currency: 'EUR',
    specs: {
      quantity: '1 roll',
      application: 'Isolating lower lashes',
    },
    image: '/products/cc-eyelash-tape.webp',
    imageAlt: 'CopyCat Eyelash Tape roll',
  },
  {
    id: 'acc-lash-tweezers-d02-straight',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Lash Tweezers D02 - Straight Tip',
    tagline: 'Precision straight tweezers for isolation and classic sets.',
    description:
      'Lightweight straight-tip tweezers with an engraved grip and fine point for accurate isolation and clean classic placement.',
    basePrice: 1200,
    currency: 'EUR',
    specs: {
      quantity: '1 pair',
      material: 'Coated stainless steel',
      application: 'Isolation, classic and volume lashing',
    },
    image: '/products/cc-tweezer-d02.webp',
    imageAlt: 'CopyCat Lash Tweezers D02 straight tip',
  },
  {
    id: 'acc-lash-tweezers-d02-curved',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Lash Tweezers D02 - Curved Tip',
    tagline: 'Curved tweezers for comfortable fan pickup.',
    description:
      'Curved-tip tweezers shaped for easy pickup and fan placement at a comfortable angle. Engraved body keeps the grip secure during long sets.',
    basePrice: 1200,
    currency: 'EUR',
    specs: {
      quantity: '1 pair',
      material: 'Coated stainless steel',
      application: 'Volume fan picking and placement',
    },
    image: '/products/cc-tweezer-d02-2.webp',
    imageAlt: 'CopyCat Lash Tweezers D02 curved tip',
  },
  {
    id: 'acc-lash-tweezers-d02-case',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Lash Tweezers D02 - Straight Tip with Case',
    tagline: 'Straight-tip tweezers supplied with a protective pouch.',
    description:
      'Precision straight-tip tweezers paired with a stitched protective case to keep the fine tips aligned between appointments.',
    basePrice: 1450,
    currency: 'EUR',
    specs: {
      quantity: '1 pair with case',
      material: 'Coated stainless steel with protective pouch',
      application: 'Isolation, classic and volume lashing',
    },
    image: '/products/cc-tweezer-d02-3.webp',
    imageAlt: 'CopyCat Lash Tweezers D02 straight tip with case',
  },
  {
    id: 'acc-lash-tweezers-d05-angled',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Lash Tweezers D05 - Angled Tip',
    tagline: 'Angled teeny tweezers for detailed isolation.',
    description:
      'Fine angled tip for reaching tight lash-line areas and isolating natural lashes with precision. Lightweight body with a non-slip engraved grip.',
    basePrice: 1200,
    currency: 'EUR',
    specs: {
      quantity: '1 pair',
      material: 'Coated stainless steel',
      application: 'Detailed isolation and lash-line work',
    },
    image: '/products/d-05-1.webp',
    imageAlt: 'CopyCat Lash Tweezers D05 angled tip',
  },
  {
    id: 'acc-lash-tweezers-d05-boot',
    department: 'accessories',
    categoryId: 'lash-tools',
    name: 'CopyCat Lash Tweezers D05 - Boot Tip',
    tagline: 'Boot-tip tweezers for slip-free volume fans.',
    description:
      'Boot-shaped tip holds multiple lash fibres evenly for clean, symmetrical volume fans. An engraved grip keeps control steady over long sets.',
    basePrice: 1200,
    currency: 'EUR',
    specs: {
      quantity: '1 pair',
      material: 'Coated stainless steel',
      application: 'Volume fan picking and placement',
    },
    image: '/products/d-05-2.webp',
    imageAlt: 'CopyCat Lash Tweezers D05 boot tip',
  },

];

// ─── Imagery ────────────────────────────────────────────────────────────────

/** The full-palette image shown in the gallery on hair products. */
export const PALETTE_IMAGE = '/shades/palette.svg';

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
  if (product.department === 'extensions') {
    const id = shadeId ?? product.availableShades?.[0];
    return (id && getShadeById(id)?.image) || product.image || FALLBACK_HAIR_IMAGE;
  }
  return product.image || FALLBACK_HAIR_IMAGE;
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

/** Sort shade ids into palette order (dark → light) for consistent selectors. */
export function orderedShades(ids: ShadeId[]): ShadeId[] {
  return [...ids].sort(
    (a, b) => shades.findIndex((s) => s.id === a) - shades.findIndex((s) => s.id === b)
  );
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
