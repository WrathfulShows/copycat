import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { getOrderStore } from '@/lib/orders';
import { formatPrice } from '@/data/products';
import OrderStatusWatcher from '@/components/checkout/OrderStatusWatcher';
import PurchaseEvent from '@/components/analytics/PurchaseEvent';
import { SUPPORT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Order status',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; token?: string }>;
}) {
  const { order: orderId, token } = await searchParams;
  const order = orderId ? await getOrderStore().get(orderId) : null;
  const valid = Boolean(order && token && order.token === token);

  if (!order || !valid) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-6 py-20">
        <div className="max-w-md space-y-5 text-center">
          <XCircle className="mx-auto h-10 w-10 text-ash-400" />
          <h1 className="font-display text-3xl font-light text-ash-900">Order not found</h1>
          <p className="text-sm leading-relaxed text-ash-500">
            This link is incomplete or has expired. If you have just paid, email {SUPPORT_EMAIL} with
            the time of payment and we will trace it.
          </p>
          <Link href="/catalog" className="btn-primary inline-block">
            Back to the Catalogue
          </Link>
        </div>
      </div>
    );
  }

  const paid = order.status === 'paid';
  const cancelled = order.status === 'cancelled' || order.status === 'refunded';

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-16">
      <div className="w-full max-w-lg border border-mocha-200 bg-white p-8 text-center shadow-sm md:p-12">
        {paid ? (
          <CheckCircle2 className="mx-auto h-12 w-12 text-mocha-600" />
        ) : cancelled ? (
          <XCircle className="mx-auto h-12 w-12 text-ash-400" />
        ) : (
          <Clock className="mx-auto h-12 w-12 text-mocha-500" />
        )}

        <span className="mt-5 block text-[11px] uppercase tracking-widest2 text-mocha-500">
          Order {order.id}
        </span>
        <h1 className="mt-1 font-display text-3xl font-light text-ash-900">
          {paid
            ? 'Payment received'
            : cancelled
              ? 'Order not completed'
              : 'Confirming your payment'}
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-ash-600">
          {paid
            ? `Thank you, ${order.customer.name}. Your trade order is confirmed and we will dispatch from Ireland within 1–2 working days. A confirmation has been sent to ${order.customer.email}.`
            : cancelled
              ? 'No payment was taken for this order. You can start again whenever you are ready.'
              : 'The payment provider has not confirmed this order yet. This page updates automatically — keep it open for a moment.'}
        </p>

        <dl className="mx-auto mt-6 max-w-sm space-y-2 border-y border-mocha-200 py-4 text-left text-sm">
          {order.lines.map((line) => (
            <div key={`${line.productId}-${line.shadeId}-${line.lengthInches}-${line.curl}`} className="flex justify-between gap-4">
              <dt className="text-ash-700">
                {line.name}
                <span className="block text-[11px] text-ash-500">
                  {[line.shadeName, line.lengthLabel, line.curl].filter(Boolean).join(' · ')}
                  {line.quantity > 1 ? ` · Qty ${line.quantity}` : ''}
                </span>
              </dt>
              <dd className="shrink-0 text-ash-800">{formatPrice(line.lineTotal, order.currency)}</dd>
            </div>
          ))}
          <div className="flex justify-between border-t border-mocha-100 pt-2 font-medium text-ash-900">
            <dt>Total incl. VAT</dt>
            <dd>{formatPrice(order.total, order.currency)}</dd>
          </div>
        </dl>

        <p className="mt-4 text-[11px] leading-relaxed text-ash-500">
          Delivering to {order.customer.address}, {order.customer.country}.
        </p>

        <OrderStatusWatcher orderId={order.id} token={order.token} status={order.status} />

        {paid && (
          <PurchaseEvent
            orderId={order.id}
            total={order.total}
            items={order.lines.map((line) => ({
              id: line.productId,
              name: line.name,
              quantity: line.quantity,
              price: line.unitPrice,
            }))}
          />
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/catalog" className="btn-primary">
            Keep Shopping
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact the Team
          </Link>
        </div>
      </div>
    </div>
  );
}
