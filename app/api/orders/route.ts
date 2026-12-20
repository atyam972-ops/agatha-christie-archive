import { NextResponse } from 'next/server';
import { ensureDb, getClient, one } from '@/lib/db';
import { cleanText, jsonError, serverError, toPositiveInt } from '@/lib/api';
import { getOrder } from '@/lib/orders';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT } from '@/lib/types';
import type { Book } from '@/lib/types';

export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type RequestedItem = { bookId: number; qty: number };

class OrderError extends Error {
  status: number;
  code: string;
  constructor(message: string, status: number, code: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return jsonError('Invalid request body.');
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonError('Invalid request body.');
  }

  const customer = (body.customer && typeof body.customer === 'object' ? body.customer : {}) as Record<string, unknown>;
  const fullName = cleanText(customer.fullName, 120);
  const email = cleanText(customer.email, 160).toLowerCase();
  const phone = cleanText(customer.phone, 40);
  const address = cleanText(customer.address, 400);
  const city = cleanText(customer.city, 120);
  const notes = cleanText(customer.notes, 800);
  const paymentMethod = body.payment_method === 'bank' ? 'bank' : 'cod';

  if (fullName.length < 2) return jsonError('Please enter your full name.', 422, { field: 'fullName' });
  if (!EMAIL_RE.test(email)) return jsonError('Please enter a valid email address.', 422, { field: 'email' });
  if (phone.replace(/\D/g, '').length < 6) return jsonError('Please enter a valid phone number.', 422, { field: 'phone' });
  if (address.length < 5) return jsonError('Please enter your street address.', 422, { field: 'address' });
  if (city.length < 2) return jsonError('Please enter your city.', 422, { field: 'city' });

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0) return jsonError('Your cart is empty.', 422);

  const merged = new Map<number, number>();
  for (const raw of rawItems) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Record<string, unknown>;
    const bookId = toPositiveInt(item.bookId, 0, 1, 1_000_000);
    const qty = toPositiveInt(item.qty, 0, 1, 99);
    if (!bookId || !qty) return jsonError('A cart item is invalid.', 422);
    merged.set(bookId, Math.min(99, (merged.get(bookId) ?? 0) + qty));
  }
  const requested: RequestedItem[] = [...merged.entries()].map(([bookId, qty]) => ({ bookId, qty }));
  if (requested.length === 0) return jsonError('Your cart is empty.', 422);

  await ensureDb();
  const tx = await getClient().transaction('write');
  try {
    const lines: { book: Book; qty: number }[] = [];
    for (const item of requested) {
      const res = await tx.execute({ sql: 'SELECT * FROM books WHERE id = ?', args: [item.bookId] });
      const book = res.rows[0] as unknown as Book | undefined;
      if (!book) {
        throw new OrderError('One of the books in your cart is no longer available.', 409, 'UNAVAILABLE');
      }
      if (Number(book.stock) < item.qty) {
        throw new OrderError(
          Number(book.stock) > 0
            ? `Only ${book.stock} copies of “${book.title_en}” are left in stock.`
            : `“${book.title_en}” is out of stock.`,
          409,
          'STOCK'
        );
      }
      lines.push({ book, qty: item.qty });
    }

    const subtotal = Math.round(lines.reduce((sum, l) => sum + Number(l.book.price) * l.qty, 0) * 100) / 100;
    const shippingSetting = await tx.execute({ sql: "SELECT value FROM settings WHERE key = 'free_shipping_threshold'", args: [] });
    const flatSetting = await tx.execute({ sql: "SELECT value FROM settings WHERE key = 'shipping_flat'", args: [] });
    const threshold = Number(shippingSetting.rows[0]?.value ?? FREE_SHIPPING_THRESHOLD);
    const flat = Number(flatSetting.rows[0]?.value ?? SHIPPING_FLAT);
    const shipping = subtotal >= (Number.isFinite(threshold) ? threshold : FREE_SHIPPING_THRESHOLD) ? 0 : (Number.isFinite(flat) ? flat : SHIPPING_FLAT);
    const total = Math.round((subtotal + shipping) * 100) / 100;

    const suffix =
      Date.now().toString(36).slice(-5).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();
    const orderCode = `CA-${suffix}`;

    await tx.execute({
      sql: `INSERT INTO orders (order_code, customer_name, email, phone, address, city, notes, payment_method, subtotal, shipping, total, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
      args: [orderCode, fullName, email, phone, address, city, notes, paymentMethod, subtotal, shipping, total]
    });
    for (const line of lines) {
      // Look the order up by its unique code so this also works when writes
      // are queued into a single D1 batch instead of an interactive tx.
      await tx.execute({
        sql: `INSERT INTO order_items (order_id, book_id, slug, title_en, title_ar, unit_price, qty)
              SELECT id, ?, ?, ?, ?, ?, ? FROM orders WHERE order_code = ?`,
        args: [line.book.id, line.book.slug, line.book.title_en, line.book.title_ar, Number(line.book.price), line.qty, orderCode]
      });
      await tx.execute({
        sql: "UPDATE books SET stock = stock - ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?",
        args: [line.qty, line.book.id]
      });
    }
    await tx.commit();

    const savedRow = await one<{ id: number }>('SELECT id FROM orders WHERE order_code = ?', [orderCode]);
    const saved = savedRow ? await getOrder(Number(savedRow.id)) : null;
    if (!saved) return serverError(new Error('Order was saved but could not be read back.'));
    return NextResponse.json({ order: saved }, { status: 201 });
  } catch (err) {
    try {
      await tx.rollback();
    } catch {
      /* transaction already closed */
    }
    if (err instanceof OrderError) return jsonError(err.message, err.status, { code: err.code });
    return serverError(err);
  }
}
