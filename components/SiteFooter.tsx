'use client';

import Link from 'next/link';
import { useLang } from './LangProvider';
import { UI, type UIKey } from '@/lib/i18n';
import { BrandLogo } from './BrandLogo';

export function SiteFooter() {
  const { lang } = useLang();
  const tt = (key: UIKey) => UI[lang][key];
  const year = new Date().getFullYear();

  return (
    <footer className="site-foot">
      <div className="foot-inner">
        <div className="foot-brand">
          <BrandLogo variant="light" />
          <p className="foot-tag">
            {lang === 'ar'
              ? 'رفّ صغير لكاتبة غيّرت شكل اللغز إلى الأبد. أربع عشرة رواية، وطباعة أنيقة، وطلب مباشر من مكتبتك.'
              : 'A small shelf for the writer who changed the puzzle forever. Fourteen novels, handsome editions, and a direct line to your bookseller.'}
          </p>
        </div>

        <div className="foot-col">
          <span className="foot-heading">{tt('footerExplore')}</span>
          <Link href="/">{tt('footerHome')}</Link>
          <Link href="/about">{tt('footerAbout')}</Link>
          <Link href="/journal">{tt('footerJournal')}</Link>
        </div>

        <div className="foot-col">
          <span className="foot-heading">{tt('footerShop')}</span>
          <Link href="/#shelf">{lang === 'ar' ? 'اطلب رواية' : 'Order a novel'}</Link>
          <Link href="/admin">{tt('footerBookseller')}</Link>
          <span className="foot-muted">
            {lang === 'ar' ? 'الدفع عند الاستلام أو تحويل بنكي' : 'Payment on delivery or bank transfer'}
          </span>
        </div>
      </div>

      <div className="foot-base">
        <span>{tt('footerDisclaimer')}</span>
        <span>
          {tt('footerCopyright')} · {year}
        </span>
        <span className="foot-credit">
          {lang === 'ar' ? 'تصميم وتطوير: محمود عطية قاسم · 2025' : 'Designed & developed by Mahmoud Atya Kasem · 2025'}
        </span>
      </div>
    </footer>
  );
}
