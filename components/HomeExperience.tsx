'use client';

import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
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

type DragState = { x: number; T: number; moved: boolean };

const TIMELINE_YEARS = [1920, 1930, 1940, 1950, 1960, 1970];
const START_AT_A_CLASSIC = ['orient-express', 'roger-ackroyd', 'and-then-there-were-none', 'death-on-the-nile'];
const COPIES = 3;

const TapeFaces = memo(function TapeFaces({
  book,
  lang,
  withCover
}: {
  book: Book;
  lang: 'en' | 'ar';
  withCover: boolean;
}) {
  return (
    <>
      <span className="shelf-face shelf-face-sp">
        <BookSpine title={book.title_en} styleId={book.cover_style} year={book.year} />
      </span>
      {withCover && (
        <span className="shelf-face shelf-face-cv">
          <BookCover
            title={book.title_en}
            styleId={book.cover_style}
            series={lang === 'ar' ? book.series_ar : book.series_en}
            year={book.year}
          />
        </span>
      )}
    </>
  );
});

// Caption line that swaps with a mask slide (film archive behaviour): the new line rises in while the old one slides out.
function SwapLine({ text, dir }: { text: string; dir: number }) {
  const [state, setState] = useState<{ cur: string; prev: string | null; dir: number; n: number }>({
    cur: text,
    prev: null,
    dir: 1,
    n: 0
  });

  useEffect(() => {
    setState(st => (st.cur === text ? st : { cur: text, prev: st.cur, dir: dir || 1, n: st.n + 1 }));
  }, [text, dir]);

  useEffect(() => {
    if (!state.prev) return;
    const t = window.setTimeout(() => setState(st => (st.prev ? { ...st, prev: null } : st)), 680);
    return () => window.clearTimeout(t);
  }, [state.prev, state.n]);

  return (
    <span className="swap-line" style={{ '--sd': state.dir } as CSSProperties}>
      {state.prev !== null && (
        <span key={`p${state.n}`} className="swap-item swap-out" aria-hidden="true">
          {state.prev}
        </span>
      )}
      <span key={`c${state.n}`} className="swap-item swap-in">
        {state.cur}
      </span>
    </span>
  );
}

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

  const motionRef = useRef({ s: n + startIndex, T: n + startIndex });
  const introRef = useRef({ p: 1 });
  const shelfRectRef = useRef({ cx: 720, cy: 450, halfW: 720, vw: 1440 });
  const paintCacheRef = useRef<
    Record<number, { vis: string; tf: string; z: string; sp: string; cv: string; gx: string; gy: string; op: string }>
  >({});
  const reduceRef = useRef(false);
  const activeRef = useRef(startIndex);
  const yearsRef = useRef<number[]>([]);
  yearsRef.current = books.map(b => b.year);
  const dotRef = useRef({ y: books[startIndex]?.year ?? 1920, lastPct: '' });
  const markerRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const ringCacheRef = useRef('');
  const captionDirRef = useRef(1);
  const countRef = useRef(n);
  countRef.current = n;
  const totalRef = useRef(total);
  totalRef.current = total;
  const detailOpenRef = useRef(detailOpen);
  detailOpenRef.current = detailOpen;

  const draggingRef = useRef(false);
  const dragStartRef = useRef<DragState>({ x: 0, T: 0, moved: false });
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

  // Arc shelf geometry, ported from the film archive: books stand on a curved arc
  // that recedes into depth, shrinking and sinking toward both edges.
  const geom = useMemo(() => {
    const mobile = dims.vw < 720;
    const H = mobile ? Math.min(dims.vw * 0.6, dims.vh * 0.4) : Math.min(dims.vh * 0.46, dims.vw * 0.31);
    const ws = H * (142 / 840);
    const d = H * (2 / 3);
    const gap = H * 0.035;
    const U = H * (mobile ? 1.05 : 1.3);
    const P = 1400;
    // XS[i] = screen-space x of an arc length u = i * 2px (integral of scl(u) = 1 / (1 + (|u|/U)^1.6)).
    const XS: number[] = [0];
    const du = 2;
    for (let u = du; u <= 3 * U + du; u += du) {
      const a = 1 / (1 + Math.pow((u - du) / U, 1.6));
      const b = 1 / (1 + Math.pow(u / U, 1.6));
      XS.push(XS[XS.length - 1] + (a + b) * 0.5 * du);
    }
    return { mobile, H, ws, d, gap, U, P, XS };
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

  // Motion is the film-archive spring: a target `T` is set here, the frame loop eases `s` toward it.
  const focusIndex = useCallback((index: number) => {
    const len = countRef.current;
    if (len <= 0) return;
    const m = motionRef.current;
    const target = mod(index, len);
    const anchor = Math.round(m.T);
    const cur = mod(anchor, len);
    let diff = target - cur;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    m.T = anchor + diff;
  }, []);

  // Cache the shelf centre on resize / scroll so the frame loop never reads layout.
  useEffect(() => {
    const measure = () => {
      const el = shelfRef.current;
      if (!el) return;
      const b = el.getBoundingClientRect();
      shelfRectRef.current = {
        cx: b.left + b.width / 2,
        cy: b.top + b.height / 2,
        halfW: b.width / 2,
        vw: window.innerWidth
      };
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, [dims]);

  // Render loop: film-archive spring + curved-arc projection. No layout reads in here.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const g = geomRef.current;
      const tot = totalRef.current;
      const len = countRef.current;
      const m = motionRef.current;

      if (tot > 0 && len > 0) {
        const reduce = reduceRef.current;
        // Spring: k = 5.2 for every move, 18 while dragging. Instant with reduced motion.
        if (reduce) {
          m.s = m.T;
        } else {
          const kSpring = draggingRef.current ? 18 : 5.2;
          m.s += (m.T - m.s) * (1 - Math.exp(-kSpring * dt));
          if (Math.abs(m.T - m.s) < 1e-4) m.s = m.T;
        }
        // Shift by whole loops once we drift away from zero.
        if (m.s > tot * 1.5) {
          m.s -= tot;
          m.T -= tot;
        } else if (m.s < -tot * 0.5) {
          m.s += tot;
          m.T += tot;
        }

        const s = m.s;
        const Tt = m.T;

        if (!detailOpenRef.current) {
          const activeNow = mod(Math.round(s), len);
          if (activeNow !== activeRef.current) {
            captionDirRef.current = Math.sign(Tt - s) || 1;
            activeRef.current = activeNow;
            setActive(activeNow);
          }

          const r0 = shelfRectRef.current;
          const mx = mouseRef.current.x;
          const my = mouseRef.current.y;
          const vw = r0.vw || window.innerWidth;
          const halfW = r0.halfW || vw / 2;
          const settled = Math.abs(Tt - s) < 0.3;
          const onCover =
            mouseRef.current.inside &&
            settled &&
            Math.abs(mx - r0.cx) <= 0.55 * g.d &&
            Math.abs(my - r0.cy) <= 0.55 * g.H;

          let targetTiltY = 0;
          let targetTiltX = 0;
          if (mouseRef.current.inside) {
            if (onCover) {
              targetTiltY = clamp(((mx - r0.cx) / (0.55 * g.d)) * 8, -8, 8);
              targetTiltX = clamp(-((my - r0.cy) / (g.H / 2)) * 5, -5, 5);
            } else {
              targetTiltY = ((mx - r0.cx) / vw) * 4;
            }
          }
          const tilt = tiltRef.current;
          const tiltK = 1 - Math.exp(-7 * dt);
          tilt.x += (targetTiltX - tilt.x) * tiltK;
          tilt.y += (targetTiltY - tilt.y) * tiltK;

          const ip = reduce ? 1 : introRef.current.p;
          const lifts = liftRef.current;
          const slot = g.ws + g.gap;
          const bendAmp = g.d - g.ws + 1.4 * g.gap;
          const U = g.U;
          const xsMax = g.XS.length - 1;
          const lightX = (40 - tilt.y * 5.6).toFixed(1) + '%';
          const lightY = (28 - tilt.x * 5.6).toFixed(1) + '%';

          const cache = paintCacheRef.current;
          const hide = (el: HTMLDivElement, v: number) => {
            if (cache[v]?.vis === 'h') return;
            el.style.visibility = 'hidden';
            (cache[v] ??= { vis: '', tf: '', z: '', sp: '', cv: '', gx: '', gy: '', op: '' }).vis = 'h';
          };

          // Play ring on the cover's lower-left corner (film archive detail).
          const ringS = smoothstep(Math.max(0, 1 - Math.abs(Tt - s) * 3));
          const rEl = ringRef.current;
          if (rEl) {
            const rv = ringS.toFixed(3);
            if (ringCacheRef.current !== rv) {
              rEl.style.transform = `scale(${rv})`;
              rEl.style.opacity = ringS > 0.01 ? '1' : '0';
              ringCacheRef.current = rv;
            }
          }

          for (let v = 0; v < tot; v++) {
            const el = tapeRefs.current[v];
            if (!el) continue;
            const r = wrapR(v - s, tot);
            const ar = Math.abs(r);
            const o = smoothstep(Math.max(0, 1 - ar));
            const u = r * slot + bendAmp * bend(r);
            const au = Math.abs(u);
            if (au > U * 1.95) {
              hide(el, v);
              continue;
            }
            const xr = au / U;
            const sc = 1 / (1 + Math.pow(xr, 1.6));
            const k = 1 / sc;
            const xsc = Math.sign(u) * g.XS[Math.min(xsMax, Math.floor(au / 2))];
            if (Math.abs(xsc) > halfW + g.d) {
              hide(el, v);
              continue;
            }

            const hovered = hoveredRef.current === v && ar > 0.5;
            const prevLift = lifts[v] ?? 0;
            const lift = reduce ? (hovered ? 1 : 0) : prevLift + ((hovered ? 1 : 0) - prevLift) * (1 - Math.exp(-12 * dt));
            lifts[v] = lift;

            const enter = ip >= 1 ? 1 : smoothstep(clamp((ip - ar * 0.03) / 0.64, 0, 1));
            const z = g.P * (1 - k) + o * g.H * 0.1;
            const x = xsc * k;
            const y = (g.H * 0.5 * (1 - sc) * 0.42 + o * g.H * 0.012 - lift * g.H * 0.05) * k + (1 - enter) * 0.09 * g.H;
            const rotY = Math.sign(u) * Math.min(1, xr) * 26 * (1 - o) - 90 * o + tilt.y * o - (1 - enter) * 52 * o;
            const rotX = tilt.x * o;

            const tf = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
            const zi = String(Math.round(3000 + z));
            const op = enter < 1 ? enter.toFixed(3) : '';
            const sp = Math.min(0.6, o * 0.55 + (1 - sc) * 0.32).toFixed(3);
            const cv = ((1 - o) * 0.82).toFixed(3);

            let c = cache[v];
            if (!c) c = cache[v] = { vis: '', tf: '', z: '', sp: '', cv: '', gx: '', gy: '', op: '' };
            if (c.vis !== 'v') {
              el.style.visibility = 'visible';
              c.vis = 'v';
            }
            if (c.tf !== tf) {
              el.style.transform = tf;
              c.tf = tf;
            }
            if (c.z !== zi) {
              el.style.zIndex = zi;
              c.z = zi;
            }
            if (c.op !== op) {
              el.style.opacity = op;
              c.op = op;
            }
            if (c.sp !== sp) {
              el.style.setProperty('--shade-sp', sp);
              c.sp = sp;
            }
            if (c.cv !== cv) {
              el.style.setProperty('--shade-cv', cv);
              c.cv = cv;
            }
            if (c.gx !== lightX) {
              el.style.setProperty('--gx', lightX);
              c.gx = lightX;
            }
            if (c.gy !== lightY) {
              el.style.setProperty('--gy', lightY);
              c.gy = lightY;
            }
          }

          // Timeline dot: glide the year between the two books either side of s.
          const years = yearsRef.current;
          const fl = Math.floor(s);
          const frac = s - fl;
          let yA = years[mod(fl, len)] ?? 0;
          let yB = years[mod(fl + 1, len)] ?? yA;
          if (Math.abs(yB - yA) > 25) {
            if (frac < 0.5) yB = yA;
            else yA = yB;
          }
          const targetYear = yA + (yB - yA) * frac;
          const dot = dotRef.current;
          if (reduce || Math.abs(targetYear - dot.y) > 6) dot.y = targetYear;
          else dot.y += (targetYear - dot.y) * (1 - Math.exp(-14 * dt));
          const pct = clamp(((dot.y - 1920) / 50) * 100, 0, 100).toFixed(2) + '%';
          const mk = markerRef.current;
          if (mk && (dot.lastPct !== pct)) {
            mk.style.left = pct;
            dot.lastPct = pct;
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Intro: one GSAP timeline choreographs the shelf settle and the copy reveal.
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    reduceRef.current = reduce;
    if (reduce) {
      introRef.current.p = 1;
      return;
    }
    introRef.current.p = 0;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.addLabel('shelf', 0)
      .to(introRef.current, { p: 1, duration: 1.0, ease: 'power2.out' }, 'shelf')
      .from('.hero-copy .kicker', { opacity: 0, y: 8, duration: 0.5 }, 'shelf')
      .from('.hero-lede', { opacity: 0, y: 10, duration: 0.6 }, 'shelf+=0.06')
      .from('.shelf-arrow', { opacity: 0, y: 6, duration: 0.45, stagger: 0.07 }, 'shelf+=0.32')
      .from('.caption-main', { opacity: 0, y: 12, duration: 0.55 }, 'shelf+=0.34')
      .from('.caption-actions', { opacity: 0, y: 10, duration: 0.55 }, 'shelf+=0.42')
      .from('.timeline', { opacity: 0, y: 8, duration: 0.6 }, 'shelf+=0.5');
    return () => {
      tl.kill();
    };
  }, []);

  // Pointer tracking, drag and release.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.inside = true;
      if (!draggingRef.current) return;
      const ds = dragStartRef.current;
      const dx = e.clientX - ds.x;
      if (Math.abs(dx) > 4) ds.moved = true;
      if (!ds.moved) return;
      const g = geomRef.current;
      motionRef.current.T = ds.T - dx / (g.ws + g.gap);
    };
    const finish = (cancelled: boolean) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setDragging(false);
      const ds = dragStartRef.current;
      if (!ds.moved) return;
      suppressRef.current = true;
      if (suppressTimer.current) window.clearTimeout(suppressTimer.current);
      suppressTimer.current = window.setTimeout(() => {
        suppressRef.current = false;
      }, 140);
      // Release snaps to the nearest book; the spring does the settle.
      if (!cancelled) motionRef.current.T = Math.round(motionRef.current.T);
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
        goDetail(1);
      } else if (e.key === 'ArrowLeft') {
        goDetail(-1);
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
    motionRef.current.T = Math.round(motionRef.current.T) + dir;
  }

  function showPreview(v: number, el: HTMLElement) {
    const len = countRef.current;
    const tot = totalRef.current;
    if (len <= 0 || tot <= 0 || draggingRef.current || detailOpenRef.current) return;
    if (window.innerWidth < 860) return;
    const r = wrapR(v - motionRef.current.s, tot);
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

  // Aim the detail sheet's clip-path at the active cover, so the sheet grows out of it.
  function coverRectVars(index: number) {
    const el = detailRef.current;
    if (!el) return;
    const len = countRef.current;
    const tot = totalRef.current;
    const anchor = Math.round(motionRef.current.s);
    let diff = mod(index, len) - mod(anchor, len);
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    const targetV = mod(anchor + diff, tot);
    const centerV = mod(anchor, tot);
    const face =
      tapeRefs.current[targetV]?.querySelector<HTMLElement>('.shelf-face-cv') ??
      tapeRefs.current[centerV]?.querySelector<HTMLElement>('.shelf-face-cv');
    if (!face) return;
    const b = face.getBoundingClientRect();
    el.style.setProperty('--ct', Math.max(0, b.top).toFixed(1) + 'px');
    el.style.setProperty('--cr', Math.max(0, window.innerWidth - b.right).toFixed(1) + 'px');
    el.style.setProperty('--cb', Math.max(0, window.innerHeight - b.bottom).toFixed(1) + 'px');
    el.style.setProperty('--cl', Math.max(0, b.left).toFixed(1) + 'px');
  }

  function snapTo(index: number) {
    focusIndex(index);
    const m = motionRef.current;
    m.s = m.T;
    activeRef.current = mod(index, n);
  }

  function goDetail(dir: number) {
    snapTo(activeRef.current + dir);
    setActive(activeRef.current);
    scrollDetailTop();
  }

  function openDetailFor(index: number) {
    hidePreview(0);
    snapTo(index);
    activeRef.current = mod(index, n);
    setActive(mod(index, n));
    coverRectVars(index);
    setDetailOpen(true);
  }

  function onTapeClick(v: number) {
    if (suppressRef.current || detailOpenRef.current) return;
    hidePreview(0);
    const len = countRef.current;
    const tot = totalRef.current;
    const m = motionRef.current;
    if (len <= 0 || tot <= 0) return;
    const r = wrapR(v - m.s, tot);
    if (Math.abs(r) < 0.5) {
      openDetailFor(mod(v, len));
    } else {
      m.T = Math.round(m.T + r);
    }
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (detailOpenRef.current) return;
    const target = e.target as HTMLElement;
    if (target.closest('.shelf-arrow')) return;
    hidePreview(0);
    if (wheelTimer.current) window.clearTimeout(wheelTimer.current);
    draggingRef.current = true;
    setDragging(true);
    dragStartRef.current = { x: e.clientX, T: motionRef.current.T, moved: false };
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
    const m = motionRef.current;
    m.T += (e.deltaX / (g.ws + g.gap)) * 0.5;
    if (wheelTimer.current) window.clearTimeout(wheelTimer.current);
    wheelTimer.current = window.setTimeout(() => {
      motionRef.current.T = Math.round(motionRef.current.T);
    }, 160);
  }

  function orderBook(b: Book) {
    if (b.stock <= 0) return;
    addBook(b, 1, true);
  }

  function closeDetail() {
    coverRectVars(activeRef.current);
    setDetailOpen(false);
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  const restYearPct = clamp((((books[startIndex]?.year ?? 1920) - 1920) / 50) * 100, 0, 100);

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

  // Static resting transforms for the server render (and first paint) so the shelf never flashes stacked.
  const restStyles = useMemo(() => {
    const out: CSSProperties[] = [];
    const s0 = n + startIndex;
    const slot = geom.ws + geom.gap;
    const bendAmp = geom.d - geom.ws + 1.4 * geom.gap;
    const U = geom.U;
    for (let v = 0; v < total; v++) {
      const r = wrapR(v - s0, total);
      const ar = Math.abs(r);
      const o = smoothstep(Math.max(0, 1 - ar));
      const u = r * slot + bendAmp * bend(r);
      const au = Math.abs(u);
      const xr = Math.min(au / U, 3.6);
      const sc = 1 / (1 + Math.pow(xr, 1.6));
      const k = 1 / sc;
      const xsc = Math.sign(u) * geom.XS[Math.min(geom.XS.length - 1, Math.floor(au / 2))];
      const z = geom.P * (1 - k) + o * geom.H * 0.1;
      const x = xsc * k;
      const y = (geom.H * 0.5 * (1 - sc) * 0.42 + o * geom.H * 0.012) * k;
      const rotY = Math.sign(u) * Math.min(1, xr) * 26 * (1 - o) - 90 * o;
      out.push({
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`,
        zIndex: Math.round(3000 + z),
        '--shade-sp': Math.min(0.6, o * 0.55 + (1 - sc) * 0.32).toFixed(3),
        '--shade-cv': ((1 - o) * 0.82).toFixed(3)
      } as CSSProperties);
    }
    return out;
  }, [n, startIndex, total, geom]);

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
          style={{ '--H': `${geom.H}px`, '--ws': `${geom.ws}px`, '--d': `${geom.d}px` } as CSSProperties}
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
          <span className="shelf-glow" aria-hidden="true" />
          <div
            className="shelf-3d"
            style={{ '--H': `${geom.H}px`, '--ws': `${geom.ws}px`, '--d': `${geom.d}px` } as CSSProperties}
          >
            {tapes.map(({ v, book: b }) => {
              const idx = mod(v, n);
              const gapToActive = Math.min(Math.abs(idx - active), n - Math.abs(idx - active));
              const withCover = gapToActive <= 1;
              return (
                <div
                  role="button"
                  key={v}
                  ref={el => {
                    tapeRefs.current[v] = el;
                  }}
                  className="shelf-tape"
                  style={restStyles[v]}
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
                  <TapeFaces book={b} lang={lang} withCover={withCover} />
                </div>
              );
            })}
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
          <span className="shelf-ring" ref={ringRef} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
              <path d="M8 5.2v13.6L19 12z" fill="currentColor" />
            </svg>
          </span>
        </div>

        {book && (
          <div className="caption">
            <div className="caption-main">
              <div className="caption-index" aria-hidden="true">
                <span>{String(active + 1).padStart(2, '0')}</span>
                <i>/</i>
                <span>{String(n).padStart(2, '0')}</span>
              </div>
              <div className="caption-text">
                <h2>
                  <SwapLine text={title} dir={captionDirRef.current} />
                </h2>
                <p>
                  <SwapLine text={`${series} · ${book.year} · ${money(book.price)}`} dir={captionDirRef.current} />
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
              <span className="tl-marker" ref={markerRef} style={{ left: `${restYearPct}%` }}>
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
                  <span className="detail-book-spine" aria-hidden="true" />
                  <span className="detail-book-pages" aria-hidden="true" />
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
