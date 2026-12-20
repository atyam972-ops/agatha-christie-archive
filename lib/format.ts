export function money(value: number): string {
  const n = Number.isFinite(value) ? value : 0;
  return '$' + n.toFixed(2);
}

export function formatDate(iso: string, lang: 'en' | 'ar' = 'en'): string {
  const d = new Date(iso.includes('T') ? iso : iso.replace(' ', 'T') + 'Z');
  if (Number.isNaN(d.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(d);
  } catch {
    return iso.slice(0, 10);
  }
}

export function pick<T extends { title_en: string; title_ar: string }>(book: T, lang: 'en' | 'ar'): string {
  return lang === 'ar' ? book.title_ar || book.title_en : book.title_en;
}
