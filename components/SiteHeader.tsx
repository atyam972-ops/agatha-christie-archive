'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang } from './LangProvider';
import { useCart } from './CartProvider';
import { UI, type UIKey } from '@/lib/i18n';
import { BrandLogo } from './BrandLogo';

export function SiteHeader() {
  const { lang } = useLang();
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const tt = (key: UIKey) => UI[lang][key];

  return (
    <header className="site-head">
      <div className="head-inner">
        <Link href="/" className="brand" aria-label="Agatha Christie — Book Archive">
          <BrandLogo />
        </Link>

        <nav className="head-nav" aria-label="Primary">
          <Link href="/" className={pathname === '/' ? 'is-current' : ''}>
            {tt('navNovels')}
          </Link>
          <Link href="/about" className={pathname === '/about' ? 'is-current' : ''}>
            {tt('navAbout')}
          </Link>
          <Link href="/journal" className={pathname === '/journal' || pathname.startsWith('/journal/') ? 'is-current' : ''}>
            {tt('navJournal')}
          </Link>
        </nav>

        <div className="head-actions">
          <button
            type="button"
            className="cart-btn"
            onClick={() => openCart('cart')}
            aria-label={`${tt('cart')} (${count})`}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 5h2l2.4 10.2a2 2 0 0 0 2 1.6h6.9a2 2 0 0 0 2-1.5L21 8H7" />
              <circle cx="10" cy="20" r="1.3" fill="currentColor" stroke="none" />
              <circle cx="18" cy="20" r="1.3" fill="currentColor" stroke="none" />
            </svg>
            <span className="cart-btn-label">{tt('cart')}</span>
            <span className="cart-badge">{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
