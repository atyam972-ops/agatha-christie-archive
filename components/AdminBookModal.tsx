'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { BookCover } from './BookCover';
import { COVER_STYLES } from '@/lib/cover';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';
import type { Book } from '@/lib/types';

type FormState = {
  title_en: string;
  title_ar: string;
  year: string;
  series_en: string;
  series_ar: string;
  genre_en: string;
  genre_ar: string;
  pages: string;
  publisher: string;
  price: string;
  stock: string;
  rating: string;
  cover_style: string;
  synopsis_en: string;
  synopsis_ar: string;
  trivia_en: string;
  trivia_ar: string;
  slug: string;
};

function initialForm(book: Book | null): FormState {
  if (book) {
    return {
      title_en: book.title_en,
      title_ar: book.title_ar,
      year: String(book.year),
      series_en: book.series_en,
      series_ar: book.series_ar,
      genre_en: book.genre_en,
      genre_ar: book.genre_ar,
      pages: String(book.pages),
      publisher: book.publisher,
      price: String(book.price),
      stock: String(book.stock),
      rating: String(book.rating),
      cover_style: book.cover_style,
      synopsis_en: book.synopsis_en,
      synopsis_ar: book.synopsis_ar,
      trivia_en: book.trivia_en,
      trivia_ar: book.trivia_ar,
      slug: book.slug
    };
  }
  return {
    title_en: '',
    title_ar: '',
    year: '1934',
    series_en: '',
    series_ar: '',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: '256',
    publisher: 'Collins Crime Club',
    price: '22',
    stock: '10',
    rating: '4.5',
    cover_style: 'train-midnight',
    synopsis_en: '',
    synopsis_ar: '',
    trivia_en: '',
    trivia_ar: '',
    slug: ''
  };
}

