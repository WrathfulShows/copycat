import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import {
  products,
  categories,
  getProductsByCategory,
  getCategoryById,
  productHref,
  productImage,
  formatPrice,
} from '@/data/products';

const USP = [
  {
    title: '100% Remy Human Hair',
    body: 'Ethically sourced and cuticle-aligned for longevity and natural movement.',
  },
  {
    title: 'Trade Pricing',
    body: 'Consistent wholesale rates, VAT included, with volume terms on approved accounts.',
  },
  {
    title: 'Ireland & UK Delivery',
    body: 'Dispatched from Ireland within 1–2 working days, free over €150.',
  },
];

const hairCategories = categories.filter((c) => c.department === 'extensions');
const lashCategories = categories.filter((c) => c.department === 'lashes');
const supplyCategories = categories.filter((c) => c.department === 'accessories');

const featured = products.filter((p) => p.featured).slice(0, 4);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex min-h-[85vh] items-end overflow-hidden pb-20"
        style={{
          background: 'linear-gradient(145deg, #E8D6C4 0%, #FAF7F2 60%, #F2EBE0 100%)',
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
          aria-hidden="true"
        >
          <span
            className="font-display text-[22vw] font-semibold leading-none tracking-tight"
            style={{ color: 'rgba(173,126,80,0.06)' }}
          >
            HAIR
          </span>
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-4">Trade Wholesale Supplier · Ireland &amp; UK</p>
            <h1 className="mb-6 font-display text-6xl font-light leading-[0.9] text-ash-900 md:text-8xl">
              Premium
              <br />
              <em className="font-normal text-mocha-500">Hair</em>
              <br />
              Extensions
            </h1>
            <p className="mb-8 max-w-md font-body text-base font-light leading-relaxed text-ash-600">
              Injection tapes, prebonds, genius wefts and sew-ins — plus precision C &amp; D curl
              lash trays. Supplies for salons and professional stylists only.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog" className="btn-primary">
                Shop the Catalogue
              </Link>
              <Link href="/trade-account" className="btn-secondary">
                Apply for Trade Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hair categories */}
      <section className="bg-ivory-dark py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <p className="section-eyebrow mb-3">Hair Extensions</p>
            <h2 className="section-heading">Browse by Method</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {hairCategories.map((category) => {
              const first = getProductsByCategory(category.id)[0];
              return (
                <Link
                  key={category.id}
                  href={`/catalog/${category.id}`}
                  className="group flex flex-col border border-mocha-200 bg-white transition-all duration-300 hover:border-mocha-400 hover:shadow-md"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-ivory-dark">
                    {first && (
                      <Image
                        src={productImage(first)}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 items-end justify-between gap-2 p-5">
                    <div>
                      <h3 className="font-display text-xl font-medium text-ash-900">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-xs text-ash-500">
                        {getProductsByCategory(category.id).length} products
                      </p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="shrink-0 text-ash-400 transition-colors group-hover:text-mocha-500"
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Supplies strip */}
          <div className="mt-4 border border-mocha-200 bg-white p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="section-eyebrow mb-2">Tools &amp; Supplies</p>
                <h3 className="font-display text-2xl font-light text-ash-900">
                  Salon essentials, all in one place
                </h3>
                <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-ash-500">
                  Pliers, heat connectors, keratin, tapes, preloaded nano rings, adhesives and
                  tweezers to keep the chair moving.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {supplyCategories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/catalog/${category.id}`}
                    className="border border-mocha-200 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-ash-700 transition-colors hover:border-ash-900 hover:text-ash-900"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Lash strip */}
          <div className="mt-4 border border-mocha-200 bg-white p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="section-eyebrow mb-2">Eyelash Trays</p>
                <h3 className="font-display text-2xl font-light text-ash-900">
                  Fairy, Russian, Classic &amp; Ezcurl
                </h3>
                <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-ash-500">
                  C &amp; D curl trays for every set — wispy spikes, velvet volume fans, clean 1:1
                  definition and rapid auto-blooming.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {lashCategories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/catalog/${category.id}`}
                    className="border border-mocha-200 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-ash-700 transition-colors hover:border-ash-900 hover:text-ash-900"
                  >
                    {category.name.replace(' Lashes', '')}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="bg-ivory py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-eyebrow mb-3">Salon Favourites</p>
                <h2 className="section-heading">Trade Bestsellers</h2>
              </div>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-ash-600 transition-colors hover:text-ash-900"
              >
                View all products <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {featured.map((product) => {
                const category = getCategoryById(product.categoryId);
                return (
                  <Link
                    key={product.id}
                    href={productHref(product)}
                    className="group flex flex-col border border-mocha-200 bg-white transition-all duration-300 hover:border-mocha-400 hover:shadow-md"
                  >
                    <div className="relative aspect-square overflow-hidden bg-ivory-dark">
                      <Image
                        src={productImage(product)}
                        alt={product.imageAlt}
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className={`transition-transform duration-700 group-hover:scale-[1.03] ${
                          product.department !== 'extensions' ? 'object-contain p-6' : 'object-cover'
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1 p-4">
                      <p className="text-[9px] uppercase tracking-widest text-mocha-600">
                        {category?.name}
                      </p>
                      <h3 className="font-display text-base font-medium leading-snug text-ash-900">
                        {product.name}
                      </h3>
                      <p className="mt-auto pt-2 text-sm text-ash-800">
                        {formatPrice(product.basePrice, product.currency)}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* USP strip */}
      <section className="bg-ash-900 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
            {USP.map((usp) => (
              <div key={usp.title} className="space-y-2">
                <h3 className="font-display text-xl font-medium text-ivory">{usp.title}</h3>
                <p className="font-body text-sm font-light leading-relaxed text-ash-400">
                  {usp.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ivory py-24 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <div className="ornament-divider">
            <span className="font-display text-lg italic text-mocha-300">✦</span>
          </div>
          <p className="section-eyebrow mb-4">Exclusively for Professionals</p>
          <h2 className="section-heading mb-6">Ready to stock your salon?</h2>
          <p className="mb-8 font-body font-light leading-relaxed text-ash-500">
            Apply for a free trade account for wholesale pricing, priority stock access and
            dedicated account support.
          </p>
          <Link href="/trade-account" className="btn-primary inline-block">
            Apply Today
          </Link>
        </div>
      </section>
    </>
  );
}
