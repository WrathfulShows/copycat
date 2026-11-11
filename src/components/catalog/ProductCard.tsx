'use client';

import React, { useState } from 'react';
import {
  Product,
  ShadeId,
  LengthInches,
  LashCurl,
  formatPrice,
  getPriceForLength,
  lengthOptions,
  getShadeById,
} from '@/data/products';
import ShadeSelector from './ShadeSelector';

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
  onAddToCart?: (
    product: Product,
    shade: ShadeId | null,
    length: LengthInches | null,
    curl: LashCurl | null
  ) => void;
}

const BADGE_STYLES: Record<string, string> = {
  bestseller: 'bg-amber-800 text-amber-100',
  new: 'bg-emerald-800 text-emerald-100',
  professional: 'bg-stone-700 text-stone-100',
  'trade-exclusive': 'bg-stone-900 text-amber-300',
};

const BADGE_LABELS: Record<string, string> = {
  bestseller: 'Bestseller',
  new: 'New Arrival',
  professional: 'Trade Pro',
  'trade-exclusive': 'Trade Exclusive',
};

export default function ProductCard({ product, onOpenModal, onAddToCart }: ProductCardProps) {
  const [selectedShade, setSelectedShade] = useState<ShadeId | null>(
    product.availableShades?.[0] ?? null
  );
  const [selectedLength, setSelectedLength] = useState<LengthInches | null>(
    product.availableLengths?.[0] ?? null
  );
  const [selectedCurl, setSelectedCurl] = useState<LashCurl | null>(
    product.availableCurls?.[0] ?? null
  );

  const displayPrice = selectedLength
    ? getPriceForLength(product, selectedLength)
    : product.basePrice;

  const hasLengths = product.availableLengths && product.availableLengths.length > 0;
  const hasShades = product.availableShades && product.availableShades.length > 0;
  const hasCurls = product.availableCurls && product.availableCurls.length > 0;

  return (
    <article
      className="group relative flex flex-col bg-white border border-stone-200 overflow-hidden transition-all duration-300 hover:border-stone-400 hover:shadow-lg hover:shadow-stone-200/60"
      style={{ borderRadius: 0 }}
    >
      {/* Image placeholder / gradient preview */}
      <button
        onClick={() => onOpenModal(product)}
        className="relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-inset text-left"
        aria-label={`View details for ${product.name}`}
      >
        <div
          className="h-56 w-full transition-transform duration-500 group-hover:scale-105 flex items-end p-4"
          style={{ background: product.imagePlaceholder }}
          aria-hidden="true"
        >
          {/* Department pill */}
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/80 bg-black/40 backdrop-blur-sm px-2 py-0.5">
            {product.department === 'lashes' ? 'Eyelashes' : 'Hair Extensions'}
          </span>
        </div>

        {/* Shade preview line overlay for hair extensions */}
        {hasShades && selectedShade && (
          <div
            className="absolute bottom-0 left-0 h-1.5 w-full transition-all duration-300"
            style={{ backgroundColor: getShadeById(selectedShade)?.hex }}
            aria-hidden="true"
          />
        )}

        {/* Badge */}
        {product.badge && (
          <div
            className={`absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase ${BADGE_STYLES[product.badge]}`}
          >
            {BADGE_LABELS[product.badge]}
          </div>
        )}

        {/* Quick view hint */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="bg-stone-900/90 text-amber-100 text-xs tracking-widest uppercase px-4 py-2 backdrop-blur-sm border border-stone-700">
            View Details
          </span>
        </div>
      </button>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3.5">
        {/* Name + tagline */}
        <div>
          <h3 className="font-display text-base font-medium text-stone-900 leading-snug tracking-tight">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-stone-500 italic leading-relaxed">{product.tagline}</p>
        </div>

        {/* Eyelash Curl selector */}
        {hasCurls && (
          <div>
            <span className="text-[10px] font-semibold tracking-widest uppercase text-stone-500 mb-1.5 block">
              Curl Profile:
            </span>
            <div className="flex gap-2">
              {product.availableCurls!.map((curl) => {
                const isSelected = selectedCurl === curl;
                return (
                  <button
                    key={curl}
                    onClick={() => setSelectedCurl(curl)}
                    aria-pressed={isSelected}
                    className={`
                      px-3 py-1 text-xs font-semibold tracking-wider uppercase border transition-all duration-150
                      focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-700
                      ${
                        isSelected
                          ? 'border-stone-900 bg-stone-900 text-amber-100 shadow-sm'
                          : 'border-stone-300 text-stone-600 hover:border-stone-600 hover:text-stone-900'
                      }
                    `}
                  >
                    {curl}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Hair Extension Shade selector */}
        {hasShades && (
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-[10px] font-semibold tracking-widest uppercase text-stone-500">
                Shade:
              </span>
              {selectedShade && (
                <span className="text-[10px] text-stone-600 truncate max-w-[120px]">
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

        {/* Hair Extension Length selector */}
        {hasLengths && (
          <div>
            <span className="text-[10px] font-semibold tracking-widest uppercase text-stone-500 mb-1.5 block">
              Length (Inches):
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
                    className={`
                      px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase border transition-all duration-150
                      focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-700
                      ${
                        isSelected
                          ? 'border-stone-900 bg-stone-900 text-amber-100 shadow-sm'
                          : 'border-stone-300 text-stone-500 hover:border-stone-600 hover:text-stone-800'
                      }
                    `}
                  >
                    {opt?.label ?? `${inches}"`}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price + CTA */}
        <div className="flex items-end justify-between gap-2 pt-3 border-t border-stone-100">
          <div>
            <span className="text-xl font-display font-semibold text-stone-900 tracking-tight">
              {formatPrice(displayPrice, product.currency)}
            </span>
            {hasLengths && selectedLength && (
              <span className="ml-1 text-xs text-stone-400 font-mono">
                / {selectedLength}&Prime;
              </span>
            )}
            {hasCurls && selectedCurl && (
              <span className="ml-1.5 text-xs text-amber-800 font-medium">
                · {selectedCurl}
              </span>
            )}
          </div>

          <button
            onClick={() => onAddToCart?.(product, selectedShade, selectedLength, selectedCurl)}
            className="
              flex items-center gap-1.5 bg-stone-900 text-amber-100 text-xs tracking-widest uppercase font-medium
              px-3.5 py-2.5 transition-all duration-200 hover:bg-amber-800 active:scale-95
              focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700
            "
            aria-label={`Add ${product.name} to cart`}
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
