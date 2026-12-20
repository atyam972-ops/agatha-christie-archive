import { NextResponse } from 'next/server';
import { one, run } from '@/lib/db';
import { cleanText, jsonError, requireAdmin, serverError } from '@/lib/api';
import { readBookInput, slugify } from '@/lib/book-input';
import type { Book } from '@/lib/types';

export const dynamic = 'force-dynamic';

const FIELDS = [
  'title_en', 'title_ar', 'year', 'series_en', 'series_ar', 'genre_en', 'genre_ar', 'pages', 'publisher',
  'price', 'stock', 'rating', 'cover_style', 'synopsis_en', 'synopsis_ar', 'trivia_en', 'trivia_ar'
] as const;

type Ctx = { params: Promise<{ id: string }> };

function parseId(raw: string): number {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : 0;
}

export async function PATCH(request: Request, ctx: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const id = parseId((await ctx.params).id);
    if (!id) return jsonError('Invalid book id.', 400);
    const existing = await one<Book>('SELECT * FROM books WHERE id = ?', [id]);
    if (!existing) return jsonError('Book not found.', 404);

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonError('Invalid request body.');
    }
    const parsed = readBookInput(body, existing);
    if (parsed.error || !parsed.values) return jsonError(parsed.error ?? 'Invalid book.', 422);
    const values = parsed.values;
    const payload = body as Record<string, unknown>;

    let slug = existing.slug;
    if (typeof payload.slug === 'string' && payload.slug.trim()) {
      const wanted = slugify(payload.slug);
      if (wanted !== existing.slug) {
        let candidate = wanted;
        let n = 1;
        while (true) {
          const clash = await one<{ id: number }>('SELECT id FROM books WHERE slug = ? AND id != ?', [candidate, id]);
          if (!clash) break;
          n += 1;
          candidate = `${wanted}-${n}`;
        }
        slug = candidate;
      }
    }
    let sortOrder = existing.sort_order;
    if ('sort_order' in payload) {
      const rawSort = Number(payload.sort_order);
      if (Number.isFinite(rawSort) && rawSort >= 0) sortOrder = Math.round(rawSort);
    }

    const setSql = ['slug = ?', 'sort_order = ?', ...FIELDS.map(f => `${f} = ?`), "updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now')"].join(', ');
    const args = [slug, sortOrder, ...FIELDS.map(f => values[f]), id];
    await run(`UPDATE books SET ${setSql} WHERE id = ?`, args);
    const book = await one<Book>('SELECT * FROM books WHERE id = ?', [id]);
    return NextResponse.json({ book });
  } catch (err) {
    return serverError(err);
  }
}

export async function DELETE(_request: Request, ctx: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const id = parseId((await ctx.params).id);
    if (!id) return jsonError('Invalid book id.', 400);
    const existing = await one<{ id: number }>('SELECT id FROM books WHERE id = ?', [id]);
    if (!existing) return jsonError('Book not found.', 404);
    await run('DELETE FROM books WHERE id = ?', [id]);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    return serverError(err);
  }
}
