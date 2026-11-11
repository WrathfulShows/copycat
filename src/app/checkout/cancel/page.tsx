import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SUPPORT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Checkout cancelled',
  robots: { index: false, follow: false },
};

export default function CheckoutCancelPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-6 py-20">
      <div className="max-w-md space-y-5 text-center">
        <span className="block text-[11px] uppercase tracking-widest2 text-mocha-500">
          Checkout cancelled
        </span>
        <h1 className="font-display text-3xl font-light text-ash-900">No payment was taken</h1>
        <p className="text-sm leading-relaxed text-ash-500">
          Your bag is still saved. Return to the catalogue when you are ready, or email
          {SUPPORT_EMAIL} if you would rather order by invoice.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/checkout" className="btn-primary">
            Try Checkout Again
          </Link>
          <Link href="/catalog" className="btn-secondary inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
