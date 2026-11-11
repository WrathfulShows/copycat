'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

function formatMinorCurrency(minor: number, currency: 'EUR'): string {
  return new Intl.NumberFormat('en-IE', { style: 'currency', currency }).format(minor / 100);
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    itemCount,
    subtotalFormatted,
    currency,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  // Escape closes, Tab stays inside the drawer, and focus returns to the trigger.
  useEffect(() => {
    if (!isOpen) return;

    previouslyFocused.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusables = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );

    focusables()[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCart();
        return;
      }
      if (e.key !== 'Tab') return;

      const nodes = focusables();
      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      const previous = previouslyFocused.current;
      if (previous?.isConnected) previous.focus();
    };
  }, [isOpen, closeCart]);

  // Click-outside to close
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        closeCart();
      }
    },
    [closeCart]
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-ash-900/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleBackdropClick}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-0 right-0 z-50 flex flex-col w-full max-w-md bg-ivory border-l border-mocha-200 shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-mocha-200 bg-white">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-ash-700" />
            <h2 className="font-display text-xl tracking-wider text-ash-900 uppercase">
              Your Bag
              {itemCount > 0 && (
                <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-mocha-500 text-white text-xs font-body font-medium">
                  {itemCount}
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-ivory-dark transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 text-ash-700" />
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-8 text-center">
              <div className="w-16 h-16 rounded-full bg-ivory-dark flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-mocha-300" />
              </div>
              <p className="font-display text-2xl text-ash-900 font-light">Your bag is empty</p>
              <p className="text-ash-500 font-body text-xs tracking-wide">
                Explore our salon-grade human hair extensions & professional tools
              </p>
              <button
                onClick={closeCart}
                className="btn-primary mt-2"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-mocha-200">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 px-6 py-5 bg-white/70 hover:bg-white transition-colors">
                  {/* Product thumbnail */}
                  <div className="flex-shrink-0 w-20 h-24 bg-ivory-dark rounded overflow-hidden relative border border-mocha-200">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ShoppingBag className="w-6 h-6 text-mocha-300" />
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-medium text-ash-900 text-base leading-snug truncate">
                        {item.name}
                      </h3>
                      {(item.shade || item.length || item.curl) && (
                        <p className="text-ash-500 text-xs font-body mt-0.5 tracking-wide">
                          {[item.shade, item.length, item.curl].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      <p className="text-mocha-500 font-medium text-sm mt-1">
                        {formatMinorCurrency(item.price, item.currency)}
                      </p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded border border-mocha-200 hover:border-mocha-500 text-ash-700 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-ash-900 font-body text-xs font-medium w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded border border-mocha-200 hover:border-mocha-500 text-ash-700 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Line total + remove */}
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-ash-900 font-medium text-sm font-body">
                      {formatMinorCurrency(item.price * item.quantity, item.currency)}
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-ash-400 hover:text-red-600 transition-colors"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-mocha-200 bg-white px-6 py-6 space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="font-body text-xs uppercase tracking-widest2 text-ash-600">Subtotal</span>
              <span className="font-display text-2xl font-semibold text-ash-900">{subtotalFormatted}</span>
            </div>
            <p className="text-ash-400 text-xs font-body">
              Trade pricing shown. Free shipping on orders over {currency === 'EUR' ? '€150' : '£150'}.
            </p>

            {/* Checkout CTA */}
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-primary w-full flex items-center justify-center gap-2 text-center"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Continue shopping */}
            <button
              onClick={closeCart}
              className="btn-secondary w-full text-center"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
