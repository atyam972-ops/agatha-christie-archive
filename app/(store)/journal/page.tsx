import type { Metadata } from 'next';
import { JournalView } from '@/components/JournalView';

export const metadata: Metadata = {
  title: 'The Journal',
  description:
    'News from Agatha Christie’s lifetime, 1920–1976: first editions, the 1926 disappearance, The Mousetrap, honours and the world’s reaction.'
};

export default function JournalPage() {
  return <JournalView />;
}
