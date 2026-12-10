'use client';

/**
 * Home page product hero ("product picker").
 * One big product picture in the middle, its name huge behind it, facts top right,
 * a thumbnail selector underneath and Call / WhatsApp / Quote along the bottom.
 * Each product has its own colour theme; the hero re-themes when the product changes.
 *
 * Inputs: ← / → keys, arrow buttons, thumbnails and touch swipe.
 * No autoplay (spec: no autoplay carousels) and no wheel capture (the page must scroll).
 */

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import './hero-picker.css';

export interface HeroTheme {
  name: string;
  bgA: string;
  bgB: string;
  bgDeep: string;
  glow: string;
  ink: string;
  sub: string;
  esp: string;
  gold: string;
  burnt: string;
  tip: string;
  pale: string;
  sh: string;
  disc: string;
  keyInk: string;
  hexS: string;
}

export interface HeroPickerItem {
  slug: string;
  href: string;
  name: string;
  category: string;
  short: string;
  features: string[];
  image: { src: string; alt: string };
  featured: boolean;
  whatsappUrl: string;
}

interface HeroPickerProps {
  items: HeroPickerItem[];
  themes: HeroTheme[];
  title: string;
  phoneTel: string;
  rating: { value: number; count: number };
}

const THEME_KEYS = [
  'bgA', 'bgB', 'bgDeep', 'glow', 'ink', 'sub', 'esp', 'gold',
  'burnt', 'tip', 'pale', 'sh', 'disc', 'keyInk', 'hexS',
] as const;

const FEATURE_ICONS: LucideIcon[] = [ShieldCheck, Ruler, Lock];
const SMALL_LAYOUT = '(max-width: 820px), (max-aspect-ratio: 1/1)';

const EASE_OUT = 'cubic-bezier(.22,1,.36,1)';
const EASE_SPRING = 'cubic-bezier(.34,1.56,.64,1)';

function themeStyle(theme: HeroTheme): React.CSSProperties {
  const style: Record<string, string> = {};
  for (const key of THEME_KEYS) style[`--hp-${key}`] = theme[key];
  return style as React.CSSProperties;
}

/** Splits a name into two halves (the picture sits between them) and into animated units. */
function splitName(name: string, script: 'en' | 'ur'): string[][] {
  const words = name.trim().split(/\s+/);
  // Cut at the word boundary that makes both halves closest in length.
  let cut = words.length;
  let best = Infinity;
  for (let k = 1; k < words.length; k++) {
    const diff = Math.abs(words.slice(0, k).join(' ').length - words.slice(k).join(' ').length);
    if (diff < best) {
      best = diff;
      cut = k;
    }
  }
  const halves = [words.slice(0, cut), words.slice(cut)].filter((h) => h.length > 0);
  return halves.map((half) =>
    // Urdu letters join, so they animate word by word; Latin names animate letter by letter.
    script === 'ur' ? half.flatMap((w, k) => (k === 0 ? [w] : [' ', w])) : Array.from(half.join(' '))
  );
}

/** Size of one design-frame unit in CSS pixels (mirrors --u in hero-picker.css). */
function frameUnit(root: HTMLElement): number {
  const small = window.matchMedia(SMALL_LAYOUT).matches;
  const w = root.clientWidth;
  return small ? Math.min(w / 430, window.innerHeight / 860) : Math.min(w / 1440, root.clientHeight / 900);
}

/** Hexagon outline used by the badges; defined once per hero. */
function Hexagon() {
  return (
    <svg className="hp-hx" viewBox="0 0 100 112" aria-hidden="true" focusable="false">
      <use href="#hp-hex" />
    </svg>
  );
}

