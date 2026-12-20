'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from 'react';
import type { Book, CartItem, Order } from '@/lib/types';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT } from '@/lib/types';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';

export type CartView = 'cart' | 'checkout' | 'success';

export type SellableBook = Pick<
  Book,
  'id' | 'slug' | 'title_en' | 'title_ar' | 'series_en' | 'series_ar' | 'year' | 'price' | 'stock' | 'cover_style'
>;

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  isOpen: boolean;
  view: CartView;
  lastOrder: Order | null;
  addBook: (book: SellableBook, qty?: number, openDrawer?: boolean) => void;
  setQty: (bookId: number, qty: number) => void;
  remove: (bookId: number) => void;
  clear: () => void;
  openCart: (view?: CartView) => void;
  closeCart: () => void;
  setView: (view: CartView) => void;
  completeOrder: (order: Order) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'ca_cart_v1';

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(it => it && typeof it === 'object' && Number.isFinite(Number(it.bookId)) && Number(it.qty) > 0)
      .map(it => ({
        bookId: Number(it.bookId),
        slug: String(it.slug ?? ''),
        title_en: String(it.title_en ?? ''),
        title_ar: String(it.title_ar ?? it.title_en ?? ''),
        series_en: String(it.series_en ?? ''),
        series_ar: String(it.series_ar ?? ''),
        year: Number(it.year ?? 0),
        price: Number(it.price ?? 0),
        stock: Number(it.stock ?? 0),
        cover_style: String(it.cover_style ?? 'train-midnight'),
        qty: Math.max(1, Math.round(Number(it.qty)))
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [view, setViewState] = useState<CartView>('cart');
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const hydrated = useRef(false);

  useEffect(() => {
    const stored = readStoredCart();
    if (stored.length) setItems(stored);
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items]);

  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      unlockScroll();
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const addBook = useCallback((book: SellableBook, qty = 1, openDrawer = true) => {
    if (book.stock <= 0) return;
    setItems(prev => {
      const existing = prev.find(i => i.bookId === book.id);
      if (existing) {
        return prev.map(i =>
          i.bookId === book.id ? { ...i, qty: Math.min(book.stock, i.qty + qty), price: book.price, stock: book.stock } : i
        );
      }
      const item: CartItem = {
        bookId: book.id,
        slug: book.slug,
        title_en: book.title_en,
        title_ar: book.title_ar,
        series_en: book.series_en,
        series_ar: book.series_ar,
        year: book.year,
        price: book.price,
        stock: book.stock,
        cover_style: book.cover_style,
        qty: Math.min(book.stock, Math.max(1, qty))
      };
      return [...prev, item];
    });
    if (openDrawer) {
      setViewState('cart');
      setIsOpen(true);
    }
  }, []);

  const setQty = useCallback((bookId: number, qty: number) => {
    setItems(prev =>
      prev.map(i => {
        if (i.bookId !== bookId) return i;
        const cap = i.stock > 0 ? i.stock : 99;
        return { ...i, qty: Math.min(cap, Math.max(1, Math.round(qty))) };
      })
    );
  }, []);

  const remove = useCallback((bookId: number) => {
    setItems(prev => prev.filter(i => i.bookId !== bookId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const openCart = useCallback((nextView: CartView = 'cart') => {
    setViewState(nextView);
    setIsOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsOpen(false), []);
  const setView = useCallback((nextView: CartView) => setViewState(nextView), []);

  const completeOrder = useCallback((order: Order) => {
    setLastOrder(order);
    setItems([]);
    setViewState('success');
    setIsOpen(true);
  }, []);

  const { count, subtotal, shipping, total } = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = Math.round(items.reduce((sum, i) => sum + i.price * i.qty, 0) * 100) / 100;
    const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
    return { count, subtotal, shipping, total: Math.round((subtotal + shipping) * 100) / 100 };
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items, count, subtotal, shipping, total, isOpen, view, lastOrder,
      addBook, setQty, remove, clear, openCart, closeCart, setView, completeOrder
    }),
    [items, count, subtotal, shipping, total, isOpen, view, lastOrder, addBook, setQty, remove, clear, openCart, closeCart, setView, completeOrder]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
