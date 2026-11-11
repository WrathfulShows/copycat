'use client';

import React, { useMemo, useState } from 'react';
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
} from '@/data/products';
import ProductCard from '@/components/catalog/ProductCard';
import ProductModal from '@/components/catalog/ProductModal';
import CategoryFilter from '@/components/catalog/CategoryFilter';
import { useCart } from '@/context/CartContext';
import { Sparkles, Layers, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CatalogPage() {
  const [selectedDepartment, setSelectedDepartment] = useState<Department | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedCurl, setSelectedCurl] = useState<LashCurl | 'all'>('all');
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const { addItem, openCart } = useCart();

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Department
      if (selectedDepartment !== 'all' && product.department !== selectedDepartment) {
        return false;
      }
      // Category
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) {
        return false;
      }
      // Curl (for lashes)
      if (
        selectedCurl !== 'all' &&
        product.availableCurls &&
        !product.availableCurls.includes(selectedCurl)
      ) {
        return false;
      }
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesTagline = product.tagline.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesTagline) return false;
      }
      return true;
    });
  }, [selectedDepartment, selectedCategory, selectedCurl, searchQuery]);

  // Counts for filters
  const counts = useMemo(() => {
    const map: Partial<Record<CategoryId | 'all', number>> = {
      all: products.length,
    };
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
    const finalPrice = length
      ? getPriceForLength(product, length)
      : product.basePrice;

    // Unique cart item id based on options
    const variantId = `${product.id}-${shade ?? 'noshade'}-${length ?? 'nolength'}-${curl ?? 'nocurl'}`;

    addItem({
      id: variantId,
      name: product.name,
      price: finalPrice,
      currency: product.currency,
      quantity: 1,
      shade: shade ? getShadeById(shade)?.name : undefined,
      length: length ? `${length}"` : undefined,
      curl: curl ? curl : undefined,
    });

    openCart();
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 pb-24">
      {/* Catalog Header Banner */}
      <section className="bg-stone-900 text-stone-100 py-16 border-b border-amber-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300/80 hover:text-amber-200 mb-4 transition-colors"
            >
              <ArrowLeft size={14} /> Back to Home
            </Link>
            <h1 className="font-display text-4xl sm:text-5xl font-light tracking-tight text-white mb-4">
              Salon Professional <span className="italic text-amber-300">Catalogue</span>
            </h1>
            <p className="text-stone-300 font-body text-sm sm:text-base leading-relaxed font-light">
              Exclusive wholesale collection for licensed lash artists and hair extension specialists.
              Featuring 100% Remy Injection Tapes, Prebonds, Genius Wefts, Sew Ins, and precision C &amp; D curl Eyelash Trays.
            </p>
          </div>
        </div>
      </section>

      {/* Main Catalog View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Quick Department Switcher & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 border-b border-stone-200">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setSelectedDepartment('all');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all ${
                selectedDepartment === 'all'
                  ? 'bg-stone-900 text-amber-100 shadow-sm'
                  : 'bg-white border border-stone-300 text-stone-700 hover:border-stone-900'
              }`}
            >
              All Products ({products.length})
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('extensions');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                selectedDepartment === 'extensions'
                  ? 'bg-amber-950 text-amber-100 shadow-sm'
                  : 'bg-white border border-stone-300 text-stone-700 hover:border-stone-900'
              }`}
            >
              <Layers size={14} /> Hair Extensions
            </button>
            <button
              onClick={() => {
                setSelectedDepartment('lashes');
                setSelectedCategory('all');
              }}
              className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                selectedDepartment === 'lashes'
                  ? 'bg-stone-900 text-amber-100 shadow-sm'
                  : 'bg-white border border-stone-300 text-stone-700 hover:border-stone-900'
              }`}
            >
              <Sparkles size={14} /> Eyelash Trays (C &amp; D Curl)
            </button>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search by method, curl, shade..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-9 text-xs bg-white border border-stone-300 rounded-none focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900"
            />
            <SlidersHorizontal
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            />
          </div>
        </div>

        {/* Eyelash Curl Quick Filter (shown when viewing lashes or all) */}
        {(selectedDepartment === 'lashes' || selectedDepartment === 'all') && (
          <div className="py-4 flex flex-wrap items-center gap-3 text-xs border-b border-stone-200">
            <span className="font-semibold tracking-widest uppercase text-stone-500">
              Filter Eyelash Curl:
            </span>
            {['all' as const, 'C Curl' as const, 'D Curl' as const].map((curl) => (
              <button
                key={curl}
                onClick={() => setSelectedCurl(curl)}
                className={`px-3 py-1 font-semibold uppercase tracking-wider rounded border transition-colors ${
                  selectedCurl === curl
                    ? 'border-stone-900 bg-stone-900 text-amber-100'
                    : 'border-stone-300 bg-white text-stone-600 hover:border-stone-900'
                }`}
              >
                {curl === 'all' ? 'All Curls' : curl}
              </button>
            ))}
          </div>
        )}

        {/* 2-Column Layout: Sidebar Filters + Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white p-6 border border-stone-200">
              <CategoryFilter
                selectedCategory={selectedCategory}
                selectedDepartment={selectedDepartment}
                onSelectCategory={setSelectedCategory}
                onSelectDepartment={setSelectedDepartment}
                counts={counts}
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
                Displaying {filteredProducts.length} items
              </span>
              <span className="text-xs text-amber-800 font-medium tracking-wider uppercase">
                Trade Wholesale Pricing
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white p-12 text-center border border-stone-200 space-y-4">
                <p className="font-display text-xl text-stone-800">
                  No products matched your selected filters.
                </p>
                <p className="text-stone-500 text-xs">
                  Try clearing your search query or switching departments.
                </p>
                <button
                  onClick={() => {
                    setSelectedDepartment('all');
                    setSelectedCategory('all');
                    setSelectedCurl('all');
                    setSearchQuery('');
                  }}
                  className="px-6 py-2.5 bg-stone-900 text-amber-100 text-xs uppercase tracking-widest font-semibold"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenModal={setModalProduct}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
