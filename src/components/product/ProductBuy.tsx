'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  Product,
  ShadeId,
  LengthInches,
  LashCurl,
  formatPrice,
  getPriceForLength,
  getShadeById,
  lengthOptions,
  productImage,
  defaultShadeFor,
  PALETTE_IMAGE,
} from '@/data/products';
import ShadeSelector from '@/components/catalog/ShadeSelector';
import { useCart } from '@/context/CartContext';
import { Check, Minus, Plus, Truck } from 'lucide-react';

interface ProductBuyProps {
  product: Product;
}

export default function ProductBuy({ product }: ProductBuyProps) {
  const { addItem, openCart } = useCart();

  const [selectedShade, setSelectedShade] = useState<ShadeId | null>(defaultShadeFor(product));
  const [selectedLength, setSelectedLength] = useState<LengthInches | null>(
    product.availableLengths?.[0] ?? null
  );
  const [selectedCurl, setSelectedCurl] = useState<LashCurl | null>(
    product.availableCurls?.[0] ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const isExtension = product.department === 'extensions';
  const hasShades = Boolean(product.availableShades?.length);
  const hasLengths = Boolean(product.availableLengths?.length);
  const hasCurls = Boolean(product.availableCurls?.length);

  const images = useMemo(() => {
    const primary = productImage(product, selectedShade);
    const extras = product.gallery ?? [];
    const gallery = isExtension
      ? [primary, ...extras, PALETTE_IMAGE]
      : [primary, ...extras];
    return Array.from(new Set(gallery));
  }, [product, selectedShade, isExtension]);

  const [activeImage, setActiveImage] = useState(0);
  const safeActive = Math.min(activeImage, images.length - 1);

  const unitPrice = selectedLength
    ? getPriceForLength(product, selectedLength)
    : product.basePrice;
  const total = unitPrice * quantity;

  const shadeName = selectedShade ? getShadeById(selectedShade)?.name : undefined;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      id: `${product.id}-${selectedShade ?? 'noshade'}-${selectedLength ?? 'nolength'}-${
        selectedCurl ?? 'nocurl'
      }`,
      name: product.name,
      price: unitPrice,
      currency: 'EUR',
      quantity,
      imageUrl: productImage(product, selectedShade),
      shade: shadeName,
      shadeId: selectedShade ?? undefined,
      length: selectedLength ? `${selectedLength}"` : undefined,
      lengthInches: selectedLength ?? undefined,
      curl: selectedCurl ?? undefined,
      curlValue: selectedCurl ?? undefined,
    });
    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Gallery */}
      <div>
        <div className="relative aspect-[4/5] overflow-hidden border border-mocha-200 bg-ivory-dark">
          <Image
            src={images[safeActive]}
            alt={`${product.name}${shadeName ? ` in ${shadeName}` : ''}`}
            fill
            loading="eager"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className={isExtension ? 'object-cover' : 'object-contain p-10'}
          />
        </div>

        {images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {images.map((src, index) => (
              <button
                key={src}
                onClick={() => setActiveImage(index)}
                aria-label={`View image ${index + 1}`}
                aria-pressed={index === safeActive}
                className={`relative h-20 w-16 overflow-hidden border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mocha-600 ${
                  index === safeActive ? 'border-ash-900' : 'border-mocha-200 hover:border-mocha-400'
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  loading="eager"
                  sizes="64px"
                  className={!isExtension || index > 0 ? 'object-contain p-1' : 'object-cover'}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-3xl font-display font-medium tracking-tight text-ash-900">
              {formatPrice(unitPrice, product.currency)}
              <span className="ml-2 font-body text-[10px] font-normal uppercase tracking-widest text-ash-400">
                incl. VAT
              </span>
            </p>
            <p className="mt-2 text-sm italic text-ash-500">{product.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-ash-700">{product.description}</p>
          </div>

          {hasShades && (
            <div className="border-t border-mocha-100 pt-5">
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                  Shade
                </span>
                {shadeName && (
                  <span className="text-xs text-ash-700">
                    {shadeName} <span aria-hidden="true">·</span>{' '}
                    <span className="text-ash-400">photo updates with shade</span>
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

          {hasLengths && (
            <div className="border-t border-mocha-100 pt-5">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                Length
              </span>
              <div className="flex flex-wrap gap-2">
                {product.availableLengths!.map((inches) => {
                  const opt = lengthOptions.find((l) => l.inches === inches);
                  const selected = selectedLength === inches;
                  return (
                    <button
                      key={inches}
                      onClick={() => setSelectedLength(inches)}
                      aria-pressed={selected}
                      className={`border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600 ${
                        selected
                          ? 'border-ash-900 bg-ash-900 text-ivory'
                          : 'border-mocha-200 text-ash-600 hover:border-mocha-400 hover:text-ash-900'
                      }`}
                    >
                      {opt?.label ?? `${inches}&quot;`}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {hasCurls && (
            <div className="border-t border-mocha-100 pt-5">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                Curl
              </span>
              <div className="flex flex-wrap gap-2">
                {product.availableCurls!.map((curl) => {
                  const selected = selectedCurl === curl;
                  return (
                    <button
                      key={curl}
                      onClick={() => setSelectedCurl(curl)}
                      aria-pressed={selected}
                      className={`border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600 ${
                        selected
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

          {/* Quantity + add */}
          <div className="flex flex-col gap-3 border-t border-mocha-100 pt-5 sm:flex-row sm:items-stretch">
            <div className="flex items-center border border-mocha-200">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-3 text-ash-600 transition-colors hover:text-ash-900 disabled:opacity-40"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
              >
                <Minus size={14} />
              </button>
              <span
                className="w-10 text-center text-sm tabular-nums text-ash-900"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                className="px-3 py-3 text-ash-600 transition-colors hover:text-ash-900"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 bg-ash-900 px-8 py-3.5 text-xs font-medium uppercase tracking-widest2 text-ivory transition-colors hover:bg-mocha-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-mocha-600"
            >
              {added ? (
                <>
                  <Check size={14} /> Added to bag
                </>
              ) : (
                <>Add to bag · {formatPrice(total, product.currency)}</>
              )}
            </button>
          </div>

          <p className="flex items-center gap-2 text-xs text-ash-500">
            <Truck size={14} className="shrink-0 text-mocha-500" />
            Free delivery on trade orders over €150. Dispatched from Ireland in 1–2 working days.
          </p>
        </div>
      </div>
    </div>
  );
}
