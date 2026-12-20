import { NextResponse } from 'next/server';
import { all, ensureDb, one, run } from '@/lib/db';
import { cleanText, jsonError, requireAdmin, serverError } from '@/lib/api';
import { readBookInput, slugify } from '@/lib/book-input';
import type { Book } from '@/lib/types';

export const dynamic = 'force-dynamic';

const FIELDS = [
  'title_en', 'title_ar', 'year', 'series_en', 'series_ar', 'genre_en', 'genre_ar', 'pages', 'publisher',
  'price', 'stock', 'rating', 'cover_style', 'synopsis_en', 'synopsis_ar', 'trivia_en', 'trivia_ar'
] as const;

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const books = await all<Book>('SELECT * FROM books ORDER BY sort_order ASC, id ASC');
    return NextResponse.json({ books });
  } catch (err) {
    return serverError(err);
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonError('Invalid request body.');
    }
    const parsed = readBookInput(body);
    if (parsed.error || !parsed.values) return jsonError(parsed.error ?? 'Invalid book.', 422);
    const values = parsed.values;
    const payload = body as Record<string, unknown>;

    await ensureDb();
    const baseSlug = slugify(cleanText(payload.slug, 80) || values.title_en);
    let slug = baseSlug;
    let n = 1;
    while (await one('SELECT id FROM books WHERE slug = ?', [slug])) {
      n += 1;
      slug = `${baseSlug}-${n}`;
    }

    let sortOrder: number;
    const rawSort = Number(payload.sort_order);
    if (Number.isFinite(rawSort) && rawSort >= 0) {
      sortOrder = Math.round(rawSort);
    } else {
      const row = await one<{ m: number | null }>('SELECT MAX(sort_order) AS m FROM books');
      sortOrder = Number(row?.m ?? 0) + 1;
    }

    const cols = ['slug', 'sort_order', ...FIELDS];
    const args = [slug, sortOrder, ...FIELDS.map(f => values[f])];
    const result = await run(
      `INSERT INTO books (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`,
      args
    );
    const book = await one<Book>('SELECT * FROM books WHERE id = ?', [result.lastInsertRowid]);
    return NextResponse.json({ book }, { status: 201 });
  } catch (err) {
    return serverError(err);
  }
}
