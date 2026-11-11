// All prices in minor currency units (pence/cents) for Dojo payment processing
// €/£ — Irish/UK salon trade pricing

export type ShadeId =
  | 'ebony'
  | 'raven'
  | 'honey-blonde'
  | 'platinum'
  | 'champagne-blonde'
  | 'balayage-caramel'
  | 'balayage-ash'
  | 'chocolate-brown'
  | 'warm-auburn'
  | 'dark-brown';

export interface Shade {
  id: ShadeId;
  name: string;
  hex: string; // for swatch display
  description: string;
}

export type LengthInches = 16 | 18 | 20 | 22 | 24;

export interface LengthOption {
  inches: LengthInches;
  label: string;
  priceModifier: number; // minor units added to base price
}

export type CategoryId =
  | 'tape-ins'
  | 'invisible-wefts'
  | 'keratin-pre-bonds'
  | 'clip-ins'
  | 'aftercare'
  | 'salon-tools';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  icon: string; // lucide icon name
}

export interface ProductSpec {
  weight?: string;
  quantity?: string;
  material: string;
  origin?: string;
  bond?: string;
  volume?: string;
  coverage?: string;
  application?: string;
}

export interface Product {
  id: string;
  categoryId: CategoryId;
  name: string;
  tagline: string;
  description: string;
  basePrice: number; // minor units (e.g. 4500 = €45.00)
  currency: 'EUR' | 'GBP';
  availableShades?: ShadeId[];
  availableLengths?: LengthInches[];
  specs: ProductSpec;
  badge?: 'bestseller' | 'new' | 'professional' | 'trade-exclusive';
  featured?: boolean;
  imageAlt: string;
  // gradient used as placeholder image
  imagePlaceholder: string;
}

// ─── Shade Catalogue ────────────────────────────────────────────────────────

export const shades: Shade[] = [
  {
    id: 'ebony',
    name: 'Ebony',
    hex: '#1a0a00',
    description: 'Deepest black with blue-toned cool undertones',
  },
  {
    id: 'raven',
    name: 'Raven',
    hex: '#2d1a0a',
    description: 'Rich blue-black with subtle natural sheen',
  },
  {
    id: 'chocolate-brown',
    name: 'Chocolate Brown',
    hex: '#3d1f0d',
    description: 'Warm, deep brown with mahogany undertones',
  },
  {
    id: 'warm-auburn',
    name: 'Warm Auburn',
    hex: '#7c3614',
    description: 'Rich copper-red with warm golden highlights',
  },
  {
    id: 'dark-brown',
    name: 'Dark Brown',
    hex: '#2b1709',
    description: 'Natural dark brunette with cool undertones',
  },
  {
    id: 'honey-blonde',
    name: 'Honey Blonde',
    hex: '#c8882a',
    description: 'Sun-kissed medium blonde with warm golden tones',
  },
  {
    id: 'champagne-blonde',
    name: 'Champagne Blonde',
    hex: '#d4b483',
    description: 'Delicate cool blonde with soft beige undertones',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    hex: '#e8dcc8',
    description: 'Icy, near-white blonde with silver cool tones',
  },
  {
    id: 'balayage-caramel',
    name: 'Balayage Caramel',
    hex: '#8b5e2a',
    description: 'Hand-painted dark root to caramel mid-lengths',
  },
  {
    id: 'balayage-ash',
    name: 'Balayage Ash',
    hex: '#7a7060',
    description: 'Natural root melting into cool ash-blonde ends',
  },
];

// ─── Length Options ──────────────────────────────────────────────────────────

export const lengthOptions: LengthOption[] = [
  { inches: 16, label: '16"', priceModifier: 0 },
  { inches: 18, label: '18"', priceModifier: 1000 },
  { inches: 20, label: '20"', priceModifier: 2000 },
  { inches: 22, label: '22"', priceModifier: 3000 },
  { inches: 24, label: '24"', priceModifier: 4000 },
];

// ─── Categories ──────────────────────────────────────────────────────────────

