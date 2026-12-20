import { COVER_STYLES, getCoverStyle } from './cover';
import type { Book } from './types';

export type BookValues = {
  title_en: string;
  title_ar: string;
  year: number;
  series_en: string;
  series_ar: string;
  genre_en: string;
  genre_ar: string;
  pages: number;
  publisher: string;
  price: number;
  stock: number;
  rating: number;
  cover_style: string;
  synopsis_en: string;
  synopsis_ar: string;
  trivia_en: string;
  trivia_ar: string;
};

export const DEFAULT_BOOK: BookValues = {
  title_en: '',
  title_ar: '',
  year: new Date().getFullYear(),
  series_en: '',
  series_ar: '',
  genre_en: 'Detective fiction',
  genre_ar: 'رواية بوليسية',
  pages: 250,
  publisher: '',
  price: 20,
  stock: 0,
  rating: 4.5,
  cover_style: 'train-midnight',
  synopsis_en: '',
  synopsis_ar: '',
  trivia_en: '',
  trivia_ar: ''
};

const TEXT_KEYS = [
  'title_en', 'title_ar', 'series_en', 'series_ar', 'genre_en', 'genre_ar', 'publisher',
  'synopsis_en', 'synopsis_ar', 'trivia_en', 'trivia_ar'
] as const;

function asNumber(value: unknown): number {
  return typeof value === 'number' ? value : Number(value);
}

export function readBookInput(
  input: unknown,
  existing?: Partial<Book>
): { values: BookValues; error?: undefined } | { values?: undefined; error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: 'Invalid book payload.' };
  const b = input as Record<string, unknown>;
  const out: BookValues = { ...DEFAULT_BOOK };

  if (existing) {
    for (const k of TEXT_KEYS) out[k] = String(existing[k] ?? '');
    out.year = Number(existing.year ?? out.year);
    out.pages = Number(existing.pages ?? out.pages);
    out.price = Number(existing.price ?? out.price);
    out.stock = Number(existing.stock ?? out.stock);
    out.rating = Number(existing.rating ?? out.rating);
    out.cover_style = String(existing.cover_style ?? out.cover_style);
  }

  for (const k of TEXT_KEYS) {
    if (k in b) out[k] = String(b[k] ?? '').trim().slice(0, 8000);
  }

  if ('year' in b) {
    const year = asNumber(b.year);
    if (!Number.isFinite(year) || year < 1800 || year > 2100) return { error: 'Year must be between 1800 and 2100.' };
    out.year = Math.round(year);
  }
  if ('pages' in b) {
    const pages = asNumber(b.pages);
    if (!Number.isFinite(pages) || pages < 1 || pages > 5000) return { error: 'Pages must be between 1 and 5000.' };
    out.pages = Math.round(pages);
  }
  if ('price' in b) {
    const price = asNumber(b.price);
    if (!Number.isFinite(price) || price < 0 || price > 100000) return { error: 'Price must be 0 or more.' };
    out.price = Math.round(price * 100) / 100;
  }
  if ('stock' in b) {
    const stock = asNumber(b.stock);
    if (!Number.isFinite(stock) || stock < 0 || stock > 1000000) return { error: 'Stock must be 0 or more.' };
    out.stock = Math.round(stock);
  }
  if ('rating' in b) {
    const rating = asNumber(b.rating);
    if (!Number.isFinite(rating) || rating < 0 || rating > 5) return { error: 'Rating must be between 0 and 5.' };
    out.rating = Math.round(rating * 10) / 10;
  }
  if ('cover_style' in b) {
    const style = String(b.cover_style ?? '');
    if (!COVER_STYLES.some(s => s.id === style)) return { error: 'Unknown cover design.' };
    out.cover_style = style;
  }

  // If the Arabic title is empty, fall back to English so the storefront never breaks.
  if (!out.title_ar) out.title_ar = out.title_en;
  if (!COVER_STYLES.some(s => s.id === out.cover_style)) out.cover_style = getCoverStyle(out.cover_style).id;

  if (!out.title_en) return { error: 'English title is required.' };
  if (!existing && !('year' in b)) return { error: 'Publication year is required.' };

  return { values: out };
}

export function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return base || 'book';
}
