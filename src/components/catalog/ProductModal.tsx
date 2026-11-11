'use client';

import React, { useEffect, useRef, useState } from 'react';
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

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart?: (
    product: Product,
    shade: ShadeId | null,
    length: LengthInches | null,
    curl: LashCurl | null
  ) => void;
}

const BADGE_LABELS: Record<string, string> = {
  bestseller: 'Bestseller',
  new: 'New Arrival',
  professional: 'Trade Pro',
  'trade-exclusive': 'Trade Exclusive',
};

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  if (!product) return null;
  // Keyed so switching products remounts with fresh selections instead of
  // syncing props to state inside an effect.
  return (
    <ProductModalContent
      key={product.id}
      product={product}
      onClose={onClose}
      onAddToCart={onAddToCart}
    />
  );
}

function ProductModalContent({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps & { product: Product }) {
  const [selectedShade, setSelectedShade] = useState<ShadeId | null>(
    product.availableShades?.[0] ?? null
  );
  const [selectedLength, setSelectedLength] = useState<LengthInches | null>(
    product.availableLengths?.[0] ?? null
  );
  const [selectedCurl, setSelectedCurl] = useState<LashCurl | null>(
    product.availableCurls?.[0] ?? null
  );
  const [added, setAdded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setTimeout(() => closeRef.current?.focus(), 100);
  }, []);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const displayPrice = selectedLength
    ? getPriceForLength(product, selectedLength)
    : product.basePrice;

  const hasLengths = product.availableLengths && product.availableLengths.length > 0;
  const hasShades = product.availableShades && product.availableShades.length > 0;
  const hasCurls = product.availableCurls && product.availableCurls.length > 0;

  const handleAddToCart = () => {
    onAddToCart?.(product, selectedShade, selectedLength, selectedCurl);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm"
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-stone-300 shadow-2xl max-h-[90vh] overflow-y-auto"
        style={{ borderRadius: 0 }}
      >
        {/* Close button */}
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-stone-500 hover:text-stone-900 bg-white/90 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Header Image */}
        <div
          className="h-64 w-full relative p-6 flex flex-col justify-between"
          style={{ background: product.imagePlaceholder }}
        >
          <div className="flex gap-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-white/90 bg-black/60 px-3 py-1">
              {product.department === 'lashes' ? 'Professional Eyelash Collection' : 'Human Hair Extensions'}
            </span>
            {product.badge && (
              <span className="text-[11px] font-semibold tracking-widest uppercase text-amber-200 bg-amber-950/80 px-3 py-1">
                {BADGE_LABELS[product.badge]}
              </span>
            )}
          </div>
          {hasShades && selectedShade && (
            <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 self-start text-xs flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full border border-white/50"
                style={{ backgroundColor: getShadeById(selectedShade)?.hex }}
              />
              <span>{getShadeById(selectedShade)?.name}</span>
            </div>
          )}
        </div>

        {/* Modal Details */}
        <div className="p-6 md:p-8 space-y-6">
          <div>
            <h2 id="modal-title" className="font-display text-2xl font-semibold text-stone-900">
              {product.name}
            </h2>
            <p className="text-sm text-stone-500 italic mt-1">{product.tagline}</p>
            <div className="text-2xl font-display font-semibold text-stone-900 mt-3">
              {formatPrice(displayPrice, product.currency)}
              {hasLengths && selectedLength && (
                <span className="text-sm font-normal text-stone-400 font-mono ml-2">
                  ({selectedLength}&Prime; Length)
                </span>
              )}
              {hasCurls && selectedCurl && (
                <span className="text-sm font-medium text-amber-800 ml-2">
                  ({selectedCurl})
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-stone-600 leading-relaxed font-body">
            {product.description}
          </p>

          {/* Eyelash Curl selection */}
          {hasCurls && (
            <div className="p-4 bg-stone-50 border border-stone-200 space-y-2">
              <label className="text-xs font-semibold tracking-wider uppercase text-stone-700 block">
                Select Curl Profile (Crucial for styling):
              </label>
              <div className="grid grid-cols-2 gap-3">
                {product.availableCurls!.map((curl) => {
                  const isSelected = selectedCurl === curl;
                  return (
                    <button
                      key={curl}
                      onClick={() => setSelectedCurl(curl)}
                      className={`p-3 text-left border transition-all ${
                        isSelected
                          ? 'border-stone-900 bg-white ring-2 ring-stone-900 text-stone-900 font-medium'
                          : 'border-stone-200 bg-white/70 text-stone-600 hover:border-stone-400'
                      }`}
                    >
                      <div className="text-sm font-semibold">{curl}</div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        {curl === 'C Curl'
                          ? 'Natural, soft upward curve — universal favorite'
                          : 'Dramatic, wide-awake curve — maximum eye lift'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Hair Extension Shade selection */}
          {hasShades && (
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-semibold tracking-wider uppercase text-stone-700">
                  Select Shade:
                </span>
                {selectedShade && (
                  <span className="text-xs text-stone-500 font-mono">
                    {getShadeById(selectedShade)?.name} — {getShadeById(selectedShade)?.description}
                  </span>
                )}
              </div>
              <ShadeSelector
                availableShades={product.availableShades!}
                selectedShade={selectedShade}
                onChange={setSelectedShade}
              />
            </div>
          )}

          {/* Hair Extension Length selection */}
          {hasLengths && (
            <div className="space-y-2">
              <span className="text-xs font-semibold tracking-wider uppercase text-stone-700 block">
                Select Length:
              </span>
              <div className="grid grid-cols-5 gap-2">
                {product.availableLengths!.map((inches) => {
                  const isSelected = selectedLength === inches;
                  const opt = lengthOptions.find((l) => l.inches === inches);
                  return (
                    <button
                      key={inches}
                      onClick={() => setSelectedLength(inches)}
                      className={`py-2 text-center border text-xs font-semibold transition-all ${
                        isSelected
                          ? 'border-stone-900 bg-stone-900 text-amber-100'
                          : 'border-stone-200 text-stone-600 hover:border-stone-400'
                      }`}
                    >
                      <div>{opt?.label ?? `${inches}"`}</div>
                      <div className="text-[10px] text-stone-400 mt-0.5">
                        {opt?.priceModifier === 0 ? 'Base' : `+€${(opt?.priceModifier ?? 0) / 100}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Specifications Table */}
          <div className="border-t border-stone-200 pt-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-stone-700 mb-3">
              Salon Specifications
            </h4>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="border-b border-stone-100 pb-1">
                  <dt className="text-stone-400 capitalize">{key}:</dt>
                  <dd className="text-stone-800 font-medium mt-0.5">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4 border-t border-stone-200">
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-3.5 px-6 text-xs font-semibold tracking-widest uppercase transition-all duration-200 ${
                added
                  ? 'bg-emerald-800 text-white'
                  : 'bg-stone-900 text-amber-100 hover:bg-amber-800'
              }`}
            >
              {added ? 'Added to Bag ✓' : `Add to Bag · ${formatPrice(displayPrice, product.currency)}`}
            </button>
            <button
              onClick={onClose}
              className="py-3.5 px-6 text-xs tracking-widest uppercase border border-stone-300 text-stone-700 hover:border-stone-900 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
