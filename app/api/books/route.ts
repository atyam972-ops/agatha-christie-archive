import { NextResponse } from 'next/server';
import { all } from '@/lib/db';
import type { Book } from '@/lib/types';
import { serverError } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const books = await all<Book>('SELECT * FROM books ORDER BY sort_order ASC, id ASC');
    return NextResponse.json({ books }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    return serverError(err);
  }
}
