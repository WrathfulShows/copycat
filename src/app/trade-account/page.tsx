import type { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import { SUPPORT_EMAIL, SUPPORT_PHONE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Trade Account',
  description:
    'Apply for a CopyCat trade account for wholesale hair extension and lash pricing, priority stock and colour matching support.',
  alternates: { canonical: '/trade-account' },
};

const BENEFITS = [
  {
    title: 'Wholesale pricing',
    body: 'Trade rates on the full catalogue, with VAT included in every listed price.',
  },
  {
    title: 'Colour matching support',
    body: 'Send a client photo and we will shortlist the closest shades from the current palette.',
  },
  {
    title: 'Priority stock',
    body: 'Account holders are notified first when new lengths and lash trays land.',
  },
];

export default function TradeAccountPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PageHero
        eyebrow="For Salons & Stylists"
        title="Apply for a Trade Account"
        intro="CopyCat supplies professional hair extension and lash stock to salons, mobile stylists and academies across Ireland and the UK. Tell us about your business and we will set up your account."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-light text-ash-900">What you get</h2>
            <ul className="mt-6 space-y-5">
              {BENEFITS.map((benefit) => (
                <li key={benefit.title} className="border-l-2 border-mocha-300 pl-5">
                  <h3 className="font-display text-lg font-medium text-ash-900">{benefit.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ash-600">{benefit.body}</p>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl font-light text-ash-900">
              How to apply
            </h2>
            <ol className="mt-6 space-y-4 text-sm leading-relaxed text-ash-700">
              <li className="flex gap-4">
                <span className="font-display text-xl text-mocha-500">01</span>
                <p>
                  Email us from your business address with your salon name, website or socials,
                  and your qualification or insurance body.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="font-display text-xl text-mocha-500">02</span>
                <p>
                  We confirm your details and activate trade pricing. There is no fee and no
                  minimum order to apply.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="font-display text-xl text-mocha-500">03</span>
                <p>
                  Place your first order online or by email. Colour matching photos are welcome
                  before you buy.
                </p>
              </li>
            </ol>
          </div>

          <aside className="h-fit border border-mocha-200 bg-white p-8">
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
              Apply now
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ash-700">
              Online applications are not open yet — the account portal is part of the next build
              phase. In the meantime, email us and we will set your account up manually.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=Trade%20account%20application`}
              className="btn-primary mt-6 inline-block w-full text-center"
            >
              Email the Trade Team
            </a>
            <p className="mt-4 text-xs text-ash-500">
              {SUPPORT_EMAIL} · {SUPPORT_PHONE}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
