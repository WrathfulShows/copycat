'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';

interface OrderStatusWatcherProps {
  orderId: string;
  token: string;
  status: string;
}

/**
 * Polls the order status while payment is pending, clears the bag once the
 * webhook confirms `paid`, and refreshes the page so the confirmation renders.
 */
export default function OrderStatusWatcher({ orderId, token, status }: OrderStatusWatcherProps) {
  const router = useRouter();
  const { clearCart } = useCart();
  const cleared = useRef(false);
  const waiting = status !== 'paid' && status !== 'cancelled';

  useEffect(() => {
    if (status === 'paid') {
      if (!cleared.current) {
        cleared.current = true;
        clearCart();
      }
      return;
    }
    if (status === 'cancelled') return;

    let cancelled = false;
    const poll = async () => {
      try {
        const response = await fetch(
          `/api/orders/${encodeURIComponent(orderId)}?token=${encodeURIComponent(token)}`,
          { cache: 'no-store' }
        );
        if (!response.ok) return;
        const data = (await response.json()) as { status?: string };
        if (!cancelled && data.status && data.status !== status) {
          router.refresh();
        }
      } catch {
        // Transient network error; the next tick retries.
      }
    };

    const timer = window.setInterval(poll, 4000);
    poll();

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [orderId, token, status, router, clearCart]);

  if (!waiting) return null;

  return (
    <p
      role="status"
      aria-live="polite"
      className="mt-4 text-xs uppercase tracking-widest text-mocha-600"
    >
      Waiting for the provider to confirm payment…
    </p>
  );
}
