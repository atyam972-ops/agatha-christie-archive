import { HomeExperience } from '@/components/HomeExperience';
import { all } from '@/lib/db';
import { BOOK_SEED } from '@/lib/seed-final';
import type { Book } from '@/lib/types';

export const dynamic = 'force-dynamic';

async function getBooks(): Promise<Book[]> {
  try {
    const rows = await all<Book>('SELECT * FROM books ORDER BY sort_order ASC, id ASC');
    if (rows.length > 0) return rows;
  } catch (err) {
    console.error('[home] database unavailable, serving seed data instead:', err);
  }
  // Graceful fallback: the storefront still renders if the database is unreachable.
  return BOOK_SEED.map((b, i) => ({ ...b, id: i + 1 }));
}

export default async function HomePage() {
  const books = await getBooks();
  return <HomeExperience initialBooks={books} />;
}
