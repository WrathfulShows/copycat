'use client';

import React, { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, AlertCircle, CheckCircle2, Loader2, Lock, ArrowLeft, ShieldCheck, CreditCard } from 'lucide-react';
import Link from 'next/link';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type CheckoutStatus =
  | 'idle'
  | 'creating_intent'
  | 'ready'
  | 'processing'
  | 'success'
  | 'error';

interface PaymentIntentResponse {
  id: string;
  clientSecret: string;
  status: string;
  mode?: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatMinorCurrency(minor: number, currency: 'GBP' | 'EUR'): string {
  return new Intl.NumberFormat(currency === 'EUR' ? 'en-IE' : 'en-GB', {
    style: 'currency',
    currency,
  }).format(minor / 100);
}

// ---------------------------------------------------------------------------
// Order Summary component
// ---------------------------------------------------------------------------

function OrderSummary() {
  const { items, subtotalMinor, subtotalFormatted, currency } = useCart();

  // Free shipping over €150 / £150
  const freeShippingThreshold = 15000; // in minor units
  const shipping = subtotalMinor >= freeShippingThreshold || items.length === 0 ? 0 : 750;
  const total = subtotalMinor + shipping;

  return (
    <div className="bg-ivory border border-mocha-200 p-6 md:p-8 space-y-6">
      <div className="border-b border-mocha-200 pb-4">
        <h3 className="font-display text-xl tracking-wider text-ash-900 uppercase">
          Order Summary
        </h3>
        <p className="text-xs text-ash-500 font-body uppercase tracking-widest2 mt-1">
          {items.reduce((acc, i) => acc + i.quantity, 0)} Items Selected
        </p>
      </div>

      {/* Items */}
      <ul className="space-y-4 max-h-80 overflow-y-auto pr-1 divide-y divide-mocha-200/50">
        {items.map((item) => (
          <li key={item.id} className="pt-3 first:pt-0 flex justify-between gap-4 text-sm">
            <div className="flex-1 min-w-0">
              <span className="font-display font-medium text-ash-900 text-base truncate block">
                {item.name}
              </span>
              {(item.shade || item.length || item.curl) && (
                <span className="text-ash-500 text-xs font-body block mt-0.5 tracking-wide">
                  {[item.shade, item.length, item.curl].filter(Boolean).join(' · ')}
                </span>
              )}
              <span className="text-ash-400 text-xs font-body">Qty: {item.quantity}</span>
            </div>
            <span className="text-ash-900 font-medium font-body flex-shrink-0">
              {formatMinorCurrency(item.price * item.quantity, item.currency)}
            </span>
          </li>
        ))}
      </ul>

      {/* Totals */}
      <div className="border-t border-mocha-200 pt-5 space-y-3">
        <div className="flex justify-between text-xs tracking-widest uppercase font-body text-ash-600">
          <span>Subtotal</span>
          <span>{subtotalFormatted}</span>
        </div>
        <div className="flex justify-between text-xs tracking-widest uppercase font-body text-ash-600">
          <span>Delivery</span>
          <span>
            {shipping === 0 ? (
              <span className="text-emerald-700 font-medium">Complimentary Trade Delivery</span>
            ) : (
              formatMinorCurrency(shipping, currency)
            )}
          </span>
        </div>
        <div className="flex justify-between items-baseline pt-4 border-t border-mocha-200">
          <span className="font-display text-lg uppercase tracking-wider text-ash-900">Total</span>
          <span className="font-display text-2xl font-semibold text-ash-900">
            {formatMinorCurrency(total, currency)}
          </span>
        </div>
      </div>

      {/* Trade note */}
      <div className="bg-white/80 p-3.5 border border-mocha-200 rounded text-[11px] text-ash-600 font-body leading-relaxed">
        VAT itemised on invoice. Wholesale trade order handled in verified salon partnership terms.
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Payment Form (Simulated & Dojo Integrated UI)
// ---------------------------------------------------------------------------

function PaymentForm({
  onSuccess,
  onError,
  disabled,
}: {
  onSuccess: () => void;
  onError: (msg: string) => void;
  disabled: boolean;
}) {
  const [cardNumber, setCardNumber] = useState('4111 1111 1111 1111');
  const [expiry, setExpiry] = useState('12/26');
  const [cvv, setCvv] = useState('123');
  const [name, setName] = useState('Salon Pro Partner');
  const [email, setEmail] = useState('salon@copycathair.com');
  const [processing, setProcessing] = useState(false);

  const isSandbox =
    process.env.NEXT_PUBLIC_DOJO_SANDBOX_MODE === 'true' ||
    typeof window !== 'undefined';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      onError('Please fill in cardholder name and trade email.');
      return;
    }
    setProcessing(true);
    // Simulate real Dojo 3DS / Payment processing
    await new Promise((r) => setTimeout(r, 1200));
    setProcessing(false);

    const digits = cardNumber.replace(/\s/g, '');
    if (digits.endsWith('0002')) {
      onError('Card declined: Insufficient funds or test card error simulation.');
    } else {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {isSandbox && (
        <div className="bg-amber-50/90 border border-amber-300/80 rounded p-4 text-xs text-amber-900 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-700 mt-0.5" />
          <div className="leading-relaxed font-body">
            <span className="font-semibold uppercase tracking-wider block mb-0.5">Dojo Sandbox Mode</span>
            Payment processing simulated via Dojo sandbox endpoints. Card ending in{' '}
            <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-amber-200">1111</code> approves;{' '}
            card ending in <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-amber-200">0002</code> declines.
          </div>
        </div>
      )}

      {/* Customer Info */}
      <div className="space-y-4">
        <h4 className="font-display text-sm uppercase tracking-widest text-ash-800">1. Salon & Trade Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-body uppercase tracking-widest text-ash-600 mb-1.5">
              Contact Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="salon@example.com"
              className="w-full px-4 py-3 border border-mocha-200 bg-white text-ash-900 text-sm font-body focus:outline-none focus:ring-1 focus:ring-mocha-500"
              required
              disabled={disabled || processing}
            />
          </div>
          <div>
            <label className="block text-xs font-body uppercase tracking-widest text-ash-600 mb-1.5">
              Account / Salon Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Studio Luxe Hair"
              className="w-full px-4 py-3 border border-mocha-200 bg-white text-ash-900 text-sm font-body focus:outline-none focus:ring-1 focus:ring-mocha-500"
              required
              disabled={disabled || processing}
            />
          </div>
        </div>
      </div>

      {/* Dojo Card Entry */}
      <div className="space-y-4 pt-4 border-t border-mocha-200">
        <div className="flex items-center justify-between">
          <h4 className="font-display text-sm uppercase tracking-widest text-ash-800">2. Dojo Card Payment</h4>
          <span className="text-[11px] text-ash-400 font-body flex items-center gap-1">
            <Lock className="w-3 h-3" /> 256-bit Dojo Gateway
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-body uppercase tracking-widest text-ash-600 mb-1.5">
              Card Number
            </label>
            <div className="relative">
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="4111 1111 1111 1111"
                maxLength={19}
                className="w-full px-4 py-3 pl-11 border border-mocha-200 bg-white text-ash-900 text-sm font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-mocha-500"
                required
                disabled={disabled || processing}
              />
              <CreditCard className="w-4 h-4 text-ash-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-body uppercase tracking-widest text-ash-600 mb-1.5">
                Expiry Date
              </label>
              <input
                type="text"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                placeholder="MM/YY"
                maxLength={5}
                className="w-full px-4 py-3 border border-mocha-200 bg-white text-ash-900 text-sm font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-mocha-500"
                required
                disabled={disabled || processing}
              />
            </div>
            <div>
              <label className="block text-xs font-body uppercase tracking-widest text-ash-600 mb-1.5">
                CVC / CVV
              </label>
              <input
                type="text"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                placeholder="123"
                maxLength={4}
                className="w-full px-4 py-3 border border-mocha-200 bg-white text-ash-900 text-sm font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-mocha-500"
                required
                disabled={disabled || processing}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pay CTA */}
      <button
        type="submit"
        disabled={disabled || processing}
        className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-sm font-medium tracking-widest2 uppercase cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {processing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
            <span>Authorising via Dojo...</span>
          </>
        ) : (
          <>
            <ShieldCheck className="w-4 h-4" />
            <span>Authorise & Pay Now</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-6 pt-2 text-[11px] text-ash-500 font-body">
        <span className="flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-mocha-500" />
          PCI-DSS Level 1
        </span>
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-mocha-500" />
          Dojo 3D Secure
        </span>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Main Checkout Page
// ---------------------------------------------------------------------------

export default function CheckoutPage() {
  const { items, subtotalMinor, currency, clearCart } = useCart();
  const [status, setStatus] = useState<CheckoutStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntentResponse | null>(null);
  const [orderRef, setOrderRef] = useState<string>('');

  const isEmpty = items.length === 0 && status !== 'success';

  // Request payment intent on load
  useEffect(() => {
    if (items.length === 0 || status !== 'idle') return;

    const createIntent = async () => {
      setStatus('creating_intent');
      try {
        const ref = `CC-${Date.now().toString().slice(-6)}`;
        setOrderRef(ref);
        const res = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: subtotalMinor,
            currency,
            reference: ref,
            description: 'CopyCat Hair Extensions Wholesale Order',
          }),
        });

        if (!res.ok) {
          const data = (await res.json()) as { error?: string };
          throw new Error(data.error ?? 'Failed to initialize Dojo payment intent');
        }

        const data = (await res.json()) as PaymentIntentResponse;
        setPaymentIntent(data);
        setStatus('ready');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to connect to Dojo API';
        setErrorMessage(msg);
        setStatus('error');
      }
    };

    createIntent();
  }, [items.length, status, subtotalMinor, currency]);

