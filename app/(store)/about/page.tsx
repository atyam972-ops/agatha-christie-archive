import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';

export const metadata: Metadata = {
  title: 'About Agatha Christie',
  description:
    'The life of Agatha Christie: a Torquay childhood, the First World War, a vanished week, Max Mallowan and the Middle East, and the making of the Queen of Crime.'
};

export default function AboutPage() {
  return <AboutView />;
}
