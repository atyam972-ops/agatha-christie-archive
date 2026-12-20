'use client';

import Link from 'next/link';
import { useLang } from './LangProvider';
import { ABOUT } from '@/lib/content';
import { UI, type UIKey } from '@/lib/i18n';

export function AboutView() {
  const { lang } = useLang();
  const c = ABOUT[lang];
  const tt = (key: UIKey) => UI[lang][key];

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-text">
          <p className="kicker">
            <span className="kicker-line" />
            {c.kicker}
          </p>
          <h1 className="about-title">{c.title}</h1>
          <p className="about-lede">{c.lede}</p>
          <div className="about-intro">
            {c.intro.map(p => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <div className="about-hero-actions">
            <Link href="/#shelf" className="btn btn-primary">
              {tt('aboutBooksCta')}
            </Link>
            <Link href="/journal" className="btn btn-ghost">
              {tt('aboutJournalCta')}
            </Link>
          </div>
        </div>

        <div className="about-hero-photos">
          <figure className="about-portrait-main">
            <div className="about-photo-frame">
              <img src={c.heroPhoto.src} alt={c.heroPhoto.alt} loading="eager" />
            </div>
            <figcaption>
              <span>{c.heroPhoto.caption}</span>
              <small>{c.heroPhoto.credit}</small>
            </figcaption>
          </figure>
          <figure className="about-portrait-small">
            <div className="about-photo-frame">
              <img src={c.secondaryPhoto.src} alt={c.secondaryPhoto.alt} loading="lazy" />
            </div>
            <figcaption>
              <span>{c.secondaryPhoto.caption}</span>
            </figcaption>
          </figure>
          <div className="about-stamp" aria-hidden="true">
            <span>1890</span>
            <i>—</i>
            <span>1976</span>
            <small>TORQUAY · WALLINGFORD</small>
          </div>
        </div>
      </section>

      <section className="about-facts" aria-labelledby="facts-heading">
        <div className="about-facts-head">
          <p className="kicker">{lang === 'ar' ? 'البطاقة الشخصية' : 'THE DOSSIER'}</p>
          <h2 id="facts-heading">{c.factsTitle}</h2>
        </div>
        <dl className="facts-grid">
          {c.facts.map(f => (
            <div key={f.label} className="fact">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-story" aria-label={lang === 'ar' ? 'سيرتها' : 'Her life'}>
        {c.sections.map(sec => (
          <article key={sec.id} id={sec.id} className="story-block">
            <div className="story-side">
              <span className="story-no">{sec.no}</span>
              <h2>{sec.title}</h2>
            </div>
            <div className="story-main">
              {sec.paragraphs.map(p => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
              {sec.quote && (
                <blockquote className="story-quote">
                  <p>“{sec.quote.text}”</p>
                  <cite>— {sec.quote.source}</cite>
                </blockquote>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="about-quote" aria-label={c.closingQuote.source}>
        <span className="about-quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          <p>{c.closingQuote.text}</p>
          <cite>{c.closingQuote.source}</cite>
        </blockquote>
      </section>

      <section className="about-gallery" aria-labelledby="gallery-heading">
        <div className="gallery-head">
          <p className="kicker">{lang === 'ar' ? 'من الألبوم العائلي' : 'FROM THE FAMILY ALBUM'}</p>
          <h2 id="gallery-heading">{c.galleryTitle}</h2>
          <p className="gallery-note">{c.galleryNote}</p>
        </div>
        <div className="gallery-grid">
          {c.gallery.map(g => (
            <figure key={g.src} className="gallery-item">
              <div className="gallery-frame">
                <img src={g.src} alt={g.alt} loading="lazy" />
              </div>
              <figcaption>
                <span>{g.caption}</span>
                <small>{g.credit}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <div>
          <p className="kicker">{lang === 'ar' ? 'من السيرة إلى الروايات' : 'FROM THE LIFE TO THE BOOKS'}</p>
          <h2>{c.ctaTitle}</h2>
          <p>{c.ctaText}</p>
        </div>
        <div className="about-cta-actions">
          <Link href="/#shelf" className="btn btn-cream">
            {tt('aboutBooksCta')}
          </Link>
          <Link href="/journal" className="btn btn-outline-light">
            {tt('aboutJournalCta')}
          </Link>
        </div>
      </section>

      <section className="about-credits" aria-label={c.creditsTitle}>
        <div>
          <h2>{c.creditsTitle}</h2>
          <ul>
            {c.credits.map(line => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{c.sourcesLabel}</h2>
          <ul>
            {c.sources.map(s => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer noopener">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
