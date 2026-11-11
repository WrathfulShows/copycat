import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getOrderStore } from '@/lib/orders';
import { mockPaymentsAllowed } from '@/lib/payments';
import { formatPrice } from '@/data/products';
import MockPayActions from '@/components/checkout/MockPayActions';

export const dynamic = 'force-dynamic';

/**
 * Development-only stand-in for the provider's hosted page. It exists so the
 * order state machine can be exercised without sandbox keys. It is not a
 * payment flow: no card fields, and it 404s in production.
 */
export default async function MockPayPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; token?: string }>;
}) {
  if (!mockPaymentsAllowed()) notFound();

  const { order: orderId, token } = await searchParams;
  const order = orderId ? await getOrderStore().get(orderId) : null;
  if (!order || !token || order.token !== token) notFound();

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-16">
      <div className="w-full max-w-md border border-mocha-200 bg-white p-8">
        <p className="text-[11px] uppercase tracking-widest2 text-mocha-600">
          Development harness — no real payment
        </p>
        <h1 className="mt-2 font-display text-2xl font-light text-ash-900">
          Mock provider page
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ash-600">
          This page replaces the Dojo hosted checkout locally. It exists so the order and webhook
          state machine can be tested without sandbox keys. It is disabled in production.
        </p>

        <dl className="mt-5 space-y-1 border-y border-mocha-200 py-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-ash-500">Order</dt>
            <dd className="text-ash-900">{order.id}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ash-500">Total</dt>
            <dd className="text-ash-900">{formatPrice(order.total, order.currency)}</dd>
          </div>
        </dl>

        <div className="mt-6">
          <MockPayActions
            orderId={order.id}
            token={order.token}
            total={formatPrice(order.total, order.currency)}
          />
        </div>

        <p className="mt-6 text-center text-[11px] text-ash-500">
          <Link href="/catalog" className="underline">
            Abandon and return to catalogue
          </Link>
        </p>
      </div>
    </div>
  );
}
