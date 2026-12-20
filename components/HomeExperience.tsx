'use client';

import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { BookCover, BookSpine } from './BookCover';
import { useLang } from './LangProvider';
import { useCart } from './CartProvider';
import { UI, tx, type UIKey } from '@/lib/i18n';
import { money } from '@/lib/format';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';
import { coverVars, getCoverStyle } from '@/lib/cover';
import type { Book } from '@/lib/types';

function mod(n: number, m: number): number {
  if (m <= 0) return 0;
  return ((n % m) + m) % m;
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

function wrapR(r: number, total: number): number {
  if (total <= 0) return 0;
  let x = ((r % total) + total) % total;
  if (x > total / 2) x -= total;
  return x;
}

function smoothstep(x: number): number {
  const c = clamp(x, 0, 1);
  return c * c * (3 - 2 * c);
}

function bend(r: number): number {
  if (Math.abs(r) < 1) return (r + Math.sin(Math.PI * r) / Math.PI) / 2;
  return Math.sign(r) * 0.5;
}

function titleOf(book: Book, lang: 'en' | 'ar'): string {
  return lang === 'ar' ? book.title_ar || book.title_en : book.title_en;
}

function seriesOf(book: Book, lang: 'en' | 'ar'): string {
  return lang === 'ar' ? book.series_ar || book.series_en : book.series_en;
}

type DragState = { x: number; t: number; moved: boolean };

const TIMELINE_YEARS = [1920, 1930, 1940, 1950, 1960, 1970];
const START_AT_A_CLASSIC = ['orient-express', 'roger-ackroyd', 'and-then-there-were-none', 'death-on-the-nile'];
const COPIES = 3;

const TapeFaces = memo(function TapeFaces({ book, lang }: { book: Book; lang: 'en' | 'ar' }) {
  return (
    <>
      <span className="shelf-face shelf-face-sp">
        <BookSpine title={book.title_en} styleId={book.cover_style} year={book.year} />
      </span>
      <span className="shelf-face shelf-face-cv">
        <BookCover
          title={book.title_en}
          styleId={book.cover_style}
          series={lang === 'ar' ? book.series_ar : book.series_en}
          year={book.year}
        />
      </span>
    </>
  );
});

export function HomeExperience({ initialBooks }: { initialBooks: Book[] }) {
  const books = initialBooks;
  const { lang } = useLang();
  const { addBook } = useCart();
  const tt = (key: UIKey) => UI[lang][key];

  const n = books.length;
  const total = n * COPIES;

  const startIndex = useMemo(() => {
    const i = books.findIndex(b => b.slug === 'orient-express');
    return i >= 0 ? i : 0;
  }, [books]);

  const [active, setActive] = useState(startIndex);
  const [detailOpen, setDetailOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dims, setDims] = useState({ vw: 1440, vh: 900 });
  const [preview, setPreview] = useState<{ id: number; index: number; left: number; top: number } | null>(null);

  const shelfRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const tapeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const liftRef = useRef<number[]>([]);

  const sRef = useRef(n + startIndex);
  const tRef = useRef(n + startIndex);
  const activeRef = useRef(startIndex);
  const countRef = useRef(n);
  countRef.current = n;
  const totalRef = useRef(total);
  totalRef.current = total;
  const detailOpenRef = useRef(detailOpen);
  detailOpenRef.current = detailOpen;

  const draggingRef = useRef(false);
  const dragStartRef = useRef<DragState>({ x: 0, t: 0, moved: false });
  const hoveredRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, inside: false });
  const tiltRef = useRef({ x: 0, y: 0 });
  const suppressRef = useRef(false);
  const suppressTimer = useRef<number | null>(null);
  const wheelTimer = useRef<number | null>(null);
  const previewTimer = useRef<number | null>(null);

  const hidePreview = useCallback((delay = 0) => {
    if (previewTimer.current) window.clearTimeout(previewTimer.current);
    previewTimer.current = null;
    if (delay <= 0) {
      setPreview(null);
      return;
    }
    previewTimer.current = window.setTimeout(() => {
      previewTimer.current = null;
      setPreview(null);
    }, delay);
  }, []);

  const geom = useMemo(() => {
    const mobile = dims.vw < 720;
    const H = mobile ? Math.min(dims.vw * 0.6, dims.vh * 0.4) : Math.min(dims.vh * 0.46, dims.vw * 0.31);
    const ws = H * (142 / 840);
    const d = H * (2 / 3);
    const gap = H * 0.03;
    return { mobile, H, ws, d, gap };
  }, [dims]);

  const geomRef = useRef(geom);
  geomRef.current = geom;

  const tapes = useMemo(() => {
    const out: { v: number; book: Book }[] = [];
    for (let copy = 0; copy < COPIES; copy++) {
      for (let i = 0; i < books.length; i++) out.push({ v: copy * books.length + i, book: books[i] });
    }
    return out;
  }, [books]);

  useEffect(() => {
    const measure = () => setDims({ vw: window.innerWidth, vh: window.innerHeight });
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const focusIndex = useCallback((index: number) => {
    const len = countRef.current;
    if (len <= 0) return;
    const target = mod(index, len);
    const s = sRef.current;
    const cur = mod(Math.round(s), len);
    let diff = target - cur;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    tRef.current = Math.round(s) + diff;
    activeRef.current = target;
    setActive(target);
  }, []);

  // Main spring + 3D render loop (same motion model as the film shelf).
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(50, now - last) / 1000;
      last = now;

      const g = geomRef.current;
      const tot = totalRef.current;
      const len = countRef.current;

      if (tot > 0 && len > 0) {
        let s = sRef.current;
        let T = tRef.current;
        const k = draggingRef.current ? 26 : 10.5;
        s += (T - s) * (1 - Math.exp(-k * dt));
        if (Math.abs(T - s) < 1e-4) s = T;

        if (s > tot * 1.5) {
          s -= tot;
          T -= tot;
        } else if (s < -tot * 0.5) {
          s += tot;
          T += tot;
        }
        sRef.current = s;
        tRef.current = T;

        const newActive = mod(Math.round(s), len);
        if (newActive !== activeRef.current) {
          activeRef.current = newActive;
          setActive(newActive);
        }

        const rect = shelfRef.current?.getBoundingClientRect();
        const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const centerY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const onCover =
          mouseRef.current.inside &&
          !detailOpenRef.current &&
          Math.abs(T - s) < 0.3 &&
          Math.abs(mx - centerX) <= 0.55 * g.d &&
          Math.abs(my - centerY) <= 0.55 * g.H;

        let targetTiltY = 0;
        let targetTiltX = 0;
        if (mouseRef.current.inside) {
          if (onCover) {
            targetTiltY = ((mx - centerX) / (0.55 * g.d)) * 9;
            targetTiltX = -((my - centerY) / (g.H / 2)) * 6;
          } else {
            targetTiltY = ((mx - centerX) / window.innerWidth) * 5;
          }
        }
        const tilt = tiltRef.current;
        tilt.x += (targetTiltX - tilt.x) * (1 - Math.exp(-12 * dt));
        tilt.y += (targetTiltY - tilt.y) * (1 - Math.exp(-12 * dt));

        const halfW = (rect?.width ?? window.innerWidth) / 2;
        const lifts = liftRef.current;

        for (let v = 0; v < tot; v++) {
          const el = tapeRefs.current[v];
          if (!el) continue;
          const r = wrapR(v - s, tot);
          const x = r * (g.ws + g.gap) + (g.d - g.ws + 1.6 * g.gap) * bend(r);

          if (Math.abs(x) > halfW + 1.5 * g.d) {
            el.style.visibility = 'hidden';
            continue;
          }
          el.style.visibility = 'visible';

          const hovered = hoveredRef.current === v && Math.abs(r) > 0.5;
          const prevLift = lifts[v] ?? 0;
          const lift = prevLift + ((hovered ? 1 : 0) - prevLift) * (1 - Math.exp(-20 * dt));
          lifts[v] = lift;

          const o = smoothstep(1 - Math.abs(r));
          const rotY = -90 * o + tilt.y * o;
          const rotX = tilt.x * o;
          const rotZ = -4.5 * o;
          const tz = o * 0.2 * g.H;
          const ty = -o * 0.025 * g.H - lift * 0.045 * g.H;

          el.style.transform = `translate3d(${x.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateZ(${rotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
          el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));
          el.style.setProperty('--shade-sp', (o * 0.55).toFixed(3));
          el.style.setProperty('--shade-cv', ((1 - o) * 0.5).toFixed(3));
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Pointer tracking, drag and release.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.inside = true;
      if (!draggingRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      if (Math.abs(dx) > 5) dragStartRef.current.moved = true;
      if (!dragStartRef.current.moved) return;
      const g = geomRef.current;
      tRef.current = dragStartRef.current.t - dx / (g.ws + g.gap);
    };
    const finish = (cancelled: boolean) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setDragging(false);
      const moved = dragStartRef.current.moved;
      tRef.current = Math.round(tRef.current);
      if (moved && !cancelled) {
        suppressRef.current = true;
        if (suppressTimer.current) window.clearTimeout(suppressTimer.current);
        suppressTimer.current = window.setTimeout(() => {
          suppressRef.current = false;
        }, 120);
      }
    };
    const onUp = () => finish(false);
    const onCancel = () => finish(true);
    const onLeave = () => {
      mouseRef.current.inside = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      if (suppressTimer.current) window.clearTimeout(suppressTimer.current);
      if (wheelTimer.current) window.clearTimeout(wheelTimer.current);
      if (previewTimer.current) window.clearTimeout(previewTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!detailOpen) return;
    lockScroll();
    detailRef.current?.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailOpen(false);
      } else if (e.key === 'ArrowRight') {
        focusIndex(activeRef.current + 1);
        requestAnimationFrame(() => detailRef.current?.scrollTo({ top: 0 }));
      } else if (e.key === 'ArrowLeft') {
        focusIndex(activeRef.current - 1);
        requestAnimationFrame(() => detailRef.current?.scrollTo({ top: 0 }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      unlockScroll();
      window.removeEventListener('keydown', onKey);
    };
  }, [detailOpen, focusIndex]);

  const book = books[mod(active, Math.max(1, n))] ?? null;
  const previewBook = preview ? books[preview.index] ?? null : null;
  const title = book ? titleOf(book, lang) : '';
  const series = book ? seriesOf(book, lang) : '';
  const synopsis = book ? (lang === 'ar' ? book.synopsis_ar || book.synopsis_en : book.synopsis_en) : '';
  const trivia = book ? (lang === 'ar' ? book.trivia_ar || book.trivia_en : book.trivia_en) : '';

  function step(dir: number) {
    if (n === 0) return;
    hidePreview(0);
    tRef.current = Math.round(tRef.current) + dir;
  }

  function showPreview(v: number, el: HTMLElement) {
    const len = countRef.current;
    const tot = totalRef.current;
    if (len <= 0 || tot <= 0 || draggingRef.current || detailOpenRef.current) return;
    if (window.innerWidth < 860) return;
    const r = wrapR(v - sRef.current, tot);
    const isActive = Math.abs(r) < 0.5;
    const face = el.querySelector<HTMLElement>(isActive ? '.shelf-face-cv' : '.shelf-face-sp');
    if (!face) return;
    const rect = face.getBoundingClientRect();
    if (rect.width < 2) return;
    const bookIndex = mod(v, len);
    const W = window.innerWidth < 1120 ? 290 : 318;
    const Hh = 188;
    const margin = 12;
    let left = rect.right + 14;
    if (left + W > window.innerWidth - margin) left = rect.left - W - 14;
    if (left < margin) {
      left = clamp(rect.left + rect.width / 2 - W / 2, margin, Math.max(margin, window.innerWidth - W - margin));
    }
    const top = clamp(rect.top + rect.height / 2 - Hh / 2, 78, Math.max(78, window.innerHeight - Hh - margin));
    const next = { id: books[bookIndex].id, index: bookIndex, left: Math.round(left), top: Math.round(top) };
    if (previewTimer.current) window.clearTimeout(previewTimer.current);
    previewTimer.current = null;
    setPreview(prev =>
      prev && prev.id === next.id && prev.left === next.left && prev.top === next.top ? prev : next
    );
  }

  function selectFromTimeline(index: number) {
    hidePreview(0);
    focusIndex(index);
  }

  function scrollDetailTop() {
    requestAnimationFrame(() => detailRef.current?.scrollTo({ top: 0 }));
  }

  function goDetail(dir: number) {
    focusIndex(activeRef.current + dir);
    scrollDetailTop();
  }

  function openDetailFor(index: number) {
    hidePreview(0);
    focusIndex(index);
    setDetailOpen(true);
  }

  function onTapeClick(v: number) {
    if (suppressRef.current || detailOpenRef.current) return;
    hidePreview(0);
    const len = countRef.current;
    const tot = totalRef.current;
    if (len <= 0 || tot <= 0) return;
    const r = wrapR(v - sRef.current, tot);
    if (Math.abs(r) < 0.5) {
      openDetailFor(mod(v, len));
    } else {
      tRef.current = Math.round(tRef.current + r);
    }
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (detailOpenRef.current) return;
    const target = e.target as HTMLElement;
    if (target.closest('.shelf-arrow')) return;
    hidePreview(0);
    draggingRef.current = true;
    setDragging(true);
    dragStartRef.current = { x: e.clientX, t: tRef.current, moved: false };
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      openDetailFor(activeRef.current);
    }
  }

  function onWheel(e: React.WheelEvent<HTMLDivElement>) {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return;
    hidePreview(0);
    const g = geomRef.current;
    tRef.current += (e.deltaX / (g.ws + g.gap)) * 0.5;
    if (wheelTimer.current) window.clearTimeout(wheelTimer.current);
    wheelTimer.current = window.setTimeout(() => {
      tRef.current = Math.round(tRef.current);
    }, 160);
  }

  function orderBook(b: Book) {
    if (b.stock <= 0) return;
    addBook(b, 1, true);
  }

  function closeDetail() {
    setDetailOpen(false);
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  const activeYearPct = book ? clamp(((book.year - 1920) / 50) * 100, 0, 100) : 0;

  const stockPillClass = !book ? '' : book.stock <= 0 ? 'is-out' : book.stock <= 5 ? 'is-low' : 'is-in';
  const stockLabel = !book
    ? ''
    : book.stock <= 0
      ? tt('outOfStock')
      : book.stock <= 5
        ? tx(lang, 'lowStock', { n: book.stock })
        : tt('inStock');

  const related: { book: Book; index: number }[] = [];
  if (book) {
    for (const off of [1, -1, 2, -2]) {
      if (related.length >= 3 || related.length >= n - 1) break;
      const idx = mod(active + off, n);
      if (idx !== active && !related.some(r => r.index === idx)) related.push({ book: books[idx], index: idx });
    }
  }

  const classics = START_AT_A_CLASSIC.map(slug => ({ slug, index: books.findIndex(b => b.slug === slug) })).filter(
    c => c.index >= 0
  );

  const copy = {
    kicker: 'AGATHA CHRISTIE · 1890 — 1976',
    heroLede: 'Fourteen novels from the golden age of the detective story. Drag the shelf, open a cover, order your copy.',
    notesKicker: 'THE GOLDEN AGE ON ONE SHELF',
    notesTitle: 'Fourteen novels. Five decades of clues.',
    notesLede:
      'From Hercule Poirot’s first case in 1920 to a dream house in 1967: one shelf that spans five decades of Christie’s career, with the story behind every edition.',
    note1Title: 'Who was Agatha Christie?',
    note1Text: 'A Torquay childhood, the First World War, a vanished week, an archaeologist husband and sixty-six detective novels.',
    note1Link: 'Read her story',
    note2Title: 'The Journal: news from her lifetime',
    note2Text: 'Clippings on first editions, the opening of The Mousetrap and the honours she received between 1920 and 1976.',
    note2Link: 'Browse the Journal',
    note3Title: 'Order your copy',
    note3Text: 'Add books to your list and confirm with pay-on-delivery or bank transfer. Free shipping over $75.',
    note3Link: 'Free shipping on orders over $75',
    classicsTitle: 'Start with a classic',
    deckNote: 'Prices in US dollars · Pay on delivery or bank transfer'
  };

  return (
    <div className="home" data-lang={lang}>
      <section className="hero" id="shelf" aria-label={tt('shelfAria')}>
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-word hero-word-left" lang="en" dir="ltr">
            AGATHA
          </span>
          <span className="hero-word hero-word-right" lang="en" dir="ltr">
            CHRISTIE
          </span>
          <div className="hero-halftone" />
        </div>

        <div className="hero-copy">
          <p className="kicker">
            <span className="kicker-line" />
            {copy.kicker}
            <span className="kicker-line" />
          </p>
          <p className="hero-lede">{copy.heroLede}</p>
        </div>

        <div
          className="shelf-viewport"
          ref={shelfRef}
          tabIndex={0}
          role="group"
          aria-label={tt('shelfAria')}
          data-dragging={dragging}
          onPointerDown={onPointerDown}
          onWheel={onWheel}
          onKeyDown={onKeyDown}
          onMouseLeave={() => {
            hoveredRef.current = null;
            hidePreview(0);
          }}
        >
          <div
            className="shelf-3d"
            style={{ '--H': `${geom.H}px`, '--ws': `${geom.ws}px`, '--d': `${geom.d}px` } as CSSProperties}
          >
            {tapes.map(({ v, book: b }) => (
              <div
                role="button"
                key={v}
                ref={el => {
                  tapeRefs.current[v] = el;
                }}
                className="shelf-tape"
                onClick={() => onTapeClick(v)}
                onPointerEnter={e => {
                  hoveredRef.current = v;
                  if (e.pointerType === 'touch') return;
                  showPreview(v, e.currentTarget);
                }}
                onPointerLeave={() => {
                  if (hoveredRef.current === v) hoveredRef.current = null;
                  hidePreview(90);
                }}
                aria-label={`${titleOf(b, lang)} — ${tt('viewBook')}`}
                tabIndex={-1}
              >
                <TapeFaces book={b} lang={lang} />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="shelf-arrow shelf-arrow-prev"
            onClick={e => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label={tt('previousNovel')}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.5 5.5L8 12l6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="shelf-arrow shelf-arrow-next"
            onClick={e => {
              e.stopPropagation();
              step(1);
            }}
            aria-label={tt('nextNovel')}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9.5 5.5L16 12l-6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {book && (
          <div className="caption" key={book.id}>
            <div className="caption-main">
              <div className="caption-index" aria-hidden="true">
                <span>{String(active + 1).padStart(2, '0')}</span>
                <i>/</i>
                <span>{String(n).padStart(2, '0')}</span>
              </div>
              <div className="caption-text">
                <h2>{title}</h2>
                <p>
                  {series} <span>·</span> {book.year} <span>·</span> {money(book.price)}
                </p>
              </div>
            </div>
            <div className="caption-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setDetailOpen(true)}>
                {tt('openBook')}
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => orderBook(book)}
                disabled={book.stock <= 0}
              >
                {book.stock > 0 ? tt('orderBook') : tt('outOfStock')}
              </button>
            </div>
          </div>
        )}

        {book && (
          <div className="timeline" dir="ltr" role="group" aria-label={tt('timelineAria')}>
            <div className="timeline-years" aria-hidden="true">
              {TIMELINE_YEARS.map(y => (
                <span key={y} style={{ left: `${((y - 1920) / 50) * 100}%` }}>
                  {y}
                </span>
              ))}
            </div>
            <div className="timeline-track">
              <span className="tl-line" />
              {Array.from({ length: 26 }).map((_, i) => (
                <span key={i} className={`tl-tick${i % 5 === 0 ? ' is-major' : ''}`} style={{ left: `${(i / 25) * 100}%` }} />
              ))}
              {books.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  className={`tl-book${i === active ? ' is-active' : ''}${b.year < 1920 || b.year > 1970 ? ' is-out' : ''}`}
                  style={{ left: `${clamp(((b.year - 1920) / 50) * 100, 0, 100)}%` }}
                  onClick={() => selectFromTimeline(i)}
                  aria-label={`${titleOf(b, lang)} (${b.year})`}
                  title={`${titleOf(b, lang)} · ${b.year}`}
                >
                  <span />
                </button>
              ))}
              <span className="tl-marker" style={{ left: `${activeYearPct}%` }}>
                <span>{book.year}</span>
              </span>
            </div>
          </div>
        )}
      </section>

      <section className="home-notes">
        <div className="notes-head">
          <p className="kicker">
            <span className="kicker-line" />
            {copy.notesKicker}
          </p>
          <h2>{copy.notesTitle}</h2>
          <p className="notes-lede">{copy.notesLede}</p>
        </div>

        <div className="note-grid">
          <Link href="/about" className="note-card">
            <span className="note-no">01</span>
            <h3>{copy.note1Title}</h3>
            <p>{copy.note1Text}</p>
            <span className="note-link">
              {copy.note1Link}
              <span aria-hidden="true">→</span>
            </span>
          </Link>
          <Link href="/journal" className="note-card">
            <span className="note-no">02</span>
            <h3>{copy.note2Title}</h3>
            <p>{copy.note2Text}</p>
            <span className="note-link">
              {copy.note2Link}
              <span aria-hidden="true">→</span>
            </span>
          </Link>
          <div className="note-card note-card-accent">
            <span className="note-no">03</span>
            <h3>{copy.note3Title}</h3>
            <p>{copy.note3Text}</p>
            <span className="note-link">{copy.note3Link}</span>
          </div>
        </div>

        {classics.length > 0 && (
          <div className="classics">
            <div className="classics-head">
              <h3>{copy.classicsTitle}</h3>
              <span>{copy.deckNote}</span>
            </div>
            <div className="classics-row">
              {classics.map(c => {
                const b = books[c.index];
                return (
                  <button type="button" key={b.id} className="classic-card" onClick={() => openDetailFor(c.index)}>
                    <span className="classic-cover">
                      <BookCover
                        title={b.title_en}
                        styleId={b.cover_style}
                        series={lang === 'ar' ? b.series_ar : b.series_en}
                        year={b.year}
                      />
                    </span>
                    <span className="classic-info">
                      <strong>{titleOf(b, lang)}</strong>
                      <small>
                        {b.year} · {money(b.price)}
                      </small>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {book && (
        <div
          className="book-detail"
          ref={detailRef}
          data-open={detailOpen}
          aria-hidden={!detailOpen}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          style={coverVars(getCoverStyle(book.cover_style)) as CSSProperties}
        >
          <div className="detail-bg" aria-hidden="true">
            <span className="detail-watermark">CHRISTIE</span>
            <span className="detail-dots" />
          </div>

          <div className="detail-top">
            <button type="button" className="detail-close" onClick={closeDetail} aria-label={tt('closeDetail')}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
              <span>{tt('close')}</span>
            </button>
            <span className="detail-top-label">
              AGATHA CHRISTIE <i>·</i> {book.year}
            </span>
            <div className="detail-nav">
              <button type="button" onClick={() => goDetail(-1)} aria-label={tt('previousNovel')}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.5 5.5L8 12l6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span>
                {active + 1} / {n}
              </span>
              <button type="button" onClick={() => goDetail(1)} aria-label={tt('nextNovel')}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9.5 5.5L16 12l-6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="detail-inner" key={book.id}>
            <div className="detail-left">
              <div className="detail-cover-stage">
                <span className="detail-blot" aria-hidden="true" />
                <div className="detail-book">
                  <BookCover
                    title={book.title_en}
                    styleId={book.cover_style}
                    series={lang === 'ar' ? book.series_ar : book.series_en}
                    year={book.year}
                  />
                </div>
                <span className="detail-book-shadow" aria-hidden="true" />
              </div>
              <div className={`detail-stock ${stockPillClass}`}>
                <span className="stock-dot" aria-hidden="true" />
                {stockLabel}
              </div>
            </div>

            <div className="detail-right">
              <p className="detail-kicker">
                <span>{series}</span>
                <i>·</i>
                <span>{lang === 'ar' ? book.genre_ar || book.genre_en : book.genre_en}</span>
                <i>·</i>
                <span>{book.year}</span>
              </p>
              <h2 className="detail-title">{title}</h2>
              <p className="detail-synopsis">{synopsis}</p>

              <dl className="detail-meta">
                <div>
                  <dt>{tt('publishedLabel')}</dt>
                  <dd>{book.year}</dd>
                </div>
                <div>
                  <dt>{lang === 'ar' ? 'السلسلة' : 'Series'}</dt>
                  <dd>{series}</dd>
                </div>
                <div>
                  <dt>{lang === 'ar' ? 'الصفحات' : 'Pages'}</dt>
                  <dd>
                    {book.pages} {tt('pages')}
                  </dd>
                </div>
                <div>
                  <dt>{lang === 'ar' ? 'الناشر' : 'Publisher'}</dt>
                  <dd>{book.publisher}</dd>
                </div>
                <div>
                  <dt>{lang === 'ar' ? 'التقييم' : 'Rating'}</dt>
                  <dd>
                    <span className="star" aria-hidden="true">
                      ★
                    </span>{' '}
                    {Number(book.rating).toFixed(1)} / 5
                  </dd>
                </div>
                <div>
                  <dt>{lang === 'ar' ? 'المخزون' : 'Availability'}</dt>
                  <dd>{stockLabel}</dd>
                </div>
              </dl>

              <aside className="detail-trivia">
                <span className="trivia-label">{tt('archiveNote')}</span>
                <p>{trivia}</p>
              </aside>

              <div className="detail-buy">
                <div className="detail-price">
                  <span>{tt('price')}</span>
                  <strong>{money(book.price)}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-order"
                  onClick={() => orderBook(book)}
                  disabled={book.stock <= 0}
                >
                  <span>{book.stock > 0 ? tt('orderBook') : tt('outOfStock')}</span>
                  {book.stock > 0 && (
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 6l6 6-6 6" className="arrow-glyph" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </div>
              <p className="detail-ship">{tt('freeShippingNote')} · {copy.deckNote}</p>
            </div>
          </div>

          {related.length > 0 && (
            <div className="detail-more">
              <h3>{lang === 'ar' ? 'من الرفّ نفسه' : 'More from the shelf'}</h3>
              <div className="detail-more-grid">
                {related.map(r => (
                  <button type="button" key={r.book.id} onClick={() => openDetailFor(r.index)}>
                    <span className="more-cover">
                      <BookCover
                        title={r.book.title_en}
                        styleId={r.book.cover_style}
                        series={lang === 'ar' ? r.book.series_ar : r.book.series_en}
                        year={r.book.year}
                      />
                    </span>
                    <span className="more-info">
                      <strong>{titleOf(r.book, lang)}</strong>
                      <small>
                        {r.book.year} · {money(r.book.price)}
                      </small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {preview && previewBook && (
        <div
          key={previewBook.id}
          className="shelf-preview"
          style={{ left: preview.left, top: preview.top, ...coverVars(getCoverStyle(previewBook.cover_style)) } as CSSProperties}
          aria-hidden="true"
        >
          <div className="shelf-preview-cover">
            <BookCover
              title={previewBook.title_en}
              styleId={previewBook.cover_style}
              series={previewBook.series_en}
              year={previewBook.year}
            />
          </div>
          <div className="shelf-preview-info">
            <span className="shelf-preview-kicker">
              {previewBook.series_en} · {previewBook.year}
            </span>
            <strong>{previewBook.title_en}</strong>
            <p>{previewBook.synopsis_en}</p>
            <span className="shelf-preview-foot">
              <b>{money(previewBook.price)}</b>
              <em>Click to open ↗</em>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
