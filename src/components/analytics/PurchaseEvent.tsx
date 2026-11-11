'use client';

import { useEffect } from 'react';
import { useConsent } from '@/components/consent/ConsentProvider';

interface PurchaseItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires GA4's `purchase` event once per order, and only when the order is
 * already `paid` (the parent renders this conditionally), analytics is
 * configured and the visitor accepted analytics cookies. Reloading the
 * confirmation page does not double-count the sale.
 */
export default function PurchaseEvent({
  orderId,
  total,
  items,
}: {
  orderId: string;
  total: number;
  items: PurchaseItem[];
}) {
  const { choice } = useConsent();

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
    if (choice !== 'all') return;

    const storageKey = `copycat-purchase:${orderId}`;
    try {
      if (window.sessionStorage.getItem(storageKey)) return;
    } catch {
      // Storage blocked: fall through and send once for this page view.
    }

    let sent = false;
    let attempts = 0;

    const send = () => {
      if (sent) return;
      if (typeof window.gtag !== 'function') {
        attempts += 1;
        if (attempts > 40) window.clearInterval(timer);
        return;
      }

      sent = true;
      window.clearInterval(timer);
      window.gtag('event', 'purchase', {
        transaction_id: orderId,
        value: total / 100,
        currency: 'EUR',
        items: items.map((item) => ({
          item_id: item.id,
          item_name: item.name,
          quantity: item.quantity,
          price: item.price / 100,
        })),
      });

      try {
        window.sessionStorage.setItem(storageKey, '1');
      } catch {
        // Nothing to do; the in-memory guard already prevented a double send.
      }
    };

    // gtag.js loads after hydration, so wait briefly for it to appear.
    const timer = window.setInterval(send, 250);
    send();

    return () => {
      sent = true;
      window.clearInterval(timer);
    };
  }, [choice, orderId, total, items]);

  return null;
}