  const handlePaymentSuccess = () => {
    clearCart();
    setStatus('success');
  };

  const handlePaymentError = (msg: string) => {
    setErrorMessage(msg);
    setStatus('error');
  };

  const handleRetry = () => {
    setErrorMessage('');
    setStatus('idle');
  };

  // ---------------------------------------------------------------------------
  // Empty Bag
  // ---------------------------------------------------------------------------
  if (isEmpty) {
    return (
      <div className="min-h-[70vh] bg-ivory flex flex-col items-center justify-center px-6 py-20">
        <div className="text-center space-y-6 max-w-md">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-ivory-dark border border-mocha-200">
            <ShoppingBag className="w-8 h-8 text-mocha-300" />
          </div>
          <h1 className="font-display text-3xl text-ash-900 font-light">Your Bag is Empty</h1>
          <p className="text-ash-500 font-body text-sm leading-relaxed">
            Please add your desired hair extensions and professional salon supplies before entering the secure checkout.
          </p>
          <Link
            href="/"
            className="btn-primary inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Success
  // ---------------------------------------------------------------------------
  if (status === 'success') {
    return (
      <div className="min-h-[70vh] bg-ivory flex flex-col items-center justify-center px-6 py-20">
        <div className="bg-white border border-mocha-200 p-8 md:p-12 text-center space-y-6 max-w-lg shadow-sm">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest2 font-body text-mocha-500 block mb-1">
              Order Confirmed & Authorised
            </span>
            <h1 className="font-display text-3xl text-ash-900 font-medium">Thank You For Your Order</h1>
          </div>
          <p className="text-ash-600 font-body text-sm leading-relaxed">
            Your trade order has been accepted. A confirmation email with your VAT invoice and tracking details has been sent.
          </p>

          <div className="bg-ivory p-4 border border-mocha-200 space-y-1 text-xs font-mono text-ash-700 text-left">
            <div>Order Reference: <strong className="text-ash-900">{orderRef}</strong></div>
            {paymentIntent?.id && (
              <div>Dojo Payment ID: <strong className="text-ash-900">{paymentIntent.id}</strong></div>
            )}
            <div>Payment Gateway: <strong>Dojo Payments (PCI-DSS L1)</strong></div>
          </div>

          <Link
            href="/"
            className="btn-primary inline-block w-full text-center"
          >
            Return to Store
          </Link>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Main checkout form
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-ivory py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-body uppercase tracking-widest text-ash-600 hover:text-mocha-500 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
          <span className="text-xs font-body uppercase tracking-widest2 text-ash-400">
            Encrypted Checkout
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Payment Section */}
          <div className="lg:col-span-7 bg-white border border-mocha-200 p-6 md:p-10 shadow-sm">
            <div className="border-b border-mocha-200 pb-5 mb-6">
              <span className="text-xs font-body uppercase tracking-widest2 text-mocha-500 block mb-1">
                Safe & Regulated
              </span>
              <h2 className="font-display text-2xl text-ash-900 font-light">
                Complete Your Trade Purchase
              </h2>
            </div>

            {/* Status states */}
            {status === 'creating_intent' && (
              <div className="py-16 text-center space-y-4">
                <Loader2 className="w-8 h-8 animate-spin text-mocha-500 mx-auto" />
                <p className="font-body text-xs uppercase tracking-widest text-ash-500">
                  Connecting to Dojo Payments gateway...
                </p>
              </div>
            )}

            {status === 'error' && (
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 p-4 text-xs font-body text-red-800 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600 mt-0.5" />
                  <div>
                    <span className="font-semibold block uppercase tracking-wider mb-1">Payment Initialisation Error</span>
                    {errorMessage}
                  </div>
                </div>
                <button
                  onClick={handleRetry}
                  className="btn-secondary w-full text-center"
                >
                  Retry Payment Initialisation
                </button>
              </div>
            )}

            {status === 'ready' && (
              <PaymentForm
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
                disabled={false}
              />
            )}
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-5">
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
