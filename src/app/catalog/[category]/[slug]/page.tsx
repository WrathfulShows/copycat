import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import {
  products,
  getProductBySlug,
  getCategoryBySlug,
  getCategoryById,
  getShadeById,
  orderedShades,
  productSlug,
  productImage,
  formatPrice,
  getPriceForLength,
  lengthOptions,
  type CategoryId,
} from '@/data/products';
import ProductBuy from '@/components/product/ProductBuy';

const SITE_URL = 'https://copycathair.ie';

export function generateStaticParams() {
  return products.map((product) => ({
    category: product.categoryId,
    slug: productSlug(product),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, slug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) return { title: 'Product not found' };

  const product = getProductBySlug(category.id as CategoryId, slug);
  if (!product) return { title: 'Product not found' };

  const image = productImage(product);
  const description = `${product.tagline} ${product.description}`.slice(0, 300);

  return {
    title: product.name,
    description,
    alternates: { canonical: `/catalog/${category.id}/${slug}` },
    openGraph: {
      type: 'website',
      title: `${product.name} — CopyCat Hair Extensions`,
      description,
      url: `/catalog/${category.id}/${slug}`,
      images: [{ url: image, alt: product.imageAlt }],
    },
  };
}

const CURRENCY_SYMBOL: Record<string, string> = { EUR: '€', GBP: '£' };

export default async function ProductPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const product = getProductBySlug(category.id as CategoryId, slug);
  if (!product) notFound();

  const parentCategory = getCategoryById(product.categoryId);
  const lowestPrice = product.availableLengths?.length
    ? Math.min(...product.availableLengths.map((length) => getPriceForLength(product, length)))
    : product.basePrice;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: [SITE_URL + productImage(product)],
    sku: product.id,
    brand: { '@type': 'Brand', name: 'CopyCat Hair Extensions' },
    category: parentCategory?.name,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: product.currency,
      lowPrice: (lowestPrice / 100).toFixed(2),
      highPrice: (lowestPrice / 100).toFixed(2),
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'CopyCat Hair Extensions' },
      ...(product.availableShades?.length
        ? {
            offerCount: product.availableShades.length,
          }
        : {}),
    },
  };

  const specs = Object.entries(product.specs).filter(([, value]) => Boolean(value));

  const specLabels: Record<string, string> = {
    material: 'Material',
    origin: 'Origin',
    weight: 'Weight',
    quantity: 'Quantity',
    application: 'Application',
    curl: 'Curl',
    thickness: 'Thickness',
    lengths: 'Lengths',
    tray: 'Tray',
  };

  const related = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-ivory pb-24">
      <script
        type="application/ld+json"
        // Product data comes from the local catalogue file, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-[11px] uppercase tracking-wider">
          <ol className="flex flex-wrap items-center gap-2 text-ash-500">
            <li>
              <Link href="/catalog" className="hover:text-ash-900">
                Catalogue
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/catalog/${category.id}`} className="hover:text-ash-900">
                {category.name}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ash-900">{product.name}</li>
          </ol>
        </nav>

        <ProductBuy product={product} />

        {/* Specs */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-mocha-200 pt-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-light text-ash-900">Specification</h2>
            <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2">
              {specs.map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-baseline justify-between gap-4 border-b border-mocha-100 py-3"
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                    {specLabels[key] ?? key}
                  </dt>
                  <dd className="text-right text-sm text-ash-800">{value}</dd>
                </div>
              ))}
              {product.availableLengths?.length ? (
                <div className="flex items-baseline justify-between gap-4 border-b border-mocha-100 py-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                    Prices by length
                  </dt>
                  <dd className="text-right text-sm text-ash-800">
                    {product.availableLengths
                      .map((length) => {
                        const opt = lengthOptions.find((l) => l.inches === length);
                        return `${opt?.label ?? `${length}"`} ${formatPrice(
                          getPriceForLength(product, length),
                          product.currency
                        )}`;
                      })
                      .join(' · ')}
                  </dd>
                </div>
              ) : null}
            </dl>

            {product.availableShades?.length ? (
              <div className="mt-8">
                <h3 className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                  Available shades
                </h3>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ash-700">
                  {orderedShades(product.availableShades).map((id) => {
                    const shade = getShadeById(id);
                    if (!shade) return null;
                    return (
                      <li key={id} className="flex items-center gap-2">
                        <span
                          className="inline-block h-3 w-3 rounded-full ring-1 ring-inset ring-black/10"
                          style={{ backgroundColor: shade.hex }}
                          aria-hidden="true"
                        />
                        {shade.name}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="border border-mocha-200 bg-white p-6">
            <h2 className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
              Trade notes
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ash-700">
              <li>Trade pricing in EUR, VAT included.</li>
              <li>Free delivery on orders over €150 to Ireland &amp; the UK.</li>
              <li>Colour matching support by photo — see our colour match service.</li>
              <li>
                Not sure which format suits your client?{' '}
                <Link href="/contact" className="text-mocha-600 underline hover:text-ash-900">
                  Talk to us
                </Link>
                .
              </li>
            </ul>
            <p className="mt-6 border-t border-mocha-100 pt-4 text-xs text-ash-500">
              Prices shown are wholesale and subject to confirmation on your trade account.
              {CURRENCY_SYMBOL[product.currency]} amounts are displayed including VAT.
            </p>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-mocha-200 pt-10">
            <h2 className="font-display text-2xl font-light text-ash-900">
              More {parentCategory?.name.toLowerCase()}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/catalog/${item.categoryId}/${productSlug(item)}`}
                    className="inline-block border border-mocha-200 bg-white px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-ash-700 transition-colors hover:border-ash-900 hover:text-ash-900"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-12">
          <Link
            href={`/catalog/${category.id}`}
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-ash-600 transition-colors hover:text-ash-900"
          >
            <ArrowLeft size={14} /> Back to {category.name}
          </Link>
        </div>
      </div>
    </div>
  );
}
