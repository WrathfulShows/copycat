'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ArrowLeft, Mail, ShoppingBag, Truck, Info } from 'lucide-react';
import { formatPrice } from '@/data/products';

const FREE_SHIPPING_THRESHOLD = 15000; // minor units
const STANDARD_SHIPPING = 750;

export default function CheckoutPage() {
  const { items, subtotalMinor, currency, clearCart } = useCart();
  const [name, setName] = useState('');
  const [salon, setSalon] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);

  const shipping =
    subtotalMinor >= FREE_SHIPPING_THRESHOLD || items.length === 0 ? 0 : STANDARD_SHIPPING;
  const total = subtotalMinor + shipping;
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const orderLines = items
    .map(
      (item) =>
        `- ${item.quantity} × ${item.name}` +
        (item.shade ? ` (${item.shade})` : '') +
        (item.length ? ` ${item.length}` : '') +
        (item.curl ? ` ${item.curl}` : '') +
        ` — ${formatPrice(item.price * item.quantity, item.currency)}`
    )
    .join('\n');

  const mailBody = [
    `Trade order request`,
    ``,
    `Name: ${name}`,
    `Salon: ${salon}`,
    `Email: ${email}`,
    ``,
    `Items:`,
    orderLines,
    ``,
    `Subtotal: ${formatPrice(subtotalMinor, currency)}`,
    `Shipping: ${shipping === 0 ? 'Free' : formatPrice(shipping, currency)}`,
    `Total: ${formatPrice(total, currency)}`,
    notes ? `\nNotes:\n${notes}` : '',
  ].join('\n');

  const mailto = `mailto:trade@copycathair.ie?subject=${encodeURIComponent(
    `Trade order request — ${salon || name || 'new order'}`
  )}&body=${encodeURIComponent(mailBody)}`;

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-ivory px-6 py-20">
        <div className="max-w-md space-y-6 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-mocha-200 bg-ivory-dark">
            <ShoppingBag className="h-8 w-8 text-mocha-300" />
          </div>
          <h1 className="font-display text-3xl font-light text-ash-900">Your bag is empty</h1>
          <p className="font-body text-sm leading-relaxed text-ash-500">
            Add hair extensions or lash trays to your bag before sending a trade order.
          </p>
          <Link href="/catalog" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Browse the Catalogue
          </Link>
        </div>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-ivory px-6 py-20">
        <div className="max-w-lg space-y-6 border border-mocha-200 bg-white p-8 text-center md:p-12">
          <Mail className="mx-auto h-10 w-10 text-mocha-500" />
          <h1 className="font-display text-3xl font-light text-ash-900">Email draft opened</h1>
          <p className="font-body text-sm leading-relaxed text-ash-600">
            Your order details are in an email draft to our trade team. Send it and we will confirm
            stock, delivery and a secure payment link.
          </p>
          <div className="space-y-2 border border-mocha-200 bg-ivory p-4 text-left font-mono text-xs text-ash-700">
            {orderLines.split('\n').map((line) => (
              <div key={line}>{line}</div>
            ))}
            <div className="pt-2 font-medium text-ash-900">
              Total {formatPrice(total, currency)}
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={clearCart} className="btn-secondary">
              Clear Bag
            </button>
            <Link href="/catalog" className="btn-primary">
              Keep Shopping
            </Link>
          </div>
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
          <span className="font-body text-xs uppercase tracking-widest2 text-ash-400">
            Trade order request
          </span>
        </div>

        <div className="mb-8 flex items-start gap-3 border border-mocha-300 bg-white p-4 text-xs leading-relaxed text-ash-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-mocha-500" />
          <div>
            <strong className="block uppercase tracking-wider text-ash-900">
              Card payment is not live yet
            </strong>
            Online card payment is being connected through a hosted provider page. This form emails
            your order to the trade team; we reply with stock confirmation and a secure payment
            link. We never ask for card details by email or on this site.
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Form */}
          <div className="border border-mocha-200 bg-white p-6 shadow-sm md:p-10 lg:col-span-7">
            <div className="mb-6 border-b border-mocha-200 pb-5">
              <span className="mb-1 block font-body text-xs uppercase tracking-widest2 text-mocha-500">
                Salon details
              </span>
              <h1 className="font-display text-2xl font-light text-ash-900">
                Request this trade order
              </h1>
            </div>

            <form
              className="space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                window.location.href = mailto;
                setSent(true);
              }}
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                    Your name
                  </span>
                  <input
                    type="text"
                    required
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
                    value={salon}
                    onChange={(event) => setSalon(event.target.value)}
                    className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                  Contact email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-body text-xs uppercase tracking-widest text-ash-600">
                  Delivery notes (optional)
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="w-full border border-mocha-200 bg-white px-4 py-3 font-body text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                />
              </label>

              <button type="submit" className="btn-primary flex w-full items-center justify-center gap-2 py-4">
                <Mail className="h-4 w-4" />
                Email Order Request
              </button>

              <p className="text-center font-body text-[11px] leading-relaxed text-ash-500">
                No card details are collected here. Payment is taken on the provider&apos;s hosted
                page once your order is confirmed.
              </p>
            </form>
          </div>

          {/* Summary */}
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
                      {formatPrice(item.price * item.quantity, item.currency)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="space-y-2 border-t border-mocha-200 pt-4 text-sm">
                <div className="flex justify-between text-ash-600">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotalMinor, currency)}</dd>
                </div>
                <div className="flex justify-between text-ash-600">
                  <dt className="flex items-center gap-3">
                    Shipping
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-mocha-600">
                      <Truck className="h-3 w-3" /> 1–2 days
                    </span>
                  </dt>
                  <dd>{shipping === 0 ? 'Free' : formatPrice(shipping, currency)}</dd>
                </div>
                <div className="flex justify-between border-t border-mocha-100 pt-3 text-base font-medium text-ash-900">
                  <dt>Total incl. VAT</dt>
                  <dd>{formatPrice(total, currency)}</dd>
                </div>
              </dl>

              <p className="mt-4 text-[11px] leading-relaxed text-ash-500">
                Free delivery on trade orders over €150. Totals are confirmed by the trade team
                before payment.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
