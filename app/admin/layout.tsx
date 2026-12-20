import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bookseller dashboard',
  robots: { index: false, follow: false }
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-root" dir="ltr" lang="en">
      {children}
    </div>
  );
}
