import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LangProvider } from '@/components/LangProvider';

export const metadata: Metadata = {
  title: {
    default: 'Agatha Christie — Book Archive',
    template: '%s · Agatha Christie Book Archive'
  },
  description:
    'A curated shelf of fourteen Agatha Christie novels (1920–1967) with first-edition stories, a biography, a period journal and a bookshop checkout.',
  applicationName: 'Agatha Christie Book Archive',
  authors: [{ name: 'Mahmoud Atya Kasem' }],
  creator: 'Mahmoud Atya Kasem',
  other: { designer: 'Mahmoud Atya Kasem', year: '2025' }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0D17',
  colorScheme: 'dark'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
