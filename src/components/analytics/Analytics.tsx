'use client';

import Script from 'next/script';
import { useConsent } from '@/components/consent/ConsentProvider';

/**
 * Google Analytics is loaded only when an ID is configured AND the visitor has
 * accepted analytics cookies. Without both, no third-party script exists on the
 * page at all. Wire other tags (Ads, Meta) through the same gate.
 */
export default function Analytics() {
  const { choice } = useConsent();
  const rawId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const id = rawId && /^[A-Z0-9-]{4,32}$/i.test(rawId) ? rawId : null;

  if (!id || choice !== 'all') return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
