import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/ui/PageHero';
import { categories, getProductsByCategory, productImage } from '@/data/products';

export const metadata: Metadata = {
  title: 'About CopyCat',
  description:
    'CopyCat Hair Extensions supplies professional human hair extensions and lash trays to salons and stylists across Ireland and the UK.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const hairCategory = categories.find((c) => c.department === 'extensions');

  return (
    <div className="min-h-screen bg-ivory">
      <PageHero
        eyebrow="Our Story"
        title="Built for the Salon Floor"
        intro="CopyCat is a trade supplier of human hair extensions and lash trays for salons, mobile stylists and academies in Ireland and the UK. We keep the range tight, the pricing clear and the stock ready to install."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {hairCategory && (
            <div className="relative aspect-[4/5] overflow-hidden border border-mocha-200 bg-ivory-dark">
              <Image
                src={productImage(getProductsByCategory(hairCategory.id)[0])}
                alt="CopyCat human hair extensions on a hanger"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="space-y-6 text-sm leading-relaxed text-ash-700">
            <p className="font-display text-2xl font-light leading-snug text-ash-900">
              We started CopyCat because ordering professional hair should not be a gamble.
            </p>
            <p>
              Extensions are a client-retention product. If a shade reads wrong under salon light
              or a weft sheds during the first wash, the stylist carries that cost. Our range is
              built around that reality: cuticle-aligned Remy hair, consistent shade references,
              and formats that match how Irish and UK stylists actually install.
            </p>
            <p>
              The catalogue covers four extension methods — injection tapes, prebonds, genius wefts
              and sew-ins — in a working range of ten shades, plus C &amp; D curl lash trays for
              fairy, russian, classic and ezcurl sets. Every hair shade has a reference photo so you
              can match before you order.
            </p>
            <p>
              Trade accounts are free. Colour matching by photo is part of the service. If you are
              not sure which method or shade is right for a client, ask us before you buy.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/catalog" className="btn-primary">
                Browse the Catalogue
              </Link>
              <Link href="/colour-match" className="btn-secondary">
                Colour Match Help
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-mocha-200 pt-12 md:grid-cols-3">
          {[
            {
              title: 'Trade only',
              body: 'We supply salons, stylists and training academies, not the general public. That keeps pricing and stock focused on professional use.',
            },
            {
              title: 'Honest range',
              body: 'Ten shades, four methods, four lash styles. No padded catalogue and no invented variants — if it is listed, it is orderable.',
            },
            {
              title: 'Direct support',
              body: 'Questions go to the same small team that packs the orders. Colour matching, install queries and reorders are handled by email.',
            },
          ].map((item) => (
            <div key={item.title}>
              <h2 className="font-display text-xl font-medium text-ash-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ash-600">{item.body}</p>
            </div>
          ))}
        </div>

        <p className="mt-16 border border-mocha-200 bg-white p-6 text-xs leading-relaxed text-ash-500">
          <strong className="font-medium text-ash-700">Note for the owner:</strong> this page is
          placeholder copy describing the range truthfully. Replace the story, company history and
          any certification claims with your own details before launch.
        </p>
      </div>
    </div>
  );
}
