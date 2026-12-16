import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
  type CategoryId,
} from '@/data/products';
import ProductGrid from '@/components/catalog/ProductGrid';

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: 'Collection not found' };

  return {
    title: category.name,
    description: `${category.description}. Trade wholesale pricing in EUR for salons and stylists in Ireland and the UK.`,
    alternates: { canonical: `/catalog/${category.id}` },
    openGraph: {
      title: `${category.name} — CopyCat Hair Extensions`,
      description: category.description,
      url: `/catalog/${category.id}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.id as CategoryId);
  const siblings = categories.filter(
    (c) => c.department === category.department && c.id !== category.id
  );
  const isLashes = category.department === 'lashes';
  const departmentLabel = isLashes
    ? 'Eyelash Trays'
    : category.department === 'accessories'
      ? 'Tools & Supplies'
      : 'Hair Extensions';

  return (
    <div className="min-h-screen bg-ivory pb-24">
      <section className="border-b border-mocha-200 bg-ash-900 py-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/catalog"
            className="mb-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest2 text-mocha-300 transition-colors hover:text-mocha-200"
          >
            <ArrowLeft size={14} /> All products
          </Link>
          <p className="section-eyebrow text-mocha-300">
            {departmentLabel}
          </p>
          <h1 className="mt-2 font-display text-4xl font-light tracking-tight text-ivory sm:text-5xl">
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-ash-300 sm:text-base">
            {category.description}.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 border-b border-mocha-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs uppercase tracking-wider text-ash-500">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-mocha-600">
            Trade wholesale pricing · incl. VAT
          </span>
        </div>

        <ProductGrid
          products={products}
          emptyMessage={`No ${category.name.toLowerCase()} in stock right now.`}
        />

        {siblings.length > 0 && (
          <div className="mt-16 border-t border-mocha-200 pt-8">
            <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-ash-500">
              Also in {departmentLabel.toLowerCase()}
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblings.map((sibling) => (
                <Link
                  key={sibling.id}
                  href={`/catalog/${sibling.id}`}
                  className="border border-mocha-200 bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-ash-700 transition-colors hover:border-ash-900 hover:text-ash-900"
                >
                  {sibling.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
