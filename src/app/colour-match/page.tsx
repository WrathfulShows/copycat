import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import { SUPPORT_EMAIL } from '@/lib/config';
import { shades, PALETTE_IMAGE } from '@/data/products';

export const metadata: Metadata = {
  title: 'Colour Matching',
  description:
    'Match your client to a CopyCat shade using our ten-shade reference palette. Send a photo for a personal shortlist before you order.',
  alternates: { canonical: '/colour-match' },
};

export default function ColourMatchPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PageHero
        eyebrow="Shade Reference"
        title="Colour Matching"
        intro="Every shade in the range has a reference photograph taken on a white background. Use the palette to narrow your choice, then send a client photo if you want a second opinion."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {shades.map((shade) => (
            <div key={shade.id} className="border border-mocha-200 bg-white">
              <div className="relative aspect-square overflow-hidden bg-ivory-dark">
                <Image
                  src={shade.image}
                  alt={`${shade.name} hair extensions reference photo`}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-3 w-3 shrink-0 rounded-full ring-1 ring-inset ring-black/10"
                    style={{ backgroundColor: shade.hex }}
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-sm font-medium text-ash-900">{shade.name}</h2>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ash-500">{shade.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-mocha-200 bg-white p-4">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-ash-500">
            Full palette overview
          </p>
          <Image
            src={PALETTE_IMAGE}
            alt="CopyCat ten-shade colour palette overview"
            width={760}
            height={420}
            className="h-auto w-full"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-light text-ash-900">How to match</h2>
            <ol className="mt-6 space-y-5 text-sm leading-relaxed text-ash-700">
              <li className="flex gap-4">
                <span className="font-display text-xl text-mocha-500">01</span>
                <p>
                  Photograph the client&apos;s hair in daylight, from the back and at the root. Avoid
                  salon lighting and filters — both shift tone.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="font-display text-xl text-mocha-500">02</span>
                <p>
                  Compare against the palette above. Most clients sit between two references; note
                  both rather than forcing a single match.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="font-display text-xl text-mocha-500">03</span>
                <p>
                  Blend or root-shadow where the natural hair is darker than the ends. The
                  blended references (#4-8 and #8-16) are built for this.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="font-display text-xl text-mocha-500">04</span>
                <p>
                  Still unsure? Email the photo to our team and we will reply with a shortlist from
                  current stock.
                </p>
              </li>
            </ol>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=Colour%20match%20request`}
                className="btn-primary"
              >
                Send a Photo for Matching
              </a>
              <Link href="/catalog" className="btn-secondary">
                Shop Shades
              </Link>
            </div>
          </div>

          <aside className="h-fit border border-mocha-200 bg-white p-6">
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
              Before you order
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ash-700">
              <li>Photos are indicative. Slight variation between batches is normal.</li>
              <li>Human hair can be toned by a qualified colourist, but always strand test.</li>
              <li>Order a single pack first for a new shade or client.</li>
              <li>Returns are only accepted on unopened, uninstalled hair.</li>
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}
