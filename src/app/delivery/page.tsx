import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import { SUPPORT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Delivery & Returns',
  description:
    'CopyCat delivery times and rates for Ireland and the UK, plus our returns policy for hair extensions and lash trays.',
  alternates: { canonical: '/delivery' },
};

export default function DeliveryPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PageHero
        eyebrow="Shipping & Aftercare"
        title="Delivery & Returns"
        intro="Dispatch from Ireland within 1–2 working days, free delivery over €150, and a 14-day return window on unopened stock."
      />

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <h2 className="font-display text-2xl font-light text-ash-900">Delivery</h2>
          <div className="mt-6 overflow-hidden border border-mocha-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-ivory-dark text-[10px] uppercase tracking-widest text-ash-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Destination</th>
                  <th className="px-5 py-3 font-semibold">Time</th>
                  <th className="px-5 py-3 font-semibold">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mocha-100 bg-white text-ash-700">
                <tr>
                  <td className="px-5 py-4">Ireland</td>
                  <td className="px-5 py-4">1–2 working days</td>
                  <td className="px-5 py-4">Free over €150, otherwise €7.50</td>
                </tr>
                <tr>
                  <td className="px-5 py-4">United Kingdom</td>
                  <td className="px-5 py-4">2–4 working days</td>
                  <td className="px-5 py-4">Free over €150, otherwise €12.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ash-500">
            Orders placed before 2 pm Irish time on a working day are dispatched the same day.
            Tracking is emailed when your parcel leaves us. These rates are indicative and are
            confirmed at checkout.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-light text-ash-900">Returns</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ash-700">
            <p>
              You may return unopened, uninstalled products in their original packaging within 14
              days of delivery for a refund. Email us first so we can issue return instructions.
            </p>
            <p>
              For hygiene and safety reasons we cannot accept returns on opened lash trays, hair
              that has been cut, coloured, washed or installed, or products damaged after delivery.
            </p>
            <p>
              If something arrives damaged or incorrect, contact us within 48 hours with photos and
              we will replace or refund it.
            </p>
            <p>
              Refunds are made to the original payment method within 10 working days of the return
              arriving and being inspected.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-light text-ash-900">Faults</h2>
          <p className="mt-4 text-sm leading-relaxed text-ash-700">
            If you believe a product is faulty, stop using it and email us with photos, your order
            number and the batch code from the packaging. We will work through it with you and, where
            appropriate, replace the item.
          </p>
        </section>

        <div className="mt-12 border border-mocha-200 bg-white p-8">
          <h2 className="font-display text-xl font-light text-ash-900">Need help with an order?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ash-500">
            Email <a href={`mailto:${SUPPORT_EMAIL}`} className="text-mocha-600 hover:text-ash-900">{SUPPORT_EMAIL}</a>{' '}
            with your order number.
          </p>
          <Link href="/contact" className="btn-secondary mt-5 inline-block">
            Contact the Team
          </Link>
        </div>
      </div>
    </div>
  );
}
