'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  products,
  Product,
  CategoryId,
  Department,
  ShadeId,
  LengthInches,
  LashCurl,
  getPriceForLength,
  getShadeById,
  getCategoryById,
  productImage,
} from '@/data/products';
import ProductCard from '@/components/catalog/ProductCard';
import CategoryFilter from '@/components/catalog/CategoryFilter';
import { useCart } from '@/context/CartContext';
import { Sparkles, Layers, Search, ArrowLeft, Wrench } from 'lucide-react';

interface CatalogViewProps {
  initialDepartment?: Department | 'all';
}

export default function CatalogView({ initialDepartment = 'all' }: CatalogViewProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<Department | 'all'>(
    initialDepartment
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedCurl, setSelectedCurl] = useState<LashCurl | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { addItem, openCart } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedDepartment !== 'all' && product.department !== selectedDepartment) return false;
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) return false;
      if (
        selectedCurl !== 'all' &&
        product.availableCurls &&
        !product.availableCurls.includes(selectedCurl)
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.tagline.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedDepartment, selectedCategory, selectedCurl, searchQuery]);

  const counts = useMemo(() => {
    const map: Partial<Record<CategoryId | 'all', number>> = { all: products.length };
    products.forEach((p) => {
      map[p.categoryId] = (map[p.categoryId] ?? 0) + 1;
    });
    return map;
  }, []);

  const handleAddToCart = (
    product: Product,
    shade: ShadeId | null,
    length: LengthInches | null,
    curl: LashCurl | null
  ) => {
    const finalPrice = length ? getPriceForLength(product, length) : product.basePrice;

    addItem({
      productId: product.id,
      id: `${product.id}-${shade ?? 'noshade'}-${length ?? 'nolength'}-${curl ?? 'nocurl'}`,
      name: product.name,
      price: finalPrice,
      currency: 'EUR',
      quantity: 1,
      imageUrl: productImage(product, shade),
      shade: shade ? getShadeById(shade)?.name : undefined,
      shadeId: shade ?? undefined,
      length: length ? `${length}"` : undefined,
      lengthInches: length ?? undefined,
      curl: curl ?? undefined,
      curlValue: curl ?? undefined,
    });

    openCart();
  };

  const resetFilters = () => {
    setSelectedDepartment('all');
    setSelectedCategory('all');
    setSelectedCurl('all');
    setSearchQuery('');
  };

  const category = selectedCategory === 'all' ? undefined : getCategoryById(selectedCategory);
  const showCurlFilter = selectedDepartment === 'all' || selectedDepartment === 'lashes';

  return (
    <div className="min-h-screen bg-ivory pb-24">
      <section className="border-b border-mocha-200 bg-ash-900 py-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest2 text-mocha-300 transition-colors hover:text-mocha-200"
            >
              <ArrowLeft size={14} /> Back to Home
            </Link>
            <h1 className="font-display text-4xl font-light tracking-tight text-ivory sm:text-5xl">
              Salon Professional <em className="italic text-mocha-300">Catalogue</em>
            </h1>
            <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-ash-300 sm:text-base">
              Wholesale collection for licensed lash artists and hair extension specialists:
              injection tapes, prebonds, genius wefts and sew-ins, plus precision C &amp; D curl
              lash trays.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-mocha-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setSelectedDepartment('all');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedDepartment === 'all'
                  ? 'bg-ash-900 text-ivory'
                  : 'border border-mocha-200 bg-white text-ash-700 hover:border-ash-900'
              }`}
            >
              All Products ({products.length})
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('extensions');
                setSelectedCategory('all');
              }}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedDepartment === 'extensions'
                  ? 'bg-ash-900 text-ivory'
                  : 'border border-mocha-200 bg-white text-ash-700 hover:border-ash-900'
              }`}
            >
              <Layers size={14} /> Hair Extensions
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('lashes');
                setSelectedCategory('all');
              }}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedDepartment === 'lashes'
                  ? 'bg-ash-900 text-ivory'
                  : 'border border-mocha-200 bg-white text-ash-700 hover:border-ash-900'
              }`}
            >
              <Sparkles size={14} /> Eyelash Trays
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('accessories');
                setSelectedCategory('all');
              }}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedDepartment === 'accessories'
                  ? 'bg-ash-900 text-ivory'
                  : 'border border-mocha-200 bg-white text-ash-700 hover:border-ash-900'
              }`}
            >
              <Wrench size={14} /> Tools &amp; Supplies
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <DirectionalSearch />
            <input
              type="text"
              placeholder="Search method, curl, shade…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-mocha-200 bg-white py-2.5 pl-9 pr-4 text-xs text-ash-900 transition-colors focus:border-ash-900 focus:outline-none"
            />
          </div>
        </div>

        {showCurlFilter && (
          <div className="flex flex-wrap items-center gap-3 border-b border-mocha-200 py-4 text-xs">
            <span className="font-semibold uppercase tracking-widest text-ash-500">
              Lash curl
            </span>
            {(['all', 'C Curl', 'D Curl'] as const).map((curl) => (
              <button
                key={curl}
                onClick={() => setSelectedCurl(curl)}
                className={`border px-3 py-1 font-semibold uppercase tracking-wider transition-colors ${
                  selectedCurl === curl
                    ? 'border-ash-900 bg-ash-900 text-ivory'
                    : 'border-mocha-200 bg-white text-ash-600 hover:border-ash-900'
                }`}
              >
                {curl === 'all' ? 'All curls' : curl}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="sticky top-24 border border-mocha-200 bg-white p-6">
              <CategoryFilter
                selectedCategory={selectedCategory}
                selectedDepartment={selectedDepartment}
                onSelectCategory={setSelectedCategory}
                onSelectDepartment={setSelectedDepartment}
                counts={counts}
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-ash-500">
                {category ? category.name : 'All products'} · {filteredProducts.length} items
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-mocha-600">
                Trade wholesale pricing
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="space-y-4 border border-mocha-200 bg-white p-12 text-center">
                <p className="font-display text-xl text-ash-800">
                  No products matched your filters.
                </p>
                <p className="text-xs text-ash-500">
                  Try clearing your search or switching department.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-ash-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-ivory"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DirectionalSearch() {
  return (
    <Search
      size={14}
      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ash-400"
      aria-hidden="true"
    />
  );
}
