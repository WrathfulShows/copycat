import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  backHref?: string;
  backLabel?: string;
}

export default function PageHero({
  eyebrow,
  title,
  intro,
  backHref,
  backLabel = 'Back',
}: PageHeroProps) {
  return (
    <section className="border-b border-mocha-200 bg-ash-900 py-16 text-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {backHref && (
            <Link
              href={backHref}
              className="mb-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest2 text-mocha-300 transition-colors hover:text-mocha-200"
            >
              <ArrowLeft size={14} /> {backLabel}
            </Link>
          )}
          {eyebrow && <p className="section-eyebrow mb-2 text-mocha-300">{eyebrow}</p>}
          <h1 className="font-display text-4xl font-light tracking-tight text-ivory sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-ash-300 sm:text-base">
              {intro}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
