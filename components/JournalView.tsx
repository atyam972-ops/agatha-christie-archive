'use client';

import Link from 'next/link';
import { useLang } from './LangProvider';
import { JOURNAL, JOURNAL_INTRO } from '@/lib/content';
import { UI, type UIKey } from '@/lib/i18n';

export function JournalView() {
  const { lang } = useLang();
  const intro = JOURNAL_INTRO[lang];
  const items = JOURNAL[lang];
  const tt = (key: UIKey) => UI[lang][key];

  return (
    <div className="journal-page">
      <header className="journal-hero">
        <p className="kicker">
          <span className="kicker-line" />
          {intro.kicker}
          <span className="kicker-line" />
        </p>
        <h1>{intro.title}</h1>
        <p className="journal-lede">{intro.lede}</p>
        <p className="journal-note">{intro.note}</p>
      </header>

      <div className="journal-rule" aria-hidden="true">
        <span>THE CHRISTIE GAZETTE</span>
        <i />
        <span>1920 — 1976</span>
        <i />
        <span>{lang === 'ar' ? 'أرشيف الصحافة' : 'PRESS ARCHIVE'}</span>
      </div>

      <section className="clips-grid" aria-label={intro.title}>
        {items.map((item, idx) => (
          <Link
            key={item.id}
            href={`/journal/${item.id}`}
            className={`clip-card${idx === 0 ? ' clip-featured' : ''}`}
          >
            <div className="clip-image">
              <img src={item.image} alt={item.image_alt} loading={idx === 0 ? 'eager' : 'lazy'} />
            </div>
            <div className="clip-top">
              <span className="clip-cat">{item.category}</span>
              <span className="clip-date">{item.date_label}</span>
            </div>
            <p className="clip-dateline">{item.dateline}</p>
            <h2>{item.headline}</h2>
            <p className="clip-standfirst">{item.standfirst}</p>
            {idx === 0 && <p className="clip-excerpt">{item.body[0]}</p>}
            <span className="clip-more">
              {lang === 'ar' ? 'اقرأ القصاصة كاملة' : 'Read the full clipping'}
              <span aria-hidden="true" className="clip-arrow">
                →
              </span>
            </span>
          </Link>
        ))}
      </section>

      <p className="journal-credits">
        Photographs and illustrations come from Wikimedia Commons and other free archives. Photographer and licence
        appear on each clipping.
      </p>

      <section className="journal-cta">
        <div>
          <p className="kicker">{lang === 'ar' ? 'من الأخبار إلى الروايات' : 'FROM THE NEWS TO THE NOVELS'}</p>
          <h2>{lang === 'ar' ? 'اقرأ القصة كما كتبتها كريستي' : 'Read the stories she wrote herself'}</h2>
          <p>
            {lang === 'ar'
              ? 'أربع عشرة رواية من العصر الذهبي تنتظرك على الرفّ، مع تفاصيل كل طبعة وإمكانية الطلب مباشرة.'
              : 'Fourteen novels from the golden age wait on the shelf, each with its own story and a copy ready to order.'}
          </p>
        </div>
        <div className="journal-cta-actions">
          <Link href="/#shelf" className="btn btn-primary">
            {tt('browseShelf')}
          </Link>
          <Link href="/about" className="btn btn-ghost">
            {tt('navAbout')}
          </Link>
        </div>
      </section>
    </div>
  );
}
