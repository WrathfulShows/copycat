'use client';

import React from 'react';
import {
  Product,
  ShadeId,
  LengthInches,
  LashCurl,
  getPriceForLength,
  getShadeById,
  productImage,
} from '@/data/products';
import ProductCard from './ProductCard';
import { useCart } from '@/context/CartContext';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export default function ProductGrid({ products, emptyMessage }: ProductGridProps) {
  const { addItem, openCart } = useCart();

  const handleAddToCart = (
    product: Product,
    shade: ShadeId | null,
    length: LengthInches | null,
    curl: LashCurl | null
  ) => {
    addItem({
      productId: product.id,
      id: `${product.id}-${shade ?? 'noshade'}-${length ?? 'nolength'}-${curl ?? 'nocurl'}`,
      name: product.name,
      price: length ? getPriceForLength(product, length) : product.basePrice,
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

  if (products.length === 0) {
    return (
      <div className="border border-mocha-200 bg-white p-12 text-center">
        <p className="font-display text-xl text-ash-800">
          {emptyMessage ?? 'Nothing here yet.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
      ))}
    </div>
  );
}
