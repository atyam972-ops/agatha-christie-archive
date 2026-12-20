import { NextResponse } from 'next/server';
import { ensureDb, getClient } from '@/lib/db';
import { jsonError, requireAdmin, serverError } from '@/lib/api';
import { getOrder, isOrderStatus } from '@/lib/orders';
import type { Order, OrderItem } from '@/lib/types';

export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ id: string }> };

class StatusError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function PATCH(request: Request, ctx: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id) || id <= 0) return jsonError('Invalid order id.', 400);

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object') return jsonError('Invalid request body.');
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonError('Invalid request body.');
  }
  const nextStatus = body.status;
  if (!isOrderStatus(nextStatus)) return jsonError('Unknown order status.', 422);

  await ensureDb();
  const tx = await getClient().transaction('write');
  try {
    const orderRes = await tx.execute({ sql: 'SELECT * FROM orders WHERE id = ?', args: [id] });
    const order = orderRes.rows[0] as unknown as Order | undefined;
    if (!order) throw new StatusError('Order not found.', 404);

    const previous = order.status;
    if (previous !== nextStatus) {
      const itemsRes = await tx.execute({ sql: 'SELECT * FROM order_items WHERE order_id = ?', args: [id] });
      const items = itemsRes.rows as unknown as OrderItem[];

      if (nextStatus === 'cancelled' && previous !== 'cancelled') {
        // Returning a cancelled order's copies to stock.
        for (const item of items) {
          await tx.execute({
            sql: "UPDATE books SET stock = stock + ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?",
            args: [item.qty, item.book_id]
          });
        }
      } else if (previous === 'cancelled' && nextStatus !== 'cancelled') {
        // Reopening a cancelled order needs the copies again.
        for (const item of items) {
          const bookRes = await tx.execute({ sql: 'SELECT title_en, stock FROM books WHERE id = ?', args: [item.book_id] });
          const book = bookRes.rows[0] as unknown as { title_en: string; stock: number } | undefined;
          if (!book) throw new StatusError('A book in this order no longer exists, so the order cannot be reopened.', 409);
          if (Number(book.stock) < item.qty) {
            throw new StatusError(`Only ${book.stock} copies of “${book.title_en}” are in stock; restock before reopening this order.`, 409);
          }
          await tx.execute({
            sql: "UPDATE books SET stock = stock - ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?",
            args: [item.qty, item.book_id]
          });
        }
      }
      await tx.execute({
        sql: "UPDATE orders SET status = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?",
        args: [nextStatus, id]
      });
    }
    await tx.commit();
    const updated = await getOrder(id);
    return NextResponse.json({ order: updated });
  } catch (err) {
    try {
      await tx.rollback();
    } catch {
      /* already closed */
    }
    if (err instanceof StatusError) return jsonError(err.message, err.status);
    return serverError(err);
  }
}
