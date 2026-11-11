import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const CATEGORIES = [
  {
    label: 'Tape-In',
    description: 'Seamless & reusable',
    href: '/catalog/tape-in',
    color: 'bg-mocha-100',
  },
  {
    label: 'Weft / Weave',
    description: 'Hand-tied & machine weft',
    href: '/catalog/weft',
    color: 'bg-champagne/40',
  },
  {
    label: 'Micro-Ring',
    description: 'No heat, no glue',
    href: '/catalog/micro-ring',
    color: 'bg-ash-100',
  },
  {
    label: 'Clip-In',
    description: 'Instant volume',
    href: '/catalog/clip-in',
    color: 'bg-mocha-50',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-[85vh] flex items-end pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #E8D6C4 0%, #FAF7F2 60%, #F2EBE0 100%)' }}
      >
        {/* Decorative background text */}
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
          aria-hidden="true"
        >
          <span
            className="font-display text-[22vw] font-semibold leading-none tracking-tight"
            style={{ color: 'rgba(173,126,80,0.06)', userSelect: 'none' }}
          >
            HAIR
          </span>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-4">Trade Wholesale Supplier</p>
            <h1 className="font-display text-6xl md:text-8xl font-light leading-[0.9] text-ash-900 mb-6">
              Premium<br />
              <em className="font-normal text-mocha-500">Hair</em><br />
              Extensions
            </h1>
            <p className="font-body text-ash-600 text-base font-light leading-relaxed mb-8 max-w-md">
              Wholesale-grade tape-in, weft, micro-ring and clip-in extensions.
              Exclusively for salons &amp; professional stylists.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog" className="btn-primary">
                Shop Extensions
              </Link>
              <Link href="/trade-account" className="btn-secondary">
                Apply for Trade Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="bg-ivory-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-eyebrow mb-3">Browse by Method</p>
            <h2 className="section-heading">Find Your Extension</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className={`group relative ${cat.color} p-8 aspect-square flex flex-col justify-end transition-all duration-300 hover:shadow-md`}
              >
                <div>
                  <h3 className="font-display text-2xl font-medium text-ash-900">{cat.label}</h3>
                  <p className="text-xs font-body text-ash-500 mt-1">{cat.description}</p>
                </div>
                <ArrowRight
                  size={16}
                  className="absolute top-5 right-5 text-ash-400 group-hover:text-mocha-500 transition-colors"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* USP strip */}
      <section className="bg-ash-900 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { title: '100% Remy Human Hair', body: 'Ethically sourced, cuticle-aligned for longevity and natural movement.' },
              { title: 'Trade Pricing', body: 'Competitive wholesale rates available on approved trade accounts.' },
              { title: 'Next-Day Delivery', body: 'Order before 2 pm for next-day delivery across Ireland &amp; UK.' },
            ].map((usp) => (
              <div key={usp.title} className="space-y-2">
                <h3 className="font-display text-xl font-medium text-ivory">{usp.title}</h3>
                <p
                  className="text-ash-400 text-sm font-body font-light leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: usp.body }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ivory py-24 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="ornament-divider">
            <span className="text-mocha-300 font-display italic text-lg">✦</span>
          </div>
          <p className="section-eyebrow mb-4">Exclusively for Professionals</p>
          <h2 className="section-heading mb-6">Ready to stock your salon?</h2>
          <p className="text-ash-500 font-body font-light mb-8 leading-relaxed">
            Apply for a free trade account and unlock wholesale pricing,
            priority stock access, and dedicated account support.
          </p>
          <Link href="/trade-account" className="btn-primary inline-block">
            Apply Today
          </Link>
        </div>
      </section>
    </>
  );
}
