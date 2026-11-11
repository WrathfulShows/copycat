'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ArrowLeft, Loader2, Lock, Mail, ShoppingBag, Truck } from 'lucide-react';
import { formatPrice } from '@/data/products';
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_COUNTRIES,
  SHIPPING_RATES,
  SUPPORT_EMAIL,
  type ShippingCountry,
} from '@/lib/config';

interface CheckoutResponse {
  orderId?: string;
  token?: string;
  paymentLink?: string;
  error?: string;
  code?: string;
}

export default function CheckoutPage() {
  const { items, subtotalMinor, clearCart } = useCart();

  const [name, setName] = useState('');
  const [salon, setSalon] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState<ShippingCountry>('IE');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallback, setFallback] = useState(false);

  const shipping =
    subtotalMinor >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_RATES[country];
  const total = subtotalMinor + shipping;
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const missingProductIds = items.some((item) => !item.productId);

  const orderLines = items
    .map(
      (item) =>
        `- ${item.quantity} × ${item.name}` +
        (item.shade ? ` (${item.shade})` : '') +
        (item.length ? ` ${item.length}` : '') +
        (item.curl ? ` ${item.curl}` : '') +
        ` — ${formatPrice(item.price * item.quantity, 'EUR')}`
    )
    .join('\n');

  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    `Trade order request — ${salon || name || 'new order'}`
  )}&body=${encodeURIComponent(
    [
      'Trade order request',
      '',
      `Name: ${name}`,
      `Salon: ${salon}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Address: ${address}, ${country}`,
      '',
      'Items:',
      orderLines,
      '',
      `Subtotal: ${formatPrice(subtotalMinor, 'EUR')}`,
      `Shipping: ${shipping === 0 ? 'Free' : formatPrice(shipping, 'EUR')}`,
      `Total: ${formatPrice(total, 'EUR')}`,
      notes ? `\nNotes:\n${notes}` : '',
    ].join('\n')
  )}`;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setFallback(false);
    setSubmitting(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            shadeId: item.shadeId,
            lengthInches: item.lengthInches,
            curl: item.curlValue,
            quantity: item.quantity,
          })),
          customer: { name, salon, email, phone, address, country, notes },
        }),
      });

      const data = (await response.json()) as CheckoutResponse;

      if (!response.ok || !data.paymentLink) {
        setError(data.error ?? 'Checkout could not start. Please try again.');
        setFallback(response.status === 503);
        return;
      }

      // Hand the customer to the provider's hosted page. Card data never
      // touches this site.
      window.location.assign(data.paymentLink);
    } catch {
      setError('We could not reach the payment service. Check your connection and try again.');
      setFallback(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-ivory px-6 py-20">
        <div className="max-w-md space-y-6 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-mocha-200 bg-ivory-dark">
            <ShoppingBag className="h-8 w-8 text-mocha-300" />
          </div>
          <h1 className="font-display text-3xl font-light text-ash-900">Your bag is empty</h1>
          <p className="font-body text-sm leading-relaxed text-ash-500">
            Add hair extensions or lash trays to your bag before checking out.
          </p>
          <Link href="/catalog" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Browse the Catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-widest text-ash-600 transition-colors hover:text-mocha-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Continue Shopping</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-widest2 text-ash-400">
            <Lock className="h-3 w-3" /> Secure hosted payment
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="border border-mocha-200 bg-white p-6 shadow-sm md:p-10 lg:col-span-7">
            <div className="mb-6 border-b border-mocha-200 pb-5">
              <span className="mb-1 block font-body text-xs uppercase tracking-widest2 text-mocha-500">
                Trade checkout
              </span>
              <h1 className="font-display text-2xl font-light text-ash-900">Delivery details</h1>
            </div>

            {missingProductIds && (
              <div className="mb-5 border border-mocha-300 bg-ivory p-4 text-xs leading-relaxed text-ash-700">
                Some items in your bag were saved by an older version of the site. Remove and re-add
                them so we can price the order correctly.
              </div>
            )}

            {error && (
              <div className="mb-5 border border-red-200 bg-red-50 p-4 text-xs leading-relaxed text-red-800">
                <p>{error}</p>
                {fallback && (
                  <a href={mailto} className="mt-2 inline-flex items-center gap-1.5 underline">
                    <Mail className="h-3.5 w-3.5" /> Email this order instead
                  </a>
                )}
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                    Your name
                  </span>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                    Salon / business
                  </span>
                  <input
                    type="text"
                    required
                    autoComplete="organization"
                    value={salon}
                    onChange={(event) => setSalon(event.target.value)}
                    className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                    Phone (optional)
                  </span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                  Delivery address
                </span>
                <textarea
                  required
                  rows={3}
                  autoComplete="street-address"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                  Delivery country
                </span>
                <select
                  value={country}
                  onChange={(event) => setCountry(event.target.value as ShippingCountry)}
                  className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                >
                  {SHIPPING_COUNTRIES.map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                  Order notes (optional)
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                />
              </label>

              <button
                type="submit"
                disabled={submitting || missingProductIds}
                className="btn-primary flex w-full items-center justify-center gap-2 py-4 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Starting secure payment…
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" /> Continue to secure payment
                  </>
                )}
              </button>

              <p className="text-center font-body text-[11px] leading-relaxed text-ash-500">
                Payment is taken on Dojo&apos;s hosted page. This site never sees or stores card
                numbers, expiry dates or security codes.
              </p>
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="border border-mocha-200 bg-white p-6 md:p-8">
              <div className="border-b border-mocha-200 pb-4">
                <h2 className="font-display text-xl uppercase tracking-wider text-ash-900">
                  Order Summary
                </h2>
                <p className="mt-1 font-body text-xs uppercase tracking-widest2 text-ash-500">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </p>
              </div>

              <ul className="divide-y divide-mocha-100 py-2">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-4 py-3 text-sm">
                    <div>
                      <p className="text-ash-900">{item.name}</p>
                      <p className="mt-0.5 text-[11px] text-ash-500">
                        {[item.shade, item.length, item.curl].filter(Boolean).join(' · ')}
                        {item.quantity > 1 ? ` · Qty ${item.quantity}` : ''}
                      </p>
                    </div>
                    <span className="shrink-0 text-ash-800">
                      {formatPrice(item.price * item.quantity, 'EUR')}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="space-y-2 border-t border-mocha-200 pt-4 text-sm">
                <div className="flex justify-between text-ash-600">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotalMinor, 'EUR')}</dd>
                </div>
                <div className="flex justify-between text-ash-600">
                  <dt className="flex items-center gap-3">
                    Delivery
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-mocha-600">
                      <Truck className="h-3 w-3" /> 1–2 days
                    </span>
                  </dt>
                  <dd>{shipping === 0 ? 'Free' : formatPrice(shipping, 'EUR')}</dd>
                </div>
                <div className="flex justify-between border-t border-mocha-100 pt-3 text-base font-medium text-ash-900">
                  <dt>Total incl. VAT</dt>
                  <dd>{formatPrice(total, 'EUR')}</dd>
                </div>
              </dl>

              <p className="mt-4 text-[11px] leading-relaxed text-ash-500">
                Free delivery over €150. The server recalculates the total from the catalogue before
                payment; the amount charged is always the server total.
              </p>

              <button
                type="button"
                onClick={clearCart}
                className="mt-4 text-[11px] uppercase tracking-wider text-ash-400 underline-offset-2 hover:text-ash-700 hover:underline"
              >
                Empty bag
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
