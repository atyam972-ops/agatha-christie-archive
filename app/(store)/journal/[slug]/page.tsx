import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JournalArticle } from '@/components/JournalArticle';
import { JOURNAL_SEED } from '@/lib/content';

export function generateStaticParams() {
  return JOURNAL_SEED.map(j => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = JOURNAL_SEED.find(j => j.slug === slug);
  if (!item) return { title: 'Clipping not found' };
  return { title: item.headline_en, description: item.standfirst_en };
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exists = JOURNAL_SEED.some(j => j.slug === slug);
  if (!exists) notFound();
  return <JournalArticle slug={slug} />;
}