export function AdminBookModal({
  mode,
  book,
  onClose,
  onSaved
}: {
  mode: 'create' | 'edit';
  book: Book | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [form, setForm] = useState<FormState>(() => initialForm(book));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      unlockScroll();
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      title_en: form.title_en,
      title_ar: form.title_ar,
      year: Number(form.year),
      series_en: form.series_en,
      series_ar: form.series_ar,
      genre_en: form.genre_en,
      genre_ar: form.genre_ar,
      pages: Number(form.pages),
      publisher: form.publisher,
      price: Number(form.price),
      stock: Number(form.stock),
      rating: Number(form.rating),
      cover_style: form.cover_style,
      synopsis_en: form.synopsis_en,
      synopsis_ar: form.synopsis_ar,
      trivia_en: form.trivia_en,
      trivia_ar: form.trivia_ar,
      slug: form.slug.trim() || undefined
    };
    try {
      const url = mode === 'create' ? '/api/admin/books' : `/api/admin/books/${book?.id}`;
      const res = await fetch(url, {
        method: mode === 'create' ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not save the book. Please check the fields and try again.');
        setSaving(false);
        return;
      }
      onSaved(
        mode === 'create'
          ? `“${data.book?.title_en ?? form.title_en}” was added to the shelf.`
          : `“${data.book?.title_en ?? form.title_en}” was updated.`
      );
    } catch {
      setError('Network error. The book was not saved.');
      setSaving(false);
    }
  }

  const coverLabel = COVER_STYLES.find(s => s.id === form.cover_style)?.label ?? form.cover_style;

  return (
    <div className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="book-modal-title">
      <div className="admin-modal-backdrop" onClick={onClose} />
      <div className="admin-modal-panel admin-modal-wide">
        <header className="admin-modal-head">
          <div>
            <span className="modal-eyebrow">{mode === 'create' ? 'NEW TITLE' : 'EDIT TITLE'}</span>
            <h2 id="book-modal-title">
              {mode === 'create' ? 'Add a book to the shelf' : `Edit “${book?.title_en}”`}
            </h2>
          </div>
          <button type="button" className="icon-btn dark" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </header>

        <div className="admin-modal-body">
          <form id="book-form" className="af" onSubmit={submit} noValidate>
            {error && (
              <div className="modal-error" role="alert">
                {error}
              </div>
            )}

            <div className="af-section-title">Title &amp; series</div>
            <div className="af-grid">
              <label className="af-field">
                <span>Title (English) *</span>
                <input value={form.title_en} onChange={e => set('title_en', e.target.value)} required maxLength={200} />
              </label>
              <label className="af-field">
                <span>Title (Arabic)</span>
                <input
                  dir="rtl"
                  lang="ar"
                  value={form.title_ar}
                  onChange={e => set('title_ar', e.target.value)}
                  maxLength={200}
                />
              </label>
              <label className="af-field">
                <span>Publication year *</span>
                <input
                  type="number"
                  min={1800}
                  max={2100}
                  value={form.year}
                  onChange={e => set('year', e.target.value)}
                  required
                />
              </label>
              <label className="af-field">
                <span>Publisher</span>
                <input value={form.publisher} onChange={e => set('publisher', e.target.value)} maxLength={160} />
              </label>
              <label className="af-field">
                <span>Series / detective (English)</span>
                <input
                  value={form.series_en}
                  onChange={e => set('series_en', e.target.value)}
                  placeholder="Hercule Poirot · 10"
                  maxLength={120}
                />
              </label>
              <label className="af-field">
                <span>Series / detective (Arabic)</span>
                <input
                  dir="rtl"
                  lang="ar"
                  value={form.series_ar}
                  onChange={e => set('series_ar', e.target.value)}
                  placeholder="Hercule Poirot · 10"
                  maxLength={120}
                />
              </label>
              <label className="af-field">
                <span>Genre (English)</span>
                <input value={form.genre_en} onChange={e => set('genre_en', e.target.value)} maxLength={120} />
              </label>
              <label className="af-field">
                <span>Genre (Arabic)</span>
                <input dir="rtl" lang="ar" value={form.genre_ar} onChange={e => set('genre_ar', e.target.value)} maxLength={120} />
              </label>
            </div>

            <div className="af-section-title">Edition &amp; price</div>
            <div className="af-grid af-grid-4">
              <label className="af-field">
                <span>Pages</span>
                <input type="number" min={1} max={5000} value={form.pages} onChange={e => set('pages', e.target.value)} />
              </label>
              <label className="af-field">
                <span>Price (USD) *</span>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.price}
                  onChange={e => set('price', e.target.value)}
                  required
                />
              </label>
              <label className="af-field">
                <span>Stock (copies) *</span>
                <input type="number" min={0} step="1" value={form.stock} onChange={e => set('stock', e.target.value)} required />
              </label>
              <label className="af-field">
                <span>Rating (0–5)</span>
                <input type="number" min={0} max={5} step="0.1" value={form.rating} onChange={e => set('rating', e.target.value)} />
              </label>
            </div>

            <div className="af-section-title">Cover design</div>
            <div className="af-grid">
              <label className="af-field af-span-2">
                <span>Generated cover style</span>
                <select value={form.cover_style} onChange={e => set('cover_style', e.target.value)}>
                  {COVER_STYLES.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.label} — {s.motif} / {s.layout}
                    </option>
                  ))}
                </select>
              </label>
              <label className="af-field">
                <span>URL slug (optional)</span>
                <input
                  value={form.slug}
                  onChange={e => set('slug', e.target.value)}
                  placeholder="auto from English title"
                  maxLength={80}
                />
              </label>
              <p className="af-hint af-span-2">
                Covers are drawn in code from the title, year and palette, so the shop stays sharp on any screen and
                needs no image uploads.
              </p>
            </div>

            <div className="af-section-title">Story</div>
            <div className="af-grid">
              <label className="af-field">
                <span>Synopsis (English)</span>
                <textarea rows={5} value={form.synopsis_en} onChange={e => set('synopsis_en', e.target.value)} />
              </label>
              <label className="af-field">
                <span>Synopsis (Arabic)</span>
                <textarea dir="rtl" lang="ar" rows={5} value={form.synopsis_ar} onChange={e => set('synopsis_ar', e.target.value)} />
              </label>
              <label className="af-field">
                <span>Archive note (English)</span>
                <textarea rows={4} value={form.trivia_en} onChange={e => set('trivia_en', e.target.value)} />
              </label>
              <label className="af-field">
                <span>Archive note (Arabic)</span>
                <textarea dir="rtl" lang="ar" rows={4} value={form.trivia_ar} onChange={e => set('trivia_ar', e.target.value)} />
              </label>
            </div>
          </form>

          <aside className="af-preview">
            <span className="preview-label">Cover preview</span>
            <div className="preview-cover">
              <BookCover
                title={form.title_en || 'Untitled'}
                styleId={form.cover_style}
                series={form.series_en || 'A NOVEL'}
                year={Number(form.year) || 1934}
              />
            </div>
            <strong className="preview-style">{coverLabel}</strong>
            <small>Updates as you type. Used on the shelf, in the book details and at checkout.</small>
          </aside>
        </div>

        <footer className="admin-modal-foot">
          <button type="button" className="admin-btn" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" form="book-form" className="admin-btn primary" disabled={saving}>
            {saving ? 'Saving…' : mode === 'create' ? 'Add book' : 'Save changes'}
          </button>
        </footer>
      </div>
    </div>
  );
}
