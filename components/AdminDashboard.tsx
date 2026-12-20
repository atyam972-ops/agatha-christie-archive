'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AdminBookModal } from './AdminBookModal';
import { BookCover } from './BookCover';
import { money, formatDate } from '@/lib/format';
import { ORDER_STATUSES, type Book, type Order, type OrderStatus } from '@/lib/types';

type Tab = 'overview' | 'books' | 'orders';

type Stats = {
  books: number;
  totalStock: number;
  stockValue: number;
  orders: number;
  revenue: number;
  unitsSold: number;
  byStatus: Record<OrderStatus, number>;
  lowStockBooks: Book[];
  recentOrders: Order[];
};

const STATUS_LABEL: Record<OrderStatus, string> = {
  new: 'New',
  confirmed: 'Confirmed',
  packed: 'Packed',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

const PAYMENT_LABEL: Record<string, string> = {
  cod: 'Pay on delivery',
  bank: 'Bank transfer'
};

function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={`ord-badge ord-${status}`}>{STATUS_LABEL[status]}</span>;
}

function StatCard({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: boolean }) {
  return (
    <div className={`stat-card${accent ? ' stat-card-accent' : ''}`}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-sub">{sub}</span>
    </div>
  );
}

function itemsCount(order: Order): number {
  return (order.items ?? []).reduce((sum, i) => sum + i.qty, 0);
}

