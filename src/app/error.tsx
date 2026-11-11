'use client';

import Link from 'next/link';
import { SUPPORT_EMAIL } from '@/lib/config';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-24">
      <div className="max-w-md text-center">
        <p className="section-eyebrow mb-3">Something went wrong</p>
        <h1 className="font-display text-4xl font-light text-ash-900">We hit a snag</h1>
        <p className="mt-4 text-sm leading-relaxed text-ash-500">
          This page could not load. Try again, or head back to the catalogue. If it keeps happening,
          please email {SUPPORT_EMAIL}.
        </p>
        {error.digest && (
          <p className="mt-3 font-mono text-[11px] text-ash-400">Reference: {error.digest}</p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="btn-primary">
            Try Again
          </button>
          <Link href="/catalog" className="btn-secondary">
            Browse Catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
