import { NextResponse } from 'next/server';
import { requireAdmin, serverError } from '@/lib/api';
import { listOrders } from '@/lib/orders';

export const dynamic = 'force-dynamic';

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const orders = await listOrders();
    return NextResponse.json({ orders });
  } catch (err) {
    return serverError(err);
  }
}