export function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('overview');
  const [stats, setStats] = useState<Stats | null>(null);
  const [storage, setStorage] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [bookModal, setBookModal] = useState<{ mode: 'create' | 'edit'; book: Book | null } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Book | null>(null);
  const [busyOrder, setBusyOrder] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const noticeTimer = useRef<number | null>(null);

  const flash = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(''), 3600);
  }, []);

  useEffect(
    () => () => {
      if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    },
    []
  );

  const load = useCallback(
    async (soft = false) => {
      if (soft) setRefreshing(true);
      else setLoading(true);
      setError('');
      try {
        const [sRes, bRes, oRes] = await Promise.all([
          fetch('/api/admin/stats', { cache: 'no-store' }),
          fetch('/api/admin/books', { cache: 'no-store' }),
          fetch('/api/admin/orders', { cache: 'no-store' })
        ]);
        if (sRes.status === 401 || bRes.status === 401 || oRes.status === 401) {
          router.replace('/admin/login');
          router.refresh();
          return;
        }
        if (!sRes.ok || !bRes.ok || !oRes.ok) throw new Error('Request failed');
        const [sData, bData, oData] = await Promise.all([sRes.json(), bRes.json(), oRes.json()]);
        setStats(sData.stats as Stats);
        setStorage(String(sData.storage ?? ''));
        setBooks((bData.books ?? []) as Book[]);
        setOrders((oData.orders ?? []) as Order[]);
      } catch {
        setError('Could not load the dashboard data. Check that the database is connected, then try again.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [router]
  );

  useEffect(() => {
    void load();
  }, [load]);

  const closeBookModal = useCallback(() => setBookModal(null), []);

  async function logout() {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {
      /* clearing the client route is still useful */
    }
    router.replace('/admin/login');
    router.refresh();
  }

  async function updateStatus(order: Order, status: OrderStatus) {
    if (status === order.status) return;
    setBusyOrder(order.id);
    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        flash(data.error || 'Could not update the order status.');
        await load(true);
        return;
      }
      const code = data.order?.order_code ?? order.order_code;
      if (status === 'cancelled') flash(`${code} cancelled — its copies are back in stock.`);
      else flash(`${code} marked ${STATUS_LABEL[status]}.`);
      await load(true);
    } catch {
      flash('Network error. The order was not updated.');
    } finally {
      setBusyOrder(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/books/${target.id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setDeleteTarget(null);
        flash(data.error || 'Could not remove the book.');
        return;
      }
      setDeleteTarget(null);
      flash(`“${target.title_en}” was removed from the shelf.`);
      await load(true);
    } catch {
      flash('Network error. The book was not removed.');
    } finally {
      setDeleting(false);
    }
  }

  function openOrderFromOverview(id: number) {
    setTab('orders');
    window.setTimeout(() => {
      const el = document.getElementById(`order-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.querySelector('details')?.setAttribute('open', '');
      }
    }, 90);
  }

  const newOrders = stats?.byStatus.new ?? orders.filter(o => o.status === 'new').length;

  return (
    <div className="admin-shell">
      <header className="admin-head">
        <div className="admin-brand">
          <span className="admin-mark">AGATHA CHRISTIE</span>
          <span className="admin-sub">Bookseller dashboard</span>
        </div>

        <nav className="admin-tabs" aria-label="Dashboard sections">
          <button type="button" className={tab === 'overview' ? 'is-on' : ''} onClick={() => setTab('overview')}>
            Overview
          </button>
          <button type="button" className={tab === 'books' ? 'is-on' : ''} onClick={() => setTab('books')}>
            Books <span className="tab-count">{books.length}</span>
          </button>
          <button type="button" className={tab === 'orders' ? 'is-on' : ''} onClick={() => setTab('orders')}>
            Orders <span className="tab-count">{orders.length}</span>
            {newOrders > 0 && <span className="tab-new">{newOrders} new</span>}
          </button>
        </nav>

        <div className="admin-head-actions">
          <Link href="/" target="_blank" className="admin-ghost">
            View storefront <span aria-hidden="true">↗</span>
          </Link>
          <button type="button" className="admin-btn admin-btn-sm" onClick={() => load(true)} disabled={refreshing || loading}>
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
          <button type="button" className="admin-btn admin-btn-sm" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <div className="admin-banner">
        <span className="db-pill">
          <i aria-hidden="true" />
          Database: {storage || 'connected'}
        </span>
        <span>Changes here update the live storefront immediately. Cancelling an order returns its copies to stock.</span>
      </div>

      {error && (
        <div className="admin-error" role="alert">
          <span>{error}</span>
          <button type="button" className="admin-btn admin-btn-sm" onClick={() => load()}>
            Try again
          </button>
        </div>
      )}

      {loading && !stats && !error ? (
        <div className="admin-loading">
          <span className="admin-spinner" aria-hidden="true" />
          Loading the stockroom…
        </div>
      ) : (
        <div className="admin-main">
          {tab === 'overview' && stats && (
            <>
              <div className="admin-section-head">
                <div>
                  <h1>Good day, bookseller.</h1>
                  <p>Here is how the shop is doing right now.</p>
                </div>
                <button type="button" className="admin-btn primary" onClick={() => setBookModal({ mode: 'create', book: null })}>
                  + Add a book
                </button>
              </div>

              <section className="ov-stats" aria-label="Shop totals">
                <StatCard
                  label="Revenue"
                  value={money(stats.revenue)}
                  sub={`${stats.unitsSold} copies sold · cancelled orders excluded`}
                  accent
                />
                <StatCard
                  label="Orders"
                  value={String(stats.orders)}
                  sub={newOrders > 0 ? `${newOrders} new waiting to be confirmed` : 'No new orders waiting'}
                />
                <StatCard
                  label="Titles on the shelf"
                  value={String(stats.books)}
                  sub={`${stats.totalStock} copies in stock`}
                />
                <StatCard label="Stock value" value={money(stats.stockValue)} sub="Retail value of copies on hand" />
              </section>

              <section className="ov-pipeline" aria-label="Order pipeline">
                {ORDER_STATUSES.map(s => (
                  <div key={s} className={`pipe-step pipe-${s}`}>
                    <span className="pipe-dot" aria-hidden="true" />
                    <div>
                      <small>{STATUS_LABEL[s]}</small>
                      <strong>{stats.byStatus[s] ?? 0}</strong>
                    </div>
                  </div>
                ))}
              </section>

              <div className="ov-grid">
                <section className="ov-panel">
                  <header>
                    <h2>Low stock</h2>
                    <span>
                      {stats.lowStockBooks.length === 0
                        ? 'Everything is well stocked'
                        : `${stats.lowStockBooks.length} title${stats.lowStockBooks.length === 1 ? '' : 's'} at five copies or fewer`}
                    </span>
                  </header>
                  {stats.lowStockBooks.length === 0 ? (
                    <p className="ov-empty">No title is running low right now.</p>
                  ) : (
                    <ul className="low-list">
                      {stats.lowStockBooks.map(b => (
                        <li key={b.id}>
                          <span className="low-cover">
                            <BookCover title={b.title_en} styleId={b.cover_style} year={b.year} />
                          </span>
                          <span className="low-info">
                            <strong>{b.title_en}</strong>
                            <small>
                              {money(b.price)} · {b.year}
                            </small>
                          </span>
                          <span className={`stock-pill ${b.stock <= 0 ? 'is-out' : 'is-low'}`}>
                            {b.stock <= 0 ? 'Out of stock' : `${b.stock} left`}
                          </span>
                          <button
                            type="button"
                            className="admin-mini"
                            onClick={() => setBookModal({ mode: 'edit', book: b })}
                          >
                            Restock
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="ov-panel">
                  <header>
                    <h2>Recent orders</h2>
                    <button type="button" className="admin-link" onClick={() => setTab('orders')}>
                      All orders →
                    </button>
                  </header>
                  {stats.recentOrders.length === 0 ? (
                    <p className="ov-empty">
                      No orders yet. When a customer completes checkout, the order appears here and in the Orders tab.
                    </p>
                  ) : (
                    <ul className="recent-list">
                      {stats.recentOrders.map(o => (
                        <li key={o.id}>
                          <button type="button" onClick={() => openOrderFromOverview(o.id)}>
                            <span className="recent-code">{o.order_code}</span>
                            <span className="recent-name">
                              {o.customer_name}
                              <small>
                                {formatDate(o.created_at)} · {itemsCount(o)} copies
                              </small>
                            </span>
                            <span className="recent-total">{money(o.total)}</span>
                            <StatusBadge status={o.status} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            </>
          )}

          {tab === 'books' && (
            <>
              <div className="admin-section-head">
                <div>
                  <h1>The shelf</h1>
                  <p>
                    {books.length} title{books.length === 1 ? '' : 's'} · changes go live immediately, on both the
                    English and Arabic storefront.
                  </p>
                </div>
                <button type="button" className="admin-btn primary" onClick={() => setBookModal({ mode: 'create', book: null })}>
                  + Add a book
                </button>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table books-table">
                  <thead>
                    <tr>
                      <th>Book</th>
                      <th>Year</th>
                      <th>Series</th>
                      <th className="ta-end">Price</th>
                      <th className="ta-end">Stock</th>
                      <th className="ta-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map(b => (
                      <tr key={b.id}>
                        <td>
                          <div className="book-cell">
                            <span className="book-cell-cover">
                              <BookCover title={b.title_en} styleId={b.cover_style} year={b.year} />
                            </span>
                            <span className="book-cell-info">
                              <strong>{b.title_en}</strong>
                              <small dir="rtl" lang="ar">
                                {b.title_ar}
                              </small>
                              <em>/{b.slug}</em>
                            </span>
                          </div>
                        </td>
                        <td>{b.year}</td>
                        <td>
                          <span className="series-en">{b.series_en}</span>
                          <small dir="rtl" lang="ar" className="series-ar">
                            {b.series_ar}
                          </small>
                        </td>
                        <td className="ta-end mono">{money(b.price)}</td>
                        <td className="ta-end">
                          <span className={`stock-pill ${b.stock <= 0 ? 'is-out' : b.stock <= 5 ? 'is-low' : 'is-in'}`}>
                            {b.stock <= 0 ? 'Out' : `${b.stock} copies`}
                          </span>
                        </td>
                        <td className="ta-end">
                          <div className="row-actions">
                            <button type="button" className="admin-mini" onClick={() => setBookModal({ mode: 'edit', book: b })}>
                              Edit
                            </button>
                            <button type="button" className="admin-mini danger" onClick={() => setDeleteTarget(b)}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {books.length === 0 && (
                      <tr>
                        <td colSpan={6}>
                          <div className="table-empty">
                            No books yet. Use <strong>+ Add a book</strong> to stock the first title.
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === 'orders' && (
            <>
              <div className="admin-section-head">
                <div>
                  <h1>Order book</h1>
                  <p>
                    {orders.length} order{orders.length === 1 ? '' : 's'} · {newOrders} new. Move each order through the
                    pipeline as you confirm, pack and ship it.
                  </p>
                </div>
                <button type="button" className="admin-btn" onClick={() => load(true)} disabled={refreshing}>
                  {refreshing ? 'Refreshing…' : 'Refresh orders'}
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="admin-empty">
                  <span className="empty-icon" aria-hidden="true">
                    ✉
                  </span>
                  <h2>No orders yet</h2>
                  <p>
                    Orders placed through the storefront checkout land here instantly with the customer’s delivery
                    details and the books they chose.
                  </p>
                  <Link href="/" target="_blank" className="admin-btn primary">
                    Open the storefront ↗
                  </Link>
                </div>
              ) : (
                <div className="orders-list">
                  {orders.map(o => (
                    <article className="order-card" id={`order-${o.id}`} key={o.id}>
                      <div className="order-row">
                        <div className="order-id">
                          <strong>{o.order_code}</strong>
                          <small>{formatDate(o.created_at)}</small>
                        </div>
                        <div className="order-customer">
                          <strong>{o.customer_name}</strong>
                          <small>
                            {o.email} · {o.phone}
                          </small>
                        </div>
                        <div className="order-total">
                          <strong>{money(o.total)}</strong>
                          <small>
                            {itemsCount(o)} copies · {PAYMENT_LABEL[o.payment_method] ?? o.payment_method}
                          </small>
                        </div>
                        <div className="order-status">
                          <label htmlFor={`status-${o.id}`} className="sr-only">
                            Order status
                          </label>
                          <select
                            id={`status-${o.id}`}
                            className={`status-select ord-${o.status}`}
                            value={o.status}
                            disabled={busyOrder === o.id}
                            onChange={e => updateStatus(o, e.target.value as OrderStatus)}
                          >
                            {ORDER_STATUSES.map(s => (
                              <option key={s} value={s}>
                                {STATUS_LABEL[s]}
                              </option>
                            ))}
                          </select>
                          {busyOrder === o.id && <span className="order-busy">Saving…</span>}
                        </div>
                      </div>

                      <details className="order-details">
                        <summary>
                          <span>View items, delivery &amp; notes</span>
                          <span className="summary-hint">
                            {o.status === 'cancelled' ? 'Cancelled — copies returned to stock' : 'Click to expand'}
                          </span>
                        </summary>
                        <div className="order-detail-body">
                          <table className="order-items">
                            <thead>
                              <tr>
                                <th>Book</th>
                                <th className="ta-end">Qty</th>
                                <th className="ta-end">Unit price</th>
                                <th className="ta-end">Line total</th>
                              </tr>
                            </thead>
                            <tbody>
                              {(o.items ?? []).map(item => (
                                <tr key={item.id}>
                                  <td>
                                    <strong>{item.title_en}</strong>
                                    <small dir="rtl" lang="ar">
                                      {item.title_ar}
                                    </small>
                                  </td>
                                  <td className="ta-end">{item.qty}</td>
                                  <td className="ta-end">{money(item.unit_price)}</td>
                                  <td className="ta-end">{money(item.unit_price * item.qty)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>

                          <div className="order-detail-grid">
                            <dl className="order-facts">
                              <div>
                                <dt>Delivery address</dt>
                                <dd>
                                  {o.address}, {o.city}
                                </dd>
                              </div>
                              <div>
                                <dt>Payment method</dt>
                                <dd>{PAYMENT_LABEL[o.payment_method] ?? o.payment_method}</dd>
                              </div>
                              <div>
                                <dt>Customer notes</dt>
                                <dd>{o.notes ? o.notes : '—'}</dd>
                              </div>
                            </dl>
                            <dl className="order-totals">
                              <div>
                                <dt>Subtotal</dt>
                                <dd>{money(o.subtotal)}</dd>
                              </div>
                              <div>
                                <dt>Shipping</dt>
                                <dd>{o.shipping === 0 ? 'Free' : money(o.shipping)}</dd>
                              </div>
                              <div className="order-grand">
                                <dt>Total</dt>
                                <dd>{money(o.total)}</dd>
                              </div>
                            </dl>
                          </div>
                        </div>
                      </details>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {bookModal && (
        <AdminBookModal
          mode={bookModal.mode}
          book={bookModal.book}
          onClose={closeBookModal}
          onSaved={message => {
            setBookModal(null);
            flash(message);
            void load(true);
          }}
        />
      )}

      {deleteTarget && (
        <div className="admin-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
          <div className="admin-modal-backdrop" onClick={() => !deleting && setDeleteTarget(null)} />
          <div className="admin-modal-panel admin-confirm">
            <span className="modal-eyebrow">REMOVE TITLE</span>
            <h2 id="delete-title">Remove “{deleteTarget.title_en}”?</h2>
            <p>
              The book disappears from the storefront immediately. Past orders keep their own copy of the title and
              price. This cannot be undone.
            </p>
            <div className="confirm-actions">
              <button type="button" className="admin-btn" onClick={() => setDeleteTarget(null)} disabled={deleting}>
                Keep the book
              </button>
              <button type="button" className="admin-btn danger" onClick={confirmDelete} disabled={deleting}>
                {deleting ? 'Removing…' : 'Remove book'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`admin-toast${notice ? ' is-on' : ''}`} role="status" aria-live="polite">
        {notice}
      </div>
    </div>
  );
}