export const categories: Category[] = [
  {
    id: 'tape-ins',
    name: 'Tape-In Extensions',
    description: 'Seamless, virtually undetectable tape bonds for natural-looking volume and length',
    icon: 'Layers',
  },
  {
    id: 'invisible-wefts',
    name: 'Invisible Wefts',
    description: 'Flat, sewn-in wefts that lie completely flat against the scalp',
    icon: 'Minus',
  },
  {
    id: 'keratin-pre-bonds',
    name: 'Keratin Pre-Bonds',
    description: 'Italian keratin tip bonds fused for a secure, long-lasting application',
    icon: 'Zap',
  },
  {
    id: 'clip-ins',
    name: 'Clip-In Extensions',
    description: 'Instant volume and length — salon-quality clips that stay put all day',
    icon: 'Grip',
  },
  {
    id: 'aftercare',
    name: 'Hair Aftercare',
    description: 'Professional extension-safe haircare to extend wear and maintain condition',
    icon: 'Sparkles',
  },
  {
    id: 'salon-tools',
    name: 'Salon Pro Tools',
    description: 'Professional-grade tools for flawless application, removal and styling',
    icon: 'Wrench',
  },
];

// ─── Products ────────────────────────────────────────────────────────────────

const HAIR_SHADES: ShadeId[] = [
  'ebony',
  'raven',
  'chocolate-brown',
  'dark-brown',
  'warm-auburn',
  'honey-blonde',
  'champagne-blonde',
  'platinum',
  'balayage-caramel',
  'balayage-ash',
];

const HAIR_LENGTHS: LengthInches[] = [16, 18, 20, 22, 24];