export function HeroPicker({ items, themes, title, phoneTel, rating }: HeroPickerProps) {
  const t = useTranslations('heroPicker');
  const locale = useLocale();
  const script: 'en' | 'ur' = locale === 'ur' ? 'ur' : 'en';
  const n = items.length;
  const inRange = useCallback((k: number) => k >= 0 && k < n, [n]);

  const rootRef = useRef<HTMLElement>(null);
  const giantRef = useRef<HTMLSpanElement>(null);

  const [active, setActive] = useState(0);
  const [textIdx, setTextIdx] = useState(0);
  const [giantIdx, setGiantIdx] = useState(0);
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0, 1].filter((k) => k < n)));

  const activeRef = useRef(0);
  const busyRef = useRef(false);
  const queuedRef = useRef<number | null>(null);
  const switchRef = useRef<{ from: number; to: number; dir: number } | null>(null);
  const tokenRef = useRef(0);
  const reducedRef = useRef(false);
  const firstTextRef = useRef(true);
  const firstGiantRef = useRef(true);
  const floatStartRef = useRef<number | null>(null);
  const goRef = useRef<(next: number) => void>(() => undefined);

  const themeOf = (i: number) => themes[i % themes.length];

  /* ------------------------------------------------------------------ */
  /* Switching                                                           */
  /* ------------------------------------------------------------------ */
  const go = useCallback(
    (next: number) => {
      if (!inRange(next)) return;
      if (busyRef.current) {
        if (next !== activeRef.current) queuedRef.current = next;
        return;
      }
      const from = activeRef.current;
      if (next === from) return;
      busyRef.current = true;
      switchRef.current = { from, to: next, dir: next > from ? 1 : -1 };
      activeRef.current = next;
      setMounted((prev) => {
        const s = new Set(prev);
        [next - 1, next, next + 1].forEach((k) => inRange(k) && s.add(k));
        return s;
      });
      setActive(next);
    },
    [inRange]
  );
  goRef.current = go;

  // Runs every animation of one switch, right after React has rendered the new product.
  useLayoutEffect(() => {
    const sw = switchRef.current;
    const root = rootRef.current;
    if (!sw || !root) return;
    switchRef.current = null;

    const release = (delay: number) => {
      window.setTimeout(() => {
        busyRef.current = false;
        const q = queuedRef.current;
        queuedRef.current = null;
        if (q !== null) goRef.current(q);
      }, delay);
    };

    if (reducedRef.current) {
      setTextIdx(sw.to);
      setGiantIdx(sw.to);
      release(0);
      return;
    }

    // Picture: old one leaves completely before the new one comes in.
    const oldLayer = root.querySelector<HTMLElement>(`[data-layer="${sw.from}"]`);
    const newLayer = root.querySelector<HTMLElement>(`[data-layer="${sw.to}"]`);
    oldLayer?.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: `translateX(${-sw.dir * 34}%) rotate(${-sw.dir * 7}deg)` },
      ],
      { duration: 380, easing: 'cubic-bezier(.45,0,.55,1)' }
    );
    newLayer?.animate(
      [
        { opacity: 0, transform: `translateX(${sw.dir * 34}%) rotate(${sw.dir * 7}deg)` },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 820, delay: 380, easing: EASE_OUT, fill: 'backwards' }
    );

    root.querySelector<HTMLElement>('.hp-shadow-in')?.animate(
      [{ opacity: 1 }, { opacity: 0.35, offset: 0.4 }, { opacity: 1 }],
      { duration: 1100, easing: 'ease-in-out' }
    );

    // Text labels slide up and out, then the new text slides in (see the textIdx effect).
    const token = ++tokenRef.current;
    root.querySelectorAll<HTMLElement>('[data-slide]').forEach((el) => {
      el.animate(
        [
          { transform: 'none', opacity: 1 },
          { transform: 'translateY(-100%)', opacity: 0 },
        ],
        { duration: 260, easing: 'ease-in', fill: 'forwards' }
      );
    });
    window.setTimeout(() => {
      if (token === tokenRef.current) setTextIdx(sw.to);
    }, 260);

    // Giant name: letters sink under their masks, then the new name rises (giantIdx effect).
    const letters = root.querySelectorAll<HTMLElement>('.hp-giant .hp-ch');
    letters.forEach((el, k) => {
      el.animate([{ transform: getComputedStyle(el).transform }, { transform: 'translateY(105%)' }], {
        duration: 320,
        delay: k * 16,
        easing: 'cubic-bezier(.5,0,.75,0)',
        fill: 'forwards',
      });
    });
    window.setTimeout(() => {
      if (token === tokenRef.current) setGiantIdx(sw.to);
    }, 320 + Math.max(0, letters.length - 1) * 16);

    release(1200);
  }, [active]);

  // New labels slide in.
  useLayoutEffect(() => {
    if (firstTextRef.current) {
      firstTextRef.current = false;
      return;
    }
    const root = rootRef.current;
    if (!root || reducedRef.current) return;
    root.querySelectorAll<HTMLElement>('[data-slide]').forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { transform: 'translateY(100%)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 420, easing: EASE_OUT }
      );
    });
  }, [textIdx]);

  // Fit the giant name to the width available (the longest names shrink).
  const fitGiant = useCallback(() => {
    const el = giantRef.current;
    const root = rootRef.current;
    if (!el || !root) return;
    const fontSize = parseFloat(getComputedStyle(el).fontSize);
    if (!fontSize) return;
    // The gap is a fixed width (the picture); only the letters scale with --gk.
    const gapPx = el.querySelector<HTMLElement>('.hp-gap')?.offsetWidth ?? 0;
    const lettersEm = (el.scrollWidth - gapPx) / fontSize;
    const small = window.matchMedia(SMALL_LAYOUT).matches;
    const u = frameUnit(root);
    const [maxPx, basePx] = small ? [390 * u, 74 * u] : [1340 * u, 175 * u];
    const gk = (maxPx - gapPx) / (Math.max(lettersEm, 0.01) * basePx);
    el.style.setProperty('--gk', String(Math.max(0.2, Math.min(1, gk))));
  }, []);

  // New giant name rises letter by letter.
  useLayoutEffect(() => {
    fitGiant();
    if (firstGiantRef.current) {
      firstGiantRef.current = false;
      return;
    }
    const root = rootRef.current;
    if (!root || reducedRef.current) return;
    root.querySelectorAll<HTMLElement>('.hp-giant .hp-ch').forEach((el, k) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], {
        duration: 820,
        delay: k * 34,
        easing: 'cubic-bezier(.16,1,.3,1)',
        fill: 'backwards',
      });
    });
  }, [giantIdx, fitGiant]);

  /* ------------------------------------------------------------------ */
  /* Intro, hover parallax and idle float                                */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reducedRef.current = reduced;

    const small = window.matchMedia(SMALL_LAYOUT);
    const onLayout = () => fitGiant();
    small.addEventListener('change', onLayout);
    document.fonts?.ready.then(fitGiant).catch(() => undefined);

    if (reduced) {
      root.classList.add('is-ready');
      return () => small.removeEventListener('change', onLayout);
    }

    let cancelled = false;
    let raf = 0;
    let visible = true;
    const target = { x: 0, y: 0 };
    const m = { x: 0, y: 0 };
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    const runIntro = () => {
      if (cancelled || root.classList.contains('is-ready')) return;
      // Phones show everything at once (see hero-picker.css); only start the float.
      if (small.matches) {
        root.classList.add('is-ready');
        floatStartRef.current = performance.now();
        return;
      }
      const u = frameUnit(root);
      const anims: Animation[] = [];
      const add = (a: Animation | undefined) => a && anims.push(a);

      root.querySelectorAll<HTMLElement>('.hp-giant .hp-ch').forEach((el, k) =>
        add(
          el.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], {
            duration: 1000,
            delay: 120 + k * 45,
            easing: 'cubic-bezier(.16,1,.3,1)',
            fill: 'backwards',
          })
        )
      );
      add(
        root.querySelector<HTMLElement>('.hp-drop')?.animate(
          [
            { opacity: 0, transform: 'translateY(-14%) scale(.94) rotate(-4deg)' },
            { opacity: 1, offset: 0.35 },
            { transform: 'translateY(1.2%) scale(1.005) rotate(.4deg)', offset: 0.72 },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 1500, delay: 380, easing: 'cubic-bezier(.33,1,.68,1)', fill: 'backwards' }
        )
      );
      add(
        root.querySelector<HTMLElement>('.hp-shadow-in')?.animate(
          [
            { opacity: 0, transform: 'scale(.5,.6)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 1300, delay: 520, easing: EASE_OUT, fill: 'backwards' }
        )
      );
      root.querySelectorAll<HTMLElement>('[data-intro]').forEach((el) => {
        const kind = el.dataset.intro;
        const delay = Number(el.dataset.delay ?? 0);
        if (kind === 'fade') {
          const dy = Number(el.dataset.dy ?? 14) * u;
          add(
            el.animate(
              [
                { opacity: 0, transform: `translateY(${dy}px)` },
                { opacity: 1, transform: 'none' },
              ],
              { duration: 800, delay, easing: EASE_OUT, fill: 'backwards' }
            )
          );
        } else if (kind === 'pop') {
          const lift = el.classList.contains('is-on') ? getComputedStyle(el).transform : 'none';
          const base = lift === 'none' ? '' : `${lift} `;
          add(
            el.animate(
              [
                { opacity: 0, transform: `${base}scale(.55)` },
                { opacity: 1, transform: lift },
              ],
              { duration: 700, delay, easing: EASE_SPRING, fill: 'backwards' }
            )
          );
        } else if (kind === 'clip') {
          add(
            el.animate(
              [{ clipPath: 'inset(60% 0 0 0 round 999px)' }, { clipPath: 'inset(0 round 999px)' }],
              { duration: 700, delay, easing: EASE_OUT, fill: 'backwards' }
            )
          );
        }
      });

      root.classList.add('is-ready');
      Promise.all(anims.map((a) => a.finished))
        .catch(() => undefined)
        .then(() => {
          if (!cancelled) floatStartRef.current = performance.now();
        });
    };

    // Start when fonts and the first picture are ready, or after 2.5 s at the latest.
    const firstImg = root.querySelector<HTMLImageElement>('[data-layer="0"] img');
    const imgReady = firstImg ? firstImg.decode().catch(() => undefined) : Promise.resolve();
    const fontsReady = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();
    Promise.race([
      Promise.all([imgReady, fontsReady]),
      new Promise((r) => window.setTimeout(r, 2500)),
    ]).then(runIntro);

    // One rAF loop: eased pointer position + idle bob, written as CSS variables.
    const tick = (now: number) => {
      raf = 0;
      m.x += (target.x - m.x) * 0.07;
      m.y += (target.y - m.y) * 0.07;
      const start = floatStartRef.current;
      const bob = start === null ? 0 : Math.sin(((now - start) / 4200) * Math.PI * 2);
      root.style.setProperty('--mx', m.x.toFixed(4));
      root.style.setProperty('--my', m.y.toFixed(4));
      root.style.setProperty('--bob', bob.toFixed(4));
      if (visible) raf = requestAnimationFrame(tick);
    };
    const startLoop = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (!finePointer || small.matches) return;
      const r = root.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
    });
    io.observe(root);
    startLoop();

    const failsafe = window.setTimeout(runIntro, 4000);

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      small.removeEventListener('change', onLayout);
    };
  }, [fitGiant]);

  /* ------------------------------------------------------------------ */
  /* Keyboard and swipe                                                  */
  /* ------------------------------------------------------------------ */
  const onKeyDown = (e: React.KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(activeRef.current + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(activeRef.current - 1);
    }
  };

  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const p = e.touches[0];
    touchRef.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(activeRef.current + (dx < 0 ? 1 : -1));
  };

  if (n === 0) return null;

  const textItem = items[textIdx];
  const giantHalves = splitName(items[giantIdx].name, script);
  const activeItem = items[active];
  const features = textItem.features.slice(0, 3);
  let letterKey = 0;

  return (
    <section
      ref={rootRef}
      className="hp-root"
      style={themeStyle(themeOf(active))}
      aria-roledescription={t('roleDescription')}
      aria-label={t('regionLabel')}
      onKeyDown={onKeyDown}
    >
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <symbol id="hp-hex" viewBox="0 0 100 112">
          <path
            d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z"
            fill="#fff"
            stroke="var(--hp-hexS)"
            strokeWidth="8"
            strokeLinejoin="round"
          />
        </symbol>
      </svg>

      <div className="hp-stage" dir="ltr" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {/* Top left: shop rating (real Google figures from content/site.json) */}
        <div className="hp-acct hp-tl hp-px">
          <div className="hp-acct-in hp-intro" data-intro="fade" data-delay="650">
            <div className="hp-hex">
              <Hexagon />
              <div className="hp-avatar">
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                  <Image
                    src={activeItem.image.src}
                    alt=""
                    fill
                    sizes="64px"
                    unoptimized={activeItem.image.src.endsWith('.svg')}
                  />
                </div>
              </div>
            </div>
            <div className="hp-acct-text" dir={script === 'ur' ? 'rtl' : 'ltr'}>
              <div className="hp-acct-label">{t('ratingLabel')}</div>
              <div className="hp-acct-value">
                {rating.value.toFixed(1)}{' '}
                <Star aria-hidden="true" style={{ display: 'inline', width: '0.7em', height: '0.7em', fill: 'currentColor' }} />{' '}
                <span>{t('reviews', { count: rating.count })}</span>
              </div>
            </div>
            <div className="hp-pill">{t('city')}</div>
          </div>
        </div>

        {/* Top right: product facts */}
        <div className="hp-prod hp-tr hp-px">
          <div className="hp-prod-in" dir={script === 'ur' ? 'rtl' : 'ltr'}>
            {/* Decorative: the category is also in the caps line under the product name. */}
            <div className="hp-mask hp-intro" data-intro="fade" data-delay="720" aria-hidden="true">
              <span className="hp-cat" data-slide>
                {textItem.category}
              </span>
            </div>
            <div className="hp-list">
              <div className="hp-row hp-row-head hp-intro" data-intro="fade" data-delay="800" data-dy="12">
                <div className="hp-hex">
                  <Hexagon />
                  <span className="hp-mask">
                    <span data-slide>{String(textIdx + 1).padStart(2, '0')}</span>
                  </span>
                </div>
                <div style={{ minWidth: 0 }}>
                  <span className="hp-mask">
                    <span data-slide>
                      <Link href={textItem.href} className="hp-name">
                        {textItem.name}
                      </Link>
                    </span>
                  </span>
                  <span className="hp-mask">
                    <span className="hp-caps" data-slide>
                      {textItem.category}
                    </span>
                  </span>
                </div>
              </div>
              {features.map((feature, k) => {
                const Icon = FEATURE_ICONS[k % FEATURE_ICONS.length];
                return (
                  <div
                    key={k}
                    className="hp-row hp-row-feat hp-intro"
                    data-intro="fade"
                    data-delay={890 + k * 90}
                    data-dy="12"
                  >
                    <div className="hp-hex">
                      <Hexagon />
                      <Icon className="hp-ico" aria-hidden="true" strokeWidth={2.2} />
                    </div>
                    <span className="hp-mask" style={{ minWidth: 0 }}>
                      <span className="hp-feat-title" data-slide>
                        {feature}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="hp-hero-box">
          {/* Giant name behind the picture (decorative; the real name is in the panel) */}
          <div className="hp-giant hp-c hp-px" aria-hidden="true">
            <span
              ref={giantRef}
              className="hp-giant-in"
              data-script={script}
              data-halves={giantHalves.length}
              dir={script === 'ur' ? 'rtl' : 'ltr'}
            >
              {giantHalves.map((units, h) => (
                <React.Fragment key={`${giantIdx}-${h}`}>
                  {h > 0 && <span className="hp-gap" />}
                  <span className="hp-w">
                    {units.map((unit) => (
                      <span key={`${giantIdx}-${letterKey++}`} className="hp-ch">
                        {unit}
                      </span>
                    ))}
                  </span>
                </React.Fragment>
              ))}
            </span>
          </div>

          <div className="hp-shadow hp-c" aria-hidden="true">
            <div className="hp-shadow-in hp-intro" />
          </div>

          <div className="hp-shoe hp-c">
            <div className="hp-float">
              <div className="hp-drop hp-intro">
                {items.map((item, i) =>
                  mounted.has(i) ? (
                    <div
                      key={item.slug}
                      data-layer={i}
                      className={`hp-layer${i === active ? ' is-on' : ''}`}
                      aria-hidden={i === active ? undefined : true}
                    >
                      <Link href={item.href} className="hp-card" tabIndex={-1} aria-hidden="true">
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          priority={i === 0}
                          sizes="(max-width: 820px) 80vw, 30vw"
                          unoptimized={item.image.src.endsWith('.svg')}
                        />
                      </Link>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Selector */}
        <div
          className="hp-sel hp-c hp-px"
          style={{ '--n': n, '--i': active } as React.CSSProperties}
          role="group"
          aria-label={t('chooseLabel')}
        >
          <div className="hp-sel-in">
            <button
              type="button"
              className="hp-arrow hp-intro"
              data-intro="pop"
              data-delay="760"
              onClick={() => go(activeRef.current - 1)}
              disabled={active === 0}
              aria-label={t('previous')}
            >
              <ChevronLeft aria-hidden="true" strokeWidth={3.4} />
            </button>
            <div className="hp-rail">
              <div className="hp-track">
                <div className="hp-pill-sel hp-intro" data-intro="clip" data-delay="980" aria-hidden="true">
                  <span className="hp-pill-glyph" />
                  <span className="hp-pill-label">{t('selected')}</span>
                </div>
                {items.map((item, i) => (
                  <button
                    key={item.slug}
                    type="button"
                    className={`hp-thumb hp-intro${i === active ? ' is-on' : ''}`}
                    data-intro="pop"
                    data-delay={815 + i * 55}
                    onClick={() => go(i)}
                    aria-label={item.featured ? `${item.name} (${t('featured')})` : item.name}
                    aria-current={i === active ? 'true' : undefined}
                  >
                    {item.featured && <span className="hp-dot" aria-hidden="true" />}
                    <span className="hp-disc">
                      <span style={{ position: 'absolute', inset: 0 }}>
                        <Image
                          src={item.image.src}
                          alt=""
                          fill
                          sizes="96px"
                          unoptimized={item.image.src.endsWith('.svg')}
                        />
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="hp-arrow hp-intro"
              data-intro="pop"
              data-delay={815 + n * 55}
              onClick={() => go(activeRef.current + 1)}
              disabled={active === n - 1}
              aria-label={t('next')}
            >
              <ChevronRight aria-hidden="true" strokeWidth={3.4} />
            </button>
          </div>
        </div>

        {/* Bottom left: page heading + product summary */}
        <div className="hp-desc hp-bl hp-px" dir={script === 'ur' ? 'rtl' : 'ltr'}>
          <div className="hp-intro" data-intro="fade" data-delay="1000">
            <h1 className="hp-h1">{title}</h1>
            <span className="hp-mask">
              <span className="hp-short" data-slide>
                {textItem.short}
              </span>
            </span>
          </div>
        </div>

        {/* Bottom centre: made-to-size + delivery */}
        <div className="hp-ship hp-bc hp-px">
          <div className="hp-ship-in hp-intro" data-intro="fade" data-delay="1080" dir={script === 'ur' ? 'rtl' : 'ltr'}>
            <div className="hp-hex">
              <Hexagon />
              <ShieldCheck className="hp-ico" aria-hidden="true" strokeWidth={2.2} />
            </div>
            <span className="hp-bar">
              <span className="hp-bar-dot">
                <Ruler aria-hidden="true" strokeWidth={2.4} />
              </span>
              {t('madeToSize')}
            </span>
            <span className="hp-ship-note">
              <Truck aria-hidden="true" strokeWidth={2} />
              {t('delivery')}
            </span>
          </div>
        </div>

        {/* Bottom: primary actions (Call, WhatsApp, Quote) */}
        <div className="hp-acts">
          <div className="hp-act hp-act-x hp-bl hp-px">
            <a className="hp-btn hp-intro" data-intro="fade" data-delay="1120" data-dy="10" href={`tel:${phoneTel}`}>
              <span className="hp-key">
                <Phone aria-hidden="true" strokeWidth={2.4} />
              </span>
              {t('call')}
            </a>
          </div>
          <div className="hp-act hp-act-y hp-bc hp-px">
            <a
              className="hp-btn hp-intro"
              data-intro="fade"
              data-delay="1190"
              data-dy="10"
              href={activeItem.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hp-key">
                <MessageCircle aria-hidden="true" strokeWidth={2.4} />
              </span>
              {t('whatsapp')}
            </a>
          </div>
          <div className="hp-act hp-act-b hp-br hp-px">
            <Link className="hp-btn hp-btn-main hp-intro" data-intro="fade" data-delay="1260" data-dy="10" href="/quote">
              {t('quote')}
              <span className="hp-key">
                <ArrowRight aria-hidden="true" strokeWidth={2.6} />
              </span>
            </Link>
          </div>
        </div>

        <p className="hp-sr" aria-live="polite">
          {t('announce', { index: active + 1, total: n, name: activeItem.name })}
        </p>
      </div>
    </section>
  );
}
