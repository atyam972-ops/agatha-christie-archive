import { all, one } from './db';
import type { Order, OrderItem, OrderStatus } from './types';

export async function listOrders(): Promise<Order[]> {
  const orders = await all<Order>('SELECT * FROM orders ORDER BY created_at DESC, id DESC');
  const items = await all<OrderItem>('SELECT * FROM order_items ORDER BY id ASC');
  const byOrder = new Map<number, OrderItem[]>();
  for (const item of items) {
    const list = byOrder.get(item.order_id) ?? [];
    list.push(item);
    byOrder.set(item.order_id, list);
  }
  return orders.map(o => ({ ...o, items: byOrder.get(o.id) ?? [] }));
}

export async function getOrder(id: number): Promise<Order | null> {
  const order = await one<Order>('SELECT * FROM orders WHERE id = ?', [id]);
  if (!order) return null;
  const items = await all<OrderItem>('SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC', [id]);
  return { ...order, items };
}

export function isOrderStatus(value: unknown): value is OrderStatus {
  return value === 'new' || value === 'confirmed' || value === 'packed' || value === 'shipped' || value === 'delivered' || value === 'cancelled';
}