export const products: Product[] = [
  // ── TAPE-INS ──────────────────────────────────────────────────────────────
  {
    id: 'tape-in-seamless-remy',
    categoryId: 'tape-ins',
    name: 'Seamless Remy Tape-In Extensions',
    tagline: 'Invisible bonds. Undeniable volume.',
    description:
      'Crafted from 100% ethically sourced Remy human hair, these tape extensions feature an ultra-thin, transparent adhesive bond that lies completely flat. Each pack contains 20 wefts for a full head application, delivering 50–60g of additional volume and length. The silicone-free adhesive is gentle on natural hair and allows for clean removal and re-application.',
    basePrice: 8900,
    currency: 'EUR',
    availableShades: HAIR_SHADES,
    availableLengths: HAIR_LENGTHS,
    specs: {
      weight: '50g per pack (20 wefts)',
      quantity: '20 wefts',
      material: '100% Remy Human Hair',
      origin: 'European',
      application: 'Tape adhesive bond',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Seamless Remy Tape-In Hair Extensions',
    imagePlaceholder: 'linear-gradient(135deg, #c8882a 0%, #d4b483 50%, #e8dcc8 100%)',
  },
  {
    id: 'tape-in-nano-thin',
    categoryId: 'tape-ins',
    name: 'Nano-Thin Tape Extensions',
    tagline: 'Thinner than skin. Stronger than ever.',
    description:
      'Our most discreet tape bond at just 0.4mm thick — the industry\'s thinnest. Designed for fine or thinning hair types where standard tape bonds leave a telltale ridge. Formulated with a medical-grade heat-activated adhesive that bonds at 180°C for instant, durable hold. Each weft measures 4cm × 0.8cm.',
    basePrice: 9900,
    currency: 'EUR',
    availableShades: HAIR_SHADES,
    availableLengths: HAIR_LENGTHS,
    specs: {
      weight: '45g per pack (20 wefts)',
      quantity: '20 wefts',
      material: '100% Remy Human Hair',
      origin: 'Indian Remy',
      application: 'Heat-activated nano tape',
    },
    badge: 'professional',
    imageAlt: 'Nano-Thin Tape Hair Extensions',
    imagePlaceholder: 'linear-gradient(135deg, #2d1a0a 0%, #7c3614 50%, #c8882a 100%)',
  },
  {
    id: 'tape-in-curly-remy',
    categoryId: 'tape-ins',
    name: 'Curly Remy Tape-In Extensions',
    tagline: 'Natural curl pattern. Remy integrity.',
    description:
      'Body wave and natural curl patterns sourced from donors with similar curl types — no artificial texturising. These tape extensions blend effortlessly with naturally wavy and curly hair textures. Steam-processed for longevity, they maintain their curl through multiple washes.',
    basePrice: 10500,
    currency: 'EUR',
    availableShades: ['ebony', 'raven', 'chocolate-brown', 'dark-brown', 'warm-auburn', 'honey-blonde'],
    availableLengths: [16, 18, 20],
    specs: {
      weight: '50g per pack (20 wefts)',
      quantity: '20 wefts',
      material: '100% Remy Human Hair — Natural Wave',
      origin: 'Brazilian Remy',
      application: 'Tape adhesive bond',
    },
    badge: 'new',
    imageAlt: 'Curly Remy Tape-In Extensions',
    imagePlaceholder: 'linear-gradient(135deg, #1a0a00 0%, #3d1f0d 60%, #7c3614 100%)',
  },

  // ── INVISIBLE WEFTS ───────────────────────────────────────────────────────
  {
    id: 'invisible-weft-genius',
    categoryId: 'invisible-wefts',
    name: 'Genius Invisible Weft Extensions',
    tagline: 'Sewn flat. Looks natural.',
    description:
      'The Genius Weft is machine-sewn to a 0.1mm ultra-flat base — 80% thinner than a standard weft. The slim bond creates zero bulk when beaded or sewn in, allowing even the most movement-heavy styles to conceal the attachment seamlessly. Sold by the bundle; one pack covers a full head installation (3 bundles recommended for dense coverage).',
    basePrice: 14500,
    currency: 'EUR',
    availableShades: HAIR_SHADES,
    availableLengths: HAIR_LENGTHS,
    specs: {
      weight: '100g per bundle',
      quantity: '1 bundle (100cm weft width)',
      material: '100% Virgin Remy Human Hair',
      origin: 'South European',
      application: 'Sew-in / bead-in / micro-ring weft',
    },
    badge: 'trade-exclusive',
    featured: true,
    imageAlt: 'Genius Invisible Weft Hair Extensions',
    imagePlaceholder: 'linear-gradient(135deg, #e8dcc8 0%, #d4b483 50%, #c8882a 100%)',
  },
  {
    id: 'invisible-weft-hand-tied',
    categoryId: 'invisible-wefts',
    name: 'Hand-Tied Weft Extensions',
    tagline: 'The original artisan weft.',
    description:
      'Each weft is hand-knotted by artisan craftspeople — a technique that leaves zero bulk and no glue residue along the return. The natural fallback of a hand-tied weft means hair flows and behaves exactly as natural. Best applied with a skilled extension technician using the row method.',
    basePrice: 17900,
    currency: 'EUR',
    availableShades: HAIR_SHADES,
    availableLengths: HAIR_LENGTHS,
    specs: {
      weight: '90–100g per bundle',
      quantity: '1 bundle',
      material: '100% Virgin Human Hair',
      origin: 'Russian',
      application: 'Sew-in bead-row method',
    },
    badge: 'professional',
    featured: true,
    imageAlt: 'Hand-Tied Weft Hair Extensions',
    imagePlaceholder: 'linear-gradient(135deg, #d4b483 0%, #8b5e2a 100%)',
  },

  // ── KERATIN PRE-BONDS ─────────────────────────────────────────────────────
  {
    id: 'keratin-flat-tip',
    categoryId: 'keratin-pre-bonds',
    name: 'Italian Keratin Flat-Tip Bonds',
    tagline: 'Italian keratin. Salon-perfected results.',
    description:
      'Pre-tipped with premium Italian keratin — the gold standard in fusion bonds. The flat-tip design reduces movement and helps bonds sit naturally close to the scalp without rotation. Applied with a low-heat fusion wand at 150–165°C. Each strand delivers a precise, undetectable bond for 3–6 months of wear with proper aftercare.',
    basePrice: 12900,
    currency: 'EUR',
    availableShades: HAIR_SHADES,
    availableLengths: HAIR_LENGTHS,
    specs: {
      weight: '50g (100 strands)',
      quantity: '100 strands',
      material: '100% Remy Human Hair',
      bond: 'Italian Keratin Flat-Tip',
      origin: 'European Remy',
      application: 'Fusion wand — 150–165°C',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Italian Keratin Flat-Tip Bonds',
    imagePlaceholder: 'linear-gradient(135deg, #2d1a0a 0%, #8b5e2a 50%, #d4b483 100%)',
  },
  {
    id: 'keratin-nano-tip',
    categoryId: 'keratin-pre-bonds',
    name: 'Nano-Tip Keratin Extensions',
    tagline: 'The smallest bond. The biggest impact.',
    description:
      'Nano tips are 90% smaller than a standard keratin tip — just 1mm in diameter. Designed for extremely fine hair or clients who cannot tolerate the weight or visibility of larger bonds. Applied using a nano-wand at gentle temperatures, these bonds are barely detectable at the scalp while still delivering lasting hold.',
    basePrice: 15500,
    currency: 'EUR',
    availableShades: HAIR_SHADES,
    availableLengths: [16, 18, 20, 22, 24],
    specs: {
      weight: '25g (100 nano strands)',
      quantity: '100 strands',
      material: '100% Virgin Remy Human Hair',
      bond: 'Nano Keratin Tip — 1mm',
      origin: 'European',
      application: 'Nano fusion wand — 140–155°C',
    },
    badge: 'professional',
    imageAlt: 'Nano-Tip Keratin Hair Extensions',
    imagePlaceholder: 'linear-gradient(135deg, #7a7060 0%, #d4b483 100%)',
  },
  {
    id: 'keratin-u-tip',
    categoryId: 'keratin-pre-bonds',
    name: 'U-Tip Fusion Extensions',
    tagline: 'Classic fusion. Enduring elegance.',
    description:
      'The original fusion extension method — a horseshoe-shaped keratin tip that wraps securely around natural hair strands. Available in a full range of lengths and our complete shade collection. Each strand is 0.5g, allowing precise density customisation. Ideal for colour-matched blending and natural movement.',
    basePrice: 11900,
    currency: 'EUR',
    availableShades: HAIR_SHADES,
    availableLengths: HAIR_LENGTHS,
    specs: {
      weight: '50g (100 strands × 0.5g)',
      quantity: '100 strands',
      material: '100% Remy Human Hair',
      bond: 'U-Tip Keratin',
      origin: 'Indian Remy',
      application: 'Fusion wand — 160–180°C',
    },
    imageAlt: 'U-Tip Fusion Hair Extensions',
    imagePlaceholder: 'linear-gradient(135deg, #1a0a00 0%, #c8882a 100%)',
  },

  // ── CLIP-INS ──────────────────────────────────────────────────────────────
  {
    id: 'clip-in-deluxe-set',
    categoryId: 'clip-ins',
    name: 'Deluxe Remy Clip-In Set',
    tagline: 'Full head. Five minutes.',
    description:
      'A complete 7-piece clip-in set covering the entire head with graduated weft widths — from a 20cm four-clip crown piece down to 5cm single-clip panels for the temples. Each weft uses reinforced pressure-sensitive clips with silicone lining to grip without slipping. 100% Remy hair that can be blow-dried, curled, and straightened.',
    basePrice: 7900,
    currency: 'EUR',
    availableShades: HAIR_SHADES,
    availableLengths: HAIR_LENGTHS,
    specs: {
      weight: '120g (7-piece set)',
      quantity: '7 pieces',
      material: '100% Remy Human Hair',
      application: 'Pressure clip — silicone-lined',
    },
    badge: 'bestseller',
    featured: true,
    imageAlt: 'Deluxe Remy Clip-In Extension Set',
    imagePlaceholder: 'linear-gradient(135deg, #c8882a 0%, #e8dcc8 100%)',
  },
  {
    id: 'clip-in-topper',
    categoryId: 'clip-ins',
    name: 'Crown Volume Topper',
    tagline: 'Instant density at the crown.',
    description:
      'Specifically designed for crown volume loss or thinning partings, the Crown Topper integrates a mono-filament base with natural-looking scalp simulation. Four precision clips anchor the piece securely through movement and wind. Blends with existing hair via a feathered perimeter weft.',
    basePrice: 11500,
    currency: 'EUR',
    availableShades: ['ebony', 'raven', 'chocolate-brown', 'dark-brown', 'honey-blonde', 'champagne-blonde', 'platinum'],
    availableLengths: [14, 16, 18] as LengthInches[],
    specs: {
      weight: '50g',
      quantity: '1 piece',
      material: '100% Human Hair — Mono-filament base',
      application: '4-clip pressure clip',
    },
    imageAlt: 'Crown Volume Topper Hair Piece',
    imagePlaceholder: 'linear-gradient(135deg, #e8dcc8 0%, #c8882a 50%, #3d1f0d 100%)',
  },

  // ── AFTERCARE ─────────────────────────────────────────────────────────────
  {
    id: 'aftercare-bond-shampoo',
    categoryId: 'aftercare',
    name: 'Extension Bond-Safe Shampoo',
    tagline: 'Cleanse without compromise.',
    description:
      'Sulphate-free, paraben-free formula developed specifically for bonded and wefted hair extensions. pH-balanced to 4.5–5.5 to protect the hair cuticle and prevent bond degradation. Infused with Argan oil and hydrolysed Keratin to maintain moisture and prevent protein loss. 300ml professional salon bottle.',
    basePrice: 2200,
    currency: 'EUR',
    specs: {
      volume: '300ml',
      material: 'Sulphate-free, Paraben-free',
      coverage: '30–40 applications',
    },
    badge: 'trade-exclusive',
    imageAlt: 'Extension Bond-Safe Shampoo',
    imagePlaceholder: 'linear-gradient(135deg, #f0e6d3 0%, #c8882a 100%)',
  },
  {
    id: 'aftercare-keratin-mask',
    categoryId: 'aftercare',
    name: 'Keratin Repair Mask',
    tagline: 'Protein-packed. Silk-smooth.',
    description:
      'An intensive 10-minute keratin treatment mask that reconstructs the hair cortex and seals the cuticle on extension hair. Formaldehyde-free formula with hydrolysed silk proteins and Panthenol for slip and softness. Extends the life of your extensions and reduces styling time. 250ml.',
    basePrice: 2800,
    currency: 'EUR',
    specs: {
      volume: '250ml',
      material: 'Keratin, Hydrolysed Silk, Panthenol',
      coverage: '20–25 applications',
      application: '10 min — rinse off',
    },
    imageAlt: 'Keratin Repair Hair Mask',
    imagePlaceholder: 'linear-gradient(135deg, #d4b483 0%, #8b5e2a 100%)',
  },
  {
    id: 'aftercare-bond-strengthener',
    categoryId: 'aftercare',
    name: 'Bond Protector Leave-In Spray',
    tagline: 'Shield bonds. Extend wear.',
    description:
      'A lightweight leave-in spray that acts as a barrier around tape and keratin bonds, preventing moisture and oil ingress which can cause premature bond failure. Spray on damp hair from mid-length to ends — keep clear of the scalp. Heat protectant up to 230°C. 150ml.',
    basePrice: 1900,
    currency: 'EUR',
    specs: {
      volume: '150ml',
      material: 'Silicone-free polymer shield, UV filters',
      application: 'Leave-in — apply to damp hair',
    },
    badge: 'new',
    imageAlt: 'Bond Protector Leave-In Spray',
    imagePlaceholder: 'linear-gradient(135deg, #e8dcc8 0%, #7a7060 100%)',
  },
  {
    id: 'aftercare-extension-oil',
    categoryId: 'aftercare',
    name: 'Silk Serum Extension Oil',
    tagline: 'The finish that lasts.',
    description:
      'Ultra-fine serum oil blending Argan, Marula, and Squalane to deliver mirror shine without weight or greasy residue. Specifically formulated to avoid contact with extension bonds while nourishing mid-lengths and ends. A few drops smooth frizz and flyaways for a polished, salon-ready finish.',
    basePrice: 2100,
    currency: 'EUR',
    specs: {
      volume: '50ml',
      material: 'Argan oil, Marula oil, Squalane',
      application: 'Apply to dry ends — avoid scalp and bonds',
    },
    imageAlt: 'Silk Serum Extension Oil',
    imagePlaceholder: 'linear-gradient(135deg, #c8882a 0%, #f0e6d3 100%)',
  },

  // ── SALON TOOLS ───────────────────────────────────────────────────────────
  {
    id: 'tool-fusion-wand-pro',
    categoryId: 'salon-tools',
    name: 'Pro Fusion Wand — Dual Temperature',
    tagline: 'Precision heat. Zero guesswork.',
    description:
      'Professional-grade fusion wand with dual temperature settings (150°C for nano/flat-tip and 165°C for U-tip/standard keratin). Teflon-coated tip prevents adhesive residue build-up. Ergonomic grip with 360° rotating cable for fatigue-free all-day use. Includes protective carry case and silicone finger guards.',
    basePrice: 8500,
    currency: 'EUR',
    specs: {
      material: 'Professional fusion wand — Teflon-coated',
      application: '150°C / 165°C dual setting',
    },
    badge: 'trade-exclusive',
    featured: true,
    imageAlt: 'Pro Fusion Wand Dual Temperature',
    imagePlaceholder: 'linear-gradient(135deg, #2d1a0a 0%, #1a0a00 100%)',
  },
  {
    id: 'tool-tape-removal-solution',
    categoryId: 'salon-tools',
    name: 'Tape Bond Remover Solution',
    tagline: 'Effortless release. Zero damage.',
    description:
      'Clinical-strength bond dissolver that breaks down tape adhesive in under 60 seconds without tugging or causing mechanical damage to natural hair. Acetone-free, alcohol-based formula that evaporates cleanly without leaving residue. 100ml professional applicator bottle for precise dispensing.',
    basePrice: 1600,
    currency: 'EUR',
    specs: {
      volume: '100ml',
      material: 'Acetone-free, Alcohol-based solvent',
      application: 'Apply with applicator — wait 60 seconds',
    },
    imageAlt: 'Tape Bond Remover Solution',
    imagePlaceholder: 'linear-gradient(135deg, #f0e6d3 0%, #d4b483 50%, #8b5e2a 100%)',
  },
  {
    id: 'tool-sectioning-clips',
    categoryId: 'salon-tools',
    name: 'Extension Sectioning Clip Set',
    tagline: 'The professional\'s precision tool.',
    description:
      'Set of 24 professional-grade sectioning clips engineered for hair extension application. Duck-bill and butterfly clip varieties for clean partings and tension-free sectioning. Matte finish — no slipping on processed hair. Rust-proof stainless steel with high-tension spring action that won\'t fatigue over time.',
    basePrice: 1200,
    currency: 'EUR',
    specs: {
      quantity: '24 clips (12 duck-bill + 12 butterfly)',
      material: 'Stainless steel — matte finish',
    },
    imageAlt: 'Extension Sectioning Clip Set',
    imagePlaceholder: 'linear-gradient(135deg, #7a7060 0%, #2d1a0a 100%)',
  },
  {
    id: 'tool-extension-brush',
    categoryId: 'salon-tools',
    name: 'Loop Brush — Extension Safe',
    tagline: 'Detangles. Never damages.',
    description:
      'Specialist loop-bristle brush designed to glide through extension hair without snagging or stressing the bond attachment point. The flexible loop tips flex around bonds and micro-rings, delivering smooth detangling from tip to root. Cushioned base absorbs pressure to prevent pulling. Perfect for daily brushing and blending.',
    basePrice: 1400,
    currency: 'EUR',
    specs: {
      material: 'Loop nylon bristles — cushioned base',
      application: 'Daily use — suitable for all extension types',
    },
    badge: 'bestseller',
    imageAlt: 'Loop Brush Extension Safe',
    imagePlaceholder: 'linear-gradient(135deg, #c8882a 0%, #3d1f0d 100%)',
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function getShadeById(id: ShadeId): Shade | undefined {
  return shades.find((s) => s.id === id);
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

/** Format minor units to display price string, e.g. 8900 → "€89.00" */
export function formatPrice(minorUnits: number, currency: 'EUR' | 'GBP' = 'EUR'): string {
  const symbol = currency === 'EUR' ? '€' : '£';
  const major = minorUnits / 100;
  return `${symbol}${major.toFixed(2)}`;
}

/** Compute total price for selected length */
export function getPriceForLength(product: Product, inches: LengthInches): number {
  const modifier = lengthOptions.find((l) => l.inches === inches)?.priceModifier ?? 0;
  return product.basePrice + modifier;
}
