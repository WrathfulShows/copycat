'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Product,
  ShadeId,
  LengthInches,
  formatPrice,
  getPriceForLength,
  lengthOptions,
  getShadeById,
} from '@/data/products';
import ShadeSelector from './ShadeSelector';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart?: (product: Product, shade: ShadeId | null, length: LengthInches | null) => void;
}

const BADGE_LABELS: Record<string, string> = {
  bestseller: 'Bestseller',
  new: 'New',
  professional: 'Professional',
  'trade-exclusive': 'Trade Exclusive',
};

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedShade, setSelectedShade] = useState<ShadeId | null>(null);
  const [selectedLength, setSelectedLength] = useState<LengthInches | null>(null);
  const [added, setAdded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Reset selections when product changes
  useEffect(() => {
    if (product) {
      setSelectedShade(product.availableShades?.[0] ?? null);
      setSelectedLength(product.availableLengths?.[0] ?? null);
      setAdded(false);
      // Delay focus to after animation
      setTimeout(() => closeRef.current?.focus(), 100);
    }
  }, [product]);

  // Escape key
  useEffect(() => {
    if (!product) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [product, onClose]);

  // Body scroll lock
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [product]);

  if (!product) return null;

  const displayPrice = selectedLength
    ? getPriceForLength(product, selectedLength)
    : product.basePrice;

  const hasLengths = product.availableLengths && product.availableLengths.length > 0;
  const hasShades = product.availableShades && product.availableShades.length > 0;

  const handleAddToCart = () => {
    onAddToCart?.(product, selectedShade, selectedLength);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={dialogRef}
        className="relative z-10 flex flex-col lg:flex-row w-full max-w-4xl max-h-[92vh] bg-white overflow-hidden shadow-2xl"
      >
        {/* Close */}
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close product details"
          className="
            absolute top-4 right-4 z-20 h-8 w-8 flex items-center justify-center
            text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-full
            transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700
          "
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image panel */}
        <div
          className="relative h-56 lg:h-auto lg:w-5/12 flex-shrink-0"
          style={{ background: product.imagePlaceholder }}
          aria-hidden="true"
        >
          {/* Shade bar along the bottom */}
          {hasShades && selectedShade && (
            <div
              className="absolute bottom-0 left-0 w-full h-2 transition-colors duration-300"
              style={{ backgroundColor: getShadeById(selectedShade)?.hex }}
            />
          )}

          {product.badge && (
            <div className="absolute top-4 left-4 px-3 py-1 text-[10px] font-semibold tracking-widest uppercase bg-stone-900 text-amber-300">
              {BADGE_LABELS[product.badge]}
            </div>
          )}
        </div>

        {/* Detail panel */}
        <div className="flex flex-col flex-1 overflow-y-auto p-6 lg:p-8 gap-5">
          <div>
            <h2
              id="modal-title"
              className="font-display text-xl font-semibold text-stone-900 tracking-tight leading-snug"
            >
              {product.name}
            </h2>
            <p className="mt-1 text-sm text-stone-500 italic">{product.tagline}</p>
          </div>

          <p className="text-sm text-stone-600 leading-relaxed">{product.description}</p>

          {/* Specs */}
          <div className="bg-stone-50 border border-stone-100 p-4 space-y-1.5">
            <h3 className="font-display text-[10px] uppercase tracking-widest text-stone-400 mb-2">
              Specifications
            </h3>
            {Object.entries(product.specs)
              .filter(([, v]) => v)
              .map(([key, value]) => (
                <div key={key} className="flex gap-3 text-xs">
                  <span className="w-28 flex-shrink-0 text-stone-400 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-stone-700">{value}</span>
                </div>
              ))}
          </div>

          {/* Shade selector */}
          {hasShades && (
            <div className="space-y-2">
              <ShadeSelector
                availableShades={product.availableShades!}
                selectedShade={selectedShade}
                onChange={setSelectedShade}
                compact={false}
              />
            </div>
          )}

          {/* Length selector */}
          {hasLengths && (
            <div className="space-y-2">
              <span className="font-display text-xs uppercase tracking-widest text-stone-500">
                Length
              </span>
              <div className="flex flex-wrap gap-2">
                {product.availableLengths!.map((inches) => {
                  const isSelected = selectedLength === inches;
                  const opt = lengthOptions.find((l) => l.inches === inches);
                  const price = getPriceForLength(product, inches);
                  return (
                    <button
                      key={inches}
                      onClick={() => setSelectedLength(inches)}
                      aria-pressed={isSelected}
                      className={`
                        flex flex-col items-center px-3.5 py-2 border text-xs tracking-wide transition-all duration-150
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700
                        ${isSelected
                          ? 'border-stone-900 bg-stone-900 text-amber-100'
                          : 'border-stone-300 text-stone-600 hover:border-stone-600'
                        }
                      `}
                    >
                      <span className="font-semibold">{opt?.label ?? `${inches}"`}</span>
                      <span className={`text-[10px] mt-0.5 ${isSelected ? 'text-amber-300' : 'text-stone-400'}`}>
                        {formatPrice(price, product.currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Price + CTA */}
          <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between gap-4">
            <div>
              <div className="text-2xl font-display font-semibold text-stone-900 tracking-tight">
                {formatPrice(displayPrice, product.currency)}
              </div>
              {hasLengths && selectedLength && (
                <div className="text-xs text-stone-400 mt-0.5">
                  {selectedLength}" length
                  {hasShades && selectedShade && ` · ${getShadeById(selectedShade)?.name}`}
                </div>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              className={`
                flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-widest uppercase
                transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700
                ${added
                  ? 'bg-emerald-800 text-emerald-100'
                  : 'bg-stone-900 text-amber-100 hover:bg-amber-800 active:scale-95'
                }
              `}
            >
              {added ? (
                <>
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Added
                </>
              ) : (
                <>
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                  Add to Bag
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
