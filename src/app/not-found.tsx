import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-24">
      <div className="max-w-md text-center">
        <p className="section-eyebrow mb-3">404</p>
        <h1 className="font-display text-4xl font-light text-ash-900">Page not found</h1>
        <p className="mt-4 text-sm leading-relaxed text-ash-500">
          The page you were looking for has moved or never existed. The catalogue is still all here.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/catalog" className="btn-primary">
            Browse Catalogue
          </Link>
          <Link href="/" className="btn-secondary">
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
