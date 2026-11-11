import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers to common questions about CopyCat trade accounts, hair extension shades, lash trays, delivery times and returns.',
  alternates: { canonical: '/faq' },
};

const GROUPS: { heading: string; items: { q: string; a: string }[] }[] = [
  {
    heading: 'Ordering & trade accounts',
    items: [
      {
        q: 'Do I need a trade account to order?',
        a: 'CopyCat supplies professionals. You can browse the catalogue freely; a trade account is required to place wholesale orders. Applying is free — email us from your business address with your salon name and qualification or insurance body.',
      },
      {
        q: 'Are prices inclusive of VAT?',
        a: 'Yes. Every price shown is in EUR and includes VAT at the current Irish rate. Your invoice itemises VAT separately.',
      },
      {
        q: 'Is there a minimum order?',
        a: 'There is no minimum to apply for an account. We may set a small minimum for first orders to keep courier costs sensible; you will be told before you pay.',
      },
      {
        q: 'Do you sell to the public?',
        a: 'No. Our pricing and support are built for salons, stylists and training academies.',
      },
    ],
  },
  {
    heading: 'Hair extensions',
    items: [
      {
        q: 'Which extension method should I choose?',
        a: 'Injection tapes suit fine-to-medium hair and fast salon installs. Prebonds give 360° movement for individual placements. Genius wefts are the flattest option for beaded rows and can be cut anywhere. Sew-ins are for reinforced, high-volume installs. If you are unsure, tell us about the client and we will advise.',
      },
      {
        q: 'How many shades are in the range?',
        a: 'Ten working shades, coded #1 through #60b, including two blended references (#4-8 and #8-16). Each shade is named after its reference photo and shown in the colour match section.',
      },
      {
        q: 'Can the hair be coloured or toned?',
        a: 'It is human hair and can be toned by a qualified colourist. Always strand test first and avoid lifting the base colour. We cannot accept returns on hair that has been coloured, cut or installed.',
      },
      {
        q: 'How long does the hair last?',
        a: 'With correct aftercare, professional-grade Remy hair typically lasts 9–12 months depending on method, client hair health and home care. We do not quote a warranty on lifespan.',
      },
    ],
  },
  {
    heading: 'Lashes',
    items: [
      {
        q: 'What curls do you stock?',
        a: 'All four lash styles are available in C Curl and D Curl.',
      },
      {
        q: 'Are the lash tray photos real?',
        a: 'The tray images on this site are illustrative brand artwork, not photographs of the physical trays. Ask us for real photos of current stock before ordering if you need them.',
      },
    ],
  },
  {
    heading: 'Delivery & returns',
    items: [
      {
        q: 'How long does delivery take?',
        a: 'Orders placed before 2 pm are dispatched the same working day from Ireland. Typical delivery is 1–2 working days within Ireland and 2–4 working days to the UK.',
      },
      {
        q: 'What does delivery cost?',
        a: 'Delivery is free on trade orders over €150. Below that, a flat rate is shown at checkout before you pay.',
      },
      {
        q: 'Can I return hair extensions?',
        a: 'Unopened, uninstalled products in original packaging can be returned within 14 days of delivery. For hygiene reasons, opened lash trays and installed or altered hair cannot be returned. See the delivery and returns page for the full policy.',
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PageHero
        eyebrow="Support"
        title="Frequently Asked Questions"
        intro="Straight answers about accounts, shades, lash trays, delivery and returns. If your question is not here, email the team."
      />

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {GROUPS.map((group) => (
            <section key={group.heading}>
              <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-mocha-600">
                {group.heading}
              </h2>
              <div className="divide-y divide-mocha-100 border-y border-mocha-200">
                {group.items.map((item) => (
                  <details key={item.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-ash-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-mocha-600">
                      {item.q}
                      <span
                        className="text-lg text-mocha-500 transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ash-600">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 border border-mocha-200 bg-white p-8 text-center">
          <h2 className="font-display text-xl font-light text-ash-900">Still stuck?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ash-500">
            Email the trade team and we will answer within one working day.
          </p>
          <Link href="/contact" className="btn-primary mt-6 inline-block">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
