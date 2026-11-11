import type { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import { SUPPORT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How CopyCat Hair Extensions collects, uses and protects personal data for trade accounts and online orders.',
  alternates: { canonical: '/privacy' },
};

const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      'CopyCat Hair Extensions supplies professional hair extensions and lash trays to salons and stylists in Ireland and the UK. This policy explains what personal data we collect, why we collect it and how long we keep it.',
      'Company registration number, registered address and VAT number will be published here before the site takes orders.',
    ],
  },
  {
    heading: 'What we collect',
    paragraphs: [
      'Contact details you give us: name, salon or business name, email address, phone number and delivery address.',
      'Order details: products ordered, order value, delivery address and order history.',
      'Technical data: the pages you visit and basic device information, collected only if you accept analytics cookies.',
      'We do not collect card numbers, expiry dates or security codes. Payments are handled entirely on our payment provider’s hosted page.',
    ],
  },
  {
    heading: 'Why we use it',
    paragraphs: [
      'To create and manage your trade account, process and deliver orders, handle returns, and provide colour matching or product support you ask for.',
      'To send order confirmations and dispatch notifications. Marketing emails are only sent if you opt in, and you can unsubscribe at any time.',
      'To meet legal obligations such as tax and accounting records.',
    ],
  },
  {
    heading: 'Payments',
    paragraphs: [
      'Card payments are processed by our payment provider on their own hosted checkout page. Your card details go directly to the provider and never pass through or are stored on this website.',
    ],
  },
  {
    heading: 'Sharing',
    paragraphs: [
      'We share only what is necessary with couriers (to deliver your order), our payment provider (to take payment) and our email provider (to send confirmations). We do not sell personal data.',
    ],
  },
  {
    heading: 'Retention',
    paragraphs: [
      'Order and invoice records are kept for the period required by Irish tax law. Account details are kept while your account is active and for a reasonable period afterwards. Analytics data is retained for a limited period if you have opted in.',
    ],
  },
  {
    heading: 'Your rights',
    paragraphs: [
      `Under GDPR you can ask for a copy of your data, ask us to correct or delete it, object to processing, or withdraw consent for analytics or marketing. Email ${SUPPORT_EMAIL} and we will respond within one month.`,
      'If you are unhappy with our response you can complain to the Data Protection Commission (dataprotection.ie).',
    ],
  },
  {
    heading: 'Cookies',
    paragraphs: [
      'Essential cookies keep your basket working. Analytics and marketing cookies are only set if you accept them. You can change your choice at any time with the \u201cCookie settings\u201d control in the footer, or through your browser settings.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        intro="This policy is a working draft. It describes the site as it is built and must be reviewed by the business owner with their legal adviser before launch."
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
          legal entity name, company number, registered address, VAT number and the named data
          controller, then have this policy reviewed before the store accepts real payments. Last
          updated: draft, pre-launch.
        </p>
      </div>
    </div>
  );
}
