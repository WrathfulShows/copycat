'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { useConsent } from './ConsentProvider';

export default function CookieBanner() {
  const { bannerOpen, acceptAll, essentialOnly } = useConsent();
  const bannerRef = useRef<HTMLDivElement>(null);

  // Reserve space at the bottom so the fixed banner can never sit on top of a
  // form control (the checkout submit button, in particular).
  useEffect(() => {
    if (!bannerOpen) return;

    const previous = document.body.style.paddingBottom;
    const apply = () => {
      const height = bannerRef.current?.offsetHeight ?? 0;
      document.body.style.paddingBottom = height ? `${height + 16}px` : previous;
    };

    apply();
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(apply);
    if (observer && bannerRef.current) observer.observe(bannerRef.current);

    return () => {
      observer?.disconnect();
      document.body.style.paddingBottom = previous;
    };
  }, [bannerOpen]);

  if (!bannerOpen) return null;

  return (
    <div
      ref={bannerRef}
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-30 mx-auto max-w-3xl border border-mocha-300 bg-ivory p-5 shadow-xl sm:inset-x-6 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-mocha-600" aria-hidden="true" />
          <div>
            <p className="font-display text-lg text-ash-900">Cookies</p>
            <p className="mt-1 max-w-xl font-body text-xs leading-relaxed text-ash-600">
              Essential cookies keep your bag working. With your permission we also use analytics
              cookies to see which products salons look at. You can change this any time via
              &ldquo;Cookie settings&rdquo; in the footer.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:w-44">
          <button type="button" onClick={acceptAll} className="btn-primary py-2.5 text-center">
            Accept all
          </button>
          <button
            type="button"
            onClick={essentialOnly}
            className="btn-secondary py-2.5 text-center"
          >
            Essential only
          </button>
          <Link
            href="/privacy"
            className="text-center font-body text-[11px] uppercase tracking-wider text-ash-500 underline-offset-2 hover:text-ash-800 hover:underline"
          >
            Read the policy
          </Link>
        </div>
      </div>
    </div>
  );
}
