import type { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms of sale for CopyCat Hair Extensions trade accounts, orders, pricing, delivery and returns.',
  alternates: { canonical: '/terms' },
};

const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'About these terms',
    paragraphs: [
      'These terms apply to every order placed with CopyCat Hair Extensions. By placing an order you confirm that you are ordering on behalf of a business and accept these terms.',
      'The legal entity name, registered address, company number and VAT number will be published here before the site takes orders.',
    ],
  },
  {
    heading: 'Trade accounts',
    paragraphs: [
      'CopyCat supplies professional salons, stylists and training academies. We may ask for evidence of qualification or insurance before activating an account and may decline or close an account at our discretion.',
      'You are responsible for keeping your account details accurate and for activity carried out under your account.',
    ],
  },
  {
    heading: 'Products and pricing',
    paragraphs: [
      'All prices are shown in euro (EUR) and include VAT at the current Irish rate. Prices are wholesale trade prices and may change without notice; the price shown at checkout applies to that order.',
      'Product photographs are reference images. Human hair shades and lash trays can vary slightly between batches. Lash tray images on this site are illustrative artwork, not photographs of the physical trays.',
      'We reserve the right to correct pricing or description errors. If an order has been placed at an incorrect price we will contact you before proceeding.',
    ],
  },
  {
    heading: 'Orders and payment',
    paragraphs: [
      'An order is an offer to buy. It is accepted when we confirm dispatch. Payment is taken on our payment provider’s hosted checkout page; card details are never collected by this website.',
    ],
  },
  {
    heading: 'Delivery',
    paragraphs: [
      'Delivery times and rates are set out on the Delivery & Returns page. Risk passes to you on delivery. Please inspect parcels on arrival and report damage or shortages within 48 hours.',
    ],
  },
  {
    heading: 'Returns',
    paragraphs: [
      'Unopened, uninstalled products may be returned within 14 days of delivery. Opened lash trays, and hair that has been cut, coloured, washed or installed, cannot be returned for hygiene and safety reasons.',
      'This does not affect your statutory rights where goods are faulty or not as described.',
    ],
  },
  {
    heading: 'Liability',
    paragraphs: [
      'Extensions and lashes must be installed and maintained by a competent professional following the manufacturer’s guidance and an appropriate patch test where relevant. We are not liable for damage caused by incorrect application, colouring or aftercare.',
      'Nothing in these terms excludes liability that cannot lawfully be excluded.',
    ],
  },
  {
    heading: 'Governing law',
    paragraphs: [
      'These terms are governed by the laws of Ireland and the Irish courts have exclusive jurisdiction over any dispute.',
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        intro="Working draft of the terms of sale. It must be reviewed by the business owner and their legal adviser before launch."
      />

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-medium text-ash-900">{section.heading}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-ash-700">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 border border-mocha-200 bg-white p-6 text-xs leading-relaxed text-ash-500">
          <strong className="font-medium text-ash-700">Owner action required:</strong> insert the
          legal entity name, registered address, company number, VAT number and contact details, and
          have these terms reviewed before the store accepts real payments. Last updated: draft,
          pre-launch.
        </p>
      </div>
    </div>
  );
}
