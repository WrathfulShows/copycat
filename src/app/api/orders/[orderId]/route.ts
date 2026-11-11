import { NextResponse } from 'next/server';
import { getOrderStore } from '@/lib/orders';

export const runtime = 'nodejs';

/**
 * Public order status for the success page. Requires the unguessable order
 * token; returns no customer or address data.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  const token = new URL(request.url).searchParams.get('token') ?? '';

  const order = await getOrderStore().get(orderId);
  if (!order || !token || order.token !== token) {
    return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  }

  return NextResponse.json({
    id: order.id,
    status: order.status,
    paidAt: order.paidAt,
    total: order.total,
    currency: order.currency,
  });
}
