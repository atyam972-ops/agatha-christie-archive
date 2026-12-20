import { NextResponse } from 'next/server';
import { all, dbLabel, one } from '@/lib/db';
import { requireAdmin, serverError } from '@/lib/api';
import { listOrders } from '@/lib/orders';
import type { Book, OrderStatus } from '@/lib/types';
import { ORDER_STATUSES } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const [bookAgg, statusRows, lowStockBooks, orders] = await Promise.all([
      one<{ count: number; total_stock: number; stock_value: number }>(
        'SELECT COUNT(*) AS count, COALESCE(SUM(stock), 0) AS total_stock, COALESCE(SUM(price * stock), 0) AS stock_value FROM books'
      ),
      all<{ status: string; n: number }>('SELECT status, COUNT(*) AS n FROM orders GROUP BY status'),
      all<Book>('SELECT * FROM books WHERE stock <= 5 ORDER BY stock ASC, sort_order ASC'),
      listOrders()
    ]);

    const byStatus = Object.fromEntries(ORDER_STATUSES.map(s => [s, 0])) as Record<OrderStatus, number>;
    for (const row of statusRows) {
      if (row.status in byStatus) byStatus[row.status as OrderStatus] = Number(row.n);
    }
    const totalOrders = Object.values(byStatus).reduce((a, b) => a + b, 0);
    const revenue = orders
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + Number(o.total), 0);
    const unitsSold = orders
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + (o.items ?? []).reduce((s, i) => s + i.qty, 0), 0);

    return NextResponse.json({
      storage: dbLabel(),
      stats: {
        books: Number(bookAgg?.count ?? 0),
        totalStock: Number(bookAgg?.total_stock ?? 0),
        stockValue: Math.round(Number(bookAgg?.stock_value ?? 0) * 100) / 100,
        orders: totalOrders,
        revenue: Math.round(revenue * 100) / 100,
        unitsSold,
        byStatus,
        lowStockBooks,
        recentOrders: orders.slice(0, 5)
      }
    });
  } catch (err) {
    return serverError(err);
  }
}
