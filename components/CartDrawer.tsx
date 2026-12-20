'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useCart } from './CartProvider';
import { useLang } from './LangProvider';
import { BookCover } from './BookCover';
import { UI, tx, type UIKey } from '@/lib/i18n';
import { money } from '@/lib/format';
import type { Order } from '@/lib/types';

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
};

const EMPTY_FORM: FormState = { fullName: '', email: '', phone: '', address: '', city: '', notes: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function CartDrawer() {
  const {
    items, subtotal, shipping, total, isOpen, view, lastOrder,
    setQty, remove, closeCart, setView, completeOrder
  } = useCart();
  const { lang } = useLang();
  const tt = (key: UIKey) => UI[lang][key];

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [payment, setPayment] = useState<'cod' | 'bank'>('cod');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setSubmitting(false);
    }
  }, [view, isOpen]);

  const setField =
    (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm(prev => ({ ...prev, [key]: e.target.value }));
    };

  function validate(): string {
    if (form.fullName.trim().length < 2) return tt('errFullName');
    if (!EMAIL_RE.test(form.email.trim())) return tt('errEmail');
    if (form.phone.replace(/\D/g, '').length < 6) return tt('errPhone');
    if (form.address.trim().length < 5) return tt('errAddress');
    if (form.city.trim().length < 2) return tt('errCity');
    return '';
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    if (items.length === 0) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            fullName: form.fullName.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
            city: form.city.trim(),
            notes: form.notes.trim()
          },
          payment_method: payment,
          items: items.map(i => ({ bookId: i.bookId, qty: i.qty }))
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.order) {
        completeOrder(data.order as Order);
        setForm(EMPTY_FORM);
        setPayment('cod');
      } else if (data.code === 'STOCK' || data.code === 'UNAVAILABLE') {
        setError(tt('errorStock'));
      } else {
        setError(tt('errorOrder'));
      }
    } catch {
      setError(tt('errorOrder'));
    } finally {
      setSubmitting(false);
    }
  }

  const drawerTitle =
    view === 'success' ? tt('orderConfirmed') : view === 'checkout' ? tt('checkoutTitle') : tt('cartTitle');

  return (
    <div className="cart-layer" data-open={isOpen}>
      <div className="cart-backdrop" onClick={closeCart} aria-hidden="true" />
      <aside
        className="cart-drawer"
        data-open={isOpen}
        role="dialog"
        aria-modal="true"
        aria-label={drawerTitle}
      >
        <header className="cart-head">
          <div>
            <span className="drawer-eyebrow">{tt('cart')}</span>
            <h2>{drawerTitle}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label={tt('close')}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </header>

        {view === 'success' && lastOrder ? (
          <>
            <div className="cart-body success">
              <div className="success-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M4 12.5l5.2 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>{tt('orderConfirmed')}</h3>
              <p>{tt('orderConfirmedText')}</p>
              <div className="order-code">
                <span>{tt('orderCode')}</span>
                <strong>{lastOrder.order_code}</strong>
              </div>
              <ul className="success-items">
                {(lastOrder.items ?? []).map(item => (
                  <li key={item.id}>
                    <span>
                      {item.qty}× {lang === 'ar' ? item.title_ar || item.title_en : item.title_en}
                    </span>
                    <span>{money(item.unit_price * item.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="sum-box">
                <div className="sum-row">
                  <span>{tt('subtotal')}</span>
                  <span>{money(lastOrder.subtotal)}</span>
                </div>
                <div className="sum-row">
                  <span>{tt('shipping')}</span>
                  <span>{lastOrder.shipping === 0 ? tt('shippingFree') : money(lastOrder.shipping)}</span>
                </div>
                <div className="sum-row total">
                  <span>{tt('total')}</span>
                  <span>{money(lastOrder.total)}</span>
                </div>
              </div>
              <p className="fine">{tt('noPaymentNote')}</p>
            </div>
            <footer className="cart-foot">
              <button type="button" className="btn btn-primary btn-block" onClick={closeCart}>
                {tt('keepBrowsing')}
              </button>
            </footer>
          </>
        ) : view === 'checkout' && items.length > 0 ? (
          <>
            <div className="cart-body">
              <button type="button" className="back-link" onClick={() => setView('cart')}>
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 6l-6 6 6 6" className="arrow-glyph" />
                </svg>
                {tt('backToCart')}
              </button>
              <form id="checkout-form" onSubmit={handleSubmit} noValidate>
                <p className="checkout-lede">{tt('contactDetails')}</p>
                {error && (
                  <div className="form-error" role="alert">
                    {error}
                  </div>
                )}
                <div className="fld-grid">
                  <label className="fld fld-full">
                    <span>
                      {tt('fullName')} *
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={setField('fullName')}
                      placeholder={lang === 'ar' ? 'مثال: سارة أحمد' : 'e.g. Sarah Ahmed'}
                    />
                  </label>
                  <label className="fld fld-full">
                    <span>
                      {tt('email')} *
                    </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      dir="ltr"
                      value={form.email}
                      onChange={setField('email')}
                      placeholder="name@example.com"
                    />
                  </label>
                  <label className="fld">
                    <span>
                      {tt('phone')} *
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      inputMode="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={setField('phone')}
                      placeholder="+20 100 000 0000"
                    />
                  </label>
                  <label className="fld">
                    <span>
                      {tt('city')} *
                    </span>
                    <input
                      type="text"
                      name="city"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={setField('city')}
                    />
                  </label>
                  <label className="fld fld-full">
                    <span>
                      {tt('address')} *
                    </span>
                    <input
                      type="text"
                      name="address"
                      autoComplete="street-address"
                      value={form.address}
                      onChange={setField('address')}
                    />
                  </label>
                  <label className="fld fld-full">
                    <span>{tt('notes')}</span>
                    <textarea
                      name="notes"
                      rows={2}
                      value={form.notes}
                      onChange={setField('notes')}
                      placeholder={tt('notesPlaceholder')}
                    />
                  </label>
                </div>

                <fieldset className="pay-group">
                  <legend>{tt('paymentMethod')}</legend>
                  <label className={`pay-opt ${payment === 'cod' ? 'is-on' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={payment === 'cod'}
                      onChange={() => setPayment('cod')}
                    />
                    <span className="pay-dot" aria-hidden="true" />
                    <span className="pay-text">
                      <strong>{tt('payOnDelivery')}</strong>
                      <small>{tt('payOnDeliveryHint')}</small>
                    </span>
                  </label>
                  <label className={`pay-opt ${payment === 'bank' ? 'is-on' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="bank"
                      checked={payment === 'bank'}
                      onChange={() => setPayment('bank')}
                    />
                    <span className="pay-dot" aria-hidden="true" />
                    <span className="pay-text">
                      <strong>{tt('bankTransfer')}</strong>
                      <small>{tt('bankTransferHint')}</small>
                    </span>
                  </label>
                </fieldset>
                <p className="fine">{tt('requiredNote')}</p>
              </form>
            </div>
            <footer className="cart-foot">
              <div className="sum-row">
                <span>{tt('subtotal')}</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="sum-row">
                <span>{tt('shipping')}</span>
                <span>{shipping === 0 ? tt('shippingFree') : money(shipping)}</span>
              </div>
              <div className="sum-row total">
                <span>{tt('total')}</span>
                <span>{money(total)}</span>
              </div>
              <button type="submit" form="checkout-form" className="btn btn-primary btn-block" disabled={submitting}>
                {submitting ? tt('placingOrder') : tt('placeOrder')}
              </button>
              <p className="foot-fine">{tt('noPaymentNote')}</p>
            </footer>
          </>
        ) : (
          <>
            <div className="cart-body">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <div className="empty-books" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <h3>{tt('cartEmptyTitle')}</h3>
                  <p>{tt('cartEmptyText')}</p>
                  <button type="button" className="btn btn-outline" onClick={closeCart}>
                    {tt('browseShelf')}
                  </button>
                </div>
              ) : (
                <>
                  <ul className="cart-items">
                    {items.map(item => (
                      <li className="cart-item" key={item.bookId}>
                        <div className="cart-thumb">
                          <BookCover
                            title={item.title_en}
                            styleId={item.cover_style}
                            year={item.year}
                            series={lang === 'ar' ? item.series_ar : item.series_en}
                          />
                        </div>
                        <div className="cart-info">
                          <h3>{lang === 'ar' ? item.title_ar || item.title_en : item.title_en}</h3>
                          <p className="cart-meta">
                            {lang === 'ar' ? item.series_ar || item.series_en : item.series_en} · {item.year}
                          </p>
                          <div className="cart-row">
                            <div className="qty" role="group" aria-label={tt('qty')}>
                              <button
                                type="button"
                                onClick={() => setQty(item.bookId, item.qty - 1)}
                                disabled={item.qty <= 1}
                                aria-label="-"
                              >
                                −
                              </button>
                              <span>{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => setQty(item.bookId, item.qty + 1)}
                                disabled={item.qty >= item.stock}
                                aria-label="+"
                              >
                                +
                              </button>
                            </div>
                            <span className="cart-line-price">{money(item.price * item.qty)}</span>
                          </div>
                          <button type="button" className="link-btn" onClick={() => remove(item.bookId)}>
                            {tt('remove')}
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="ship-note">{tt('freeShippingNote')}</p>
                </>
              )}
            </div>
            {items.length > 0 && (
              <footer className="cart-foot">
                <div className="sum-row">
                  <span>{tt('subtotal')}</span>
                  <span>{money(subtotal)}</span>
                </div>
                <div className="sum-row">
                  <span>{tt('shipping')}</span>
                  <span>{shipping === 0 ? tt('shippingFree') : money(shipping)}</span>
                </div>
                <div className="sum-row total">
                  <span>{tt('total')}</span>
                  <span>{money(total)}</span>
                </div>
                <button type="button" className="btn btn-primary btn-block" onClick={() => setView('checkout')}>
                  {tt('proceedCheckout')}
                </button>
                <button type="button" className="link-btn center" onClick={closeCart}>
                  {tt('continueShopping')}
                </button>
              </footer>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
