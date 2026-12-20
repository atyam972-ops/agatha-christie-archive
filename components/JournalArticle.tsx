'use client';

import Link from 'next/link';
import { useLang } from './LangProvider';
import { JOURNAL, JOURNAL_INTRO } from '@/lib/content';
import { UI, type UIKey } from '@/lib/i18n';

export function JournalArticle({ slug }: { slug: string }) {
  const { lang } = useLang();
  const items = JOURNAL[lang];
  const item = items.find(i => i.id === slug);
  const intro = JOURNAL_INTRO[lang];
  const tt = (key: UIKey) => UI[lang][key];
  if (!item) return null;

  const more = items.filter(i => i.id !== slug).slice(0, 4);

  return (
    <div className="clip-page">
      <div className="clip-page-top">
        <Link href="/journal" className="back-link">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 6l-6 6 6 6" className="arrow-glyph" />
          </svg>
          {tt('journalBack')}
        </Link>
        <span className="clip-page-kicker">
          {intro.title} <i>·</i> {item.category}
        </span>
      </div>

      <article>
        <header className="clip-article-head">
          <div className="clip-article-meta">
            <span className="clip-cat">{item.category}</span>
            <span className="clip-dateline">{item.dateline}</span>
          </div>
          <p className="clip-article-date">{item.date_label}</p>
          <h1>{item.headline}</h1>
          <p className="clip-article-standfirst">{item.standfirst}</p>
        </header>

        <figure className="clip-figure">
          <div className="clip-figure-frame">
            <img src={item.image} alt={item.image_alt} loading="eager" />
          </div>
          <figcaption>{item.image_credit}</figcaption>
        </figure>

        <div className="clip-article-body">
          <div className="clip-text">
            {item.body.map((p, i) => (
              <p key={p.slice(0, 36)} className={i === 0 ? 'dropcap' : undefined}>
                {p}
              </p>
            ))}
            <p className="clip-source">
              {tt('journalSource')}: <strong>{item.source}</strong>
            </p>
          </div>

          <aside className="clip-aside">
            <div className="aside-card">
              <span className="aside-eyebrow">{lang === 'ar' ? 'من الأرشيف' : 'FROM THE ARCHIVE'}</span>
              <strong className="aside-date">{item.date_label}</strong>
              <p>{item.standfirst}</p>
            </div>
            <div className="more-clips">
              <h3>{lang === 'ar' ? 'قصاصات أخرى' : 'More clippings'}</h3>
              {more.map(m => (
                <Link key={m.id} href={`/journal/${m.id}`}>
                  <span className="more-thumb" aria-hidden="true">
                    <img src={m.image} alt="" loading="lazy" />
                  </span>
                  <small>
                    {m.date_label} <i>·</i> {m.category}
                  </small>
                  <strong>{m.headline}</strong>
                </Link>
              ))}
            </div>
            <Link href="/#shelf" className="btn btn-primary btn-block">
              {tt('browseShelf')}
            </Link>
          </aside>
        </div>
      </article>
    </div>
  );
}
