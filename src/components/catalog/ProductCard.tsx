'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Product,
  ShadeId,
  LengthInches,
  LashCurl,
  formatPrice,
  getPriceForLength,
  getShadeById,
  getCategoryById,
  productHref,
  productImage,
  defaultShadeFor,
  lengthOptions,
} from '@/data/products';
import ShadeSelector from './ShadeSelector';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (
    product: Product,
    shade: ShadeId | null,
    length: LengthInches | null,
    curl: LashCurl | null
  ) => void;
}

const BADGE_STYLES: Record<string, string> = {
  bestseller: 'bg-mocha-700 text-ivory',
  new: 'bg-ash-900 text-ivory',
  professional: 'bg-ivory-dark text-ash-800',
  'trade-exclusive': 'bg-ash-900 text-mocha-300',
};

const BADGE_LABELS: Record<string, string> = {
  bestseller: 'Bestseller',
  new: 'New',
  professional: 'Trade Pro',
  'trade-exclusive': 'Trade Exclusive',
};

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [selectedShade, setSelectedShade] = useState<ShadeId | null>(defaultShadeFor(product));
  const [selectedLength, setSelectedLength] = useState<LengthInches | null>(
    product.availableLengths?.[0] ?? null
  );
  const [selectedCurl, setSelectedCurl] = useState<LashCurl | null>(
    product.availableCurls?.[0] ?? null
  );

  const displayPrice = selectedLength
    ? getPriceForLength(product, selectedLength)
    : product.basePrice;

  const hasLengths = Boolean(product.availableLengths?.length);
  const hasShades = Boolean(product.availableShades?.length);
  const hasCurls = Boolean(product.availableCurls?.length);
  const isExtension = product.department === 'extensions';
  const category = getCategoryById(product.categoryId);
  const href = productHref(product);

  return (
    <article className="group flex flex-col border border-mocha-200 bg-white transition-all duration-300 hover:border-mocha-400 hover:shadow-lg hover:shadow-mocha-900/5">
      <Link
        href={href}
        className="relative block aspect-[4/5] overflow-hidden bg-ivory-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mocha-600"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={productImage(product, selectedShade)}
          alt={`${product.name}${selectedShade ? ` in ${getShadeById(selectedShade)?.name}` : ''}`}
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
          className={`transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
            isExtension ? 'object-cover' : 'object-contain p-10'
          }`}
        />

        {product.badge && (
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest ${BADGE_STYLES[product.badge]}`}
          >
            {BADGE_LABELS[product.badge]}
          </span>
        )}

        {hasShades && selectedShade && (
          <span
            className="absolute bottom-0 left-0 h-1.5 w-full"
            style={{ backgroundColor: getShadeById(selectedShade)?.hex }}
            aria-hidden="true"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3.5 p-5">
        <div>
          {category && <p className="section-eyebrow mb-1 text-[10px]">{category.name}</p>}
          <h3 className="font-display text-lg font-medium leading-snug text-ash-900">
            <Link href={href} className="hover:text-mocha-600 transition-colors">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-xs italic leading-relaxed text-ash-500">{product.tagline}</p>
        </div>

        {hasCurls && (
          <div>
            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-ash-500">
              Curl
            </span>
            <div className="flex gap-2">
              {product.availableCurls!.map((curl) => {
                const isSelected = selectedCurl === curl;
                return (
                  <button
                    key={curl}
                    onClick={() => setSelectedCurl(curl)}
                    aria-pressed={isSelected}
                    className={`border px-3 py-1 text-xs font-medium uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600 ${
                      isSelected
                        ? 'border-ash-900 bg-ash-900 text-ivory'
                        : 'border-mocha-200 text-ash-600 hover:border-mocha-400 hover:text-ash-900'
                    }`}
                  >
                    {curl}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {hasShades && (
          <div>
            <div className="mb-1 flex items-baseline justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                Shade
              </span>
              {selectedShade && (
                <span className="truncate text-[10px] text-ash-600">
                  {getShadeById(selectedShade)?.name}
                </span>
              )}
            </div>
            <ShadeSelector
              availableShades={product.availableShades!}
              selectedShade={selectedShade}
              onChange={setSelectedShade}
              compact
            />
          </div>
        )}

        {hasLengths && (
          <div>
            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-ash-500">
              Length
            </span>
            <div className="flex flex-wrap gap-1.5">
              {product.availableLengths!.map((inches) => {
                const isSelected = selectedLength === inches;
                const opt = lengthOptions.find((l) => l.inches === inches);
                return (
                  <button
                    key={inches}
                    onClick={() => setSelectedLength(inches)}
                    aria-pressed={isSelected}
                    className={`border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600 ${
                      isSelected
                        ? 'border-ash-900 bg-ash-900 text-ivory'
                        : 'border-mocha-200 text-ash-500 hover:border-mocha-400 hover:text-ash-900'
                    }`}
                  >
                    {opt?.label ?? `${inches}&Prime;`}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex-1" />

        <div className="flex items-end justify-between gap-3 border-t border-mocha-100 pt-3">
          <div>
            <span className="font-display text-xl font-semibold tracking-tight text-ash-900">
              {formatPrice(displayPrice, product.currency)}
            </span>
            <span className="ml-1 text-[10px] uppercase tracking-widest text-ash-400">
              incl. VAT
            </span>
          </div>

          <button
            onClick={() => onAddToCart?.(product, selectedShade, selectedLength, selectedCurl)}
            className="flex items-center gap-1.5 bg-ash-900 px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-widest text-ivory transition-colors hover:bg-mocha-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-mocha-600"
            aria-label={`Add ${product.name} to bag`}
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
