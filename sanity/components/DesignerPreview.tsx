'use client';

import React, { useMemo, useState } from 'react';
import { SANITY_DATASET, SANITY_PROJECT_ID } from '@/lib/sanity/config';
import {
  contrastChecks,
  resolveTheme,
  themeSwatches,
  themeToCssVars,
  themeToDarkCssVars,
  type BrandKitInput,
} from '@/lib/theme/resolve';

/**
 * "Live preview" tab of the Designer document in /studio.
 * Shows a small mock-up of the website, the brand kit sheet and colour-contrast checks,
 * updating as you type (before publishing). Uses the same theme logic as the website.
 */

interface ImageValue {
  asset?: { _ref?: string };
}

type DesignerDoc = BrandKitInput & {
  logo?: ImageValue;
  favicon?: ImageValue;
  shareImage?: ImageValue;
};

/** "image-abc123-512x512-png" → CDN URL. */
function imageUrl(image: ImageValue | undefined, width = 160): string | null {
  const ref = image?.asset?._ref;
  if (!ref) return null;
  const match = /^image-([a-zA-Z0-9]+)-(\d+x\d+)-(\w+)$/.exec(ref);
  if (!match) return null;
  const [, id, size, ext] = match;
  return `https://cdn.sanity.io/images/${SANITY_PROJECT_ID}/${SANITY_DATASET}/${id}-${size}.${ext}?w=${width}`;
}

const c = (name: string, alpha?: number) =>
  alpha === undefined ? `rgb(var(--${name}))` : `rgb(var(--${name}) / ${alpha})`;

const radius = (factor = 1) => `calc(var(--radius) * ${factor})`;

export function DesignerPreview(props: { document: { displayed: DesignerDoc } }) {
  const doc = props.document.displayed ?? {};
  const theme = useMemo(() => resolveTheme(doc), [doc]);
  const vars = useMemo(() => themeToCssVars(theme), [theme]);
  const checks = useMemo(() => contrastChecks(theme), [theme]);
  const swatches = useMemo(() => themeSwatches(theme), [theme]);
  const [device, setDevice] = useState<'phone' | 'desktop'>('phone');
  const [previewDark, setPreviewDark] = useState<boolean | null>(null);
  // Show what visitors get: dark for "dark", light for "light"; "auto" can be switched.
  const showDark = theme.mode === 'dark' || (theme.mode === 'auto' && previewDark === true);
  const darkVars = useMemo(() => (showDark ? themeToDarkCssVars(theme) : {}), [showDark, theme]);
  // Dark sections (top bar, hero, footer, dark buttons) keep the light-mode values, like on the website.
  const keep = (showDark ? vars : {}) as React.CSSProperties;

  const logo = imageUrl(doc.logo) ?? '/brand/icon.svg';
  const favicon = imageUrl(doc.favicon, 64);
  const shareImage = imageUrl(doc.shareImage, 600);
  const upper = theme.headingCase === 'upper';
  const failing = checks.filter((check) => !check.pass).length;

  const heading: React.CSSProperties = {
    fontFamily: 'var(--font-heading)',
    textTransform: upper ? 'uppercase' : 'none',
    letterSpacing: upper ? '0.02em' : 'normal',
    fontWeight: 700,
    margin: 0,
    lineHeight: 1.1,
  };

  const button = (bg: string, fg = '#fff'): React.CSSProperties => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    padding: '0 18px',
    borderRadius: radius(),
    background: bg,
    color: fg,
    fontWeight: 600,
    fontSize: 14,
    border: 0,
    boxShadow: theme.shadow === 'none' ? 'none' : '0 2px 6px rgba(0,0,0,0.18)',
  });

  const texture = theme.texture
    ? `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 60%), linear-gradient(180deg, ${c('steel-950', 0.8)} 0%, ${c('steel-950', 0.98)} 100%), repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.012) 2px, rgba(255,255,255,0.012) 4px)`
    : 'none';

  return (
    <div
      style={{
        ...(vars as React.CSSProperties),
        fontFamily: 'var(--font-body)',
        color: c('steel-900'),
        background: '#f1f2f4',
        minHeight: '100%',
        padding: 20,
        boxSizing: 'border-box',
      }}
    >
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
        <strong style={{ fontSize: 13, marginInlineEnd: 'auto', color: '#333' }}>
          Live preview — changes show here instantly; click <em>Publish</em> to update the website.
        </strong>
        {(['phone', 'desktop'] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDevice(d)}
            aria-pressed={device === d}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              border: '1px solid #ccc',
              background: device === d ? '#222' : '#fff',
              color: device === d ? '#fff' : '#222',
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {d === 'phone' ? 'Phone' : 'Desktop'}
          </button>
        ))}
        {theme.mode === 'auto' &&
          ([false, true] as const).map((d) => (
            <button
              key={String(d)}
              type="button"
              onClick={() => setPreviewDark(d)}
              aria-pressed={showDark === d}
              style={{
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px solid #ccc',
                background: showDark === d ? '#222' : '#fff',
                color: showDark === d ? '#fff' : '#222',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {d ? 'Dark' : 'Light'}
            </button>
          ))}
        <a href="/" target="_blank" rel="noreferrer" style={{ fontSize: 13, color: '#1a5fb4' }}>
          Open website ↗
        </a>
      </div>

      {/* ---------- Website mock-up ---------- */}
      <div
        style={{
          width: device === 'phone' ? 360 : '100%',
          maxWidth: 1000,
          margin: '0 auto 28px',
          ...(darkVars as React.CSSProperties),
          color: c('steel-900'),
          background: c('paper'),
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          border: '1px solid #ddd',
        }}
      >
        {/* Header */}
        <div
          style={{
            ...keep,
            background: c('steel-900'),
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 14px',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="" width={32} height={32} style={{ borderRadius: radius(), objectFit: 'contain' }} />
          <div style={{ lineHeight: 1.1, marginInlineEnd: 'auto' }}>
            <div style={{ ...heading, fontSize: 15 }}>Pakistan Iron Safe Works</div>
            <div style={{ fontSize: 9, letterSpacing: '0.2em', color: c('brass-500'), fontWeight: 700, textTransform: 'uppercase' }}>
              Karachi
            </div>
          </div>
          {device === 'desktop' && (
            <nav style={{ display: 'flex', gap: 16, fontSize: 13, opacity: 0.9, marginInlineEnd: 12 }}>
              <span>Home</span>
              <span>Products</span>
              <span>Custom Safes</span>
              <span>Contact</span>
            </nav>
          )}
          <span style={{ ...button(c('signal-600')), minHeight: 34, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Get Quote
          </span>
        </div>

        {/* Hero */}
        <div
          style={{
            ...keep,
            backgroundColor: c('steel-950'),
            backgroundImage: texture,
            color: '#fff',
            padding: device === 'phone' ? '32px 18px' : '56px 40px',
          }}
        >
          <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: c('brass-500'), fontWeight: 600, marginBottom: 10 }}>
            Karachi · Manufacturer &amp; Shop
          </div>
          <h1 style={{ ...heading, fontSize: device === 'phone' ? 30 : 46, marginBottom: 12 }}>
            Built to your measure. Locked for good.
          </h1>
          <p style={{ margin: '0 0 20px', color: c('steel-200'), fontSize: 15, maxWidth: 520 }}>
            Securing What Matters Most. This is sample text to show how paragraphs look on dark sections.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <span style={button(c('signal-600'))}>Request a Quote</span>
            <span style={button(c('whatsapp'))}>Chat on WhatsApp</span>
          </div>
        </div>

        {/* Section with cards */}
        <div style={{ padding: device === 'phone' ? '28px 18px' : '44px 40px' }}>
          {theme.accentRule && <div style={{ width: 48, height: 2, background: c('brass-500'), marginBottom: 12 }} />}
          <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: c('brass-600'), fontWeight: 600, marginBottom: 6 }}>
            Our products
          </div>
          <h2 style={{ ...heading, fontSize: 26, marginBottom: 8 }}>Safes, almirahs &amp; lockers</h2>
          <p style={{ margin: '0 0 20px', color: c('steel-600'), fontSize: 14 }}>
            Grey description text sits here, under the heading.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: device === 'phone' ? '1fr' : 'repeat(3, 1fr)', gap: 16 }}>
            {['Sample product A', 'Sample product B', 'Sample product C'].slice(0, device === 'phone' ? 2 : 3).map((name) => (
              <div
                key={name}
                style={{
                  position: 'relative',
                  background: c('surface'),
                  border: `1px solid ${c('steel-100')}`,
                  borderRadius: radius(4 / 3),
                  boxShadow: 'var(--shadow-card)',
                  overflow: 'hidden',
                }}
              >
                <div style={{ ...keep, aspectRatio: '4 / 3', background: `linear-gradient(135deg, ${c('steel-700')}, ${c('steel-950')})` }} />
                {theme.rivets &&
                  [
                    { top: 8, left: 8 },
                    { top: 8, right: 8 },
                  ].map((pos, i) => (
                    <span
                      key={i}
                      style={{ position: 'absolute', ...pos, width: 6, height: 6, borderRadius: 999, background: c('brass-500'), opacity: 0.6 }}
                    />
                  ))}
                <div style={{ padding: 14 }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: c('brass-600'), fontWeight: 700, marginBottom: 4 }}>
                    Category
                  </div>
                  <div style={{ ...heading, fontSize: 18, marginBottom: 6 }}>{name}</div>
                  <div style={{ fontSize: 13, color: c('steel-600'), marginBottom: 12 }}>One-line description of the product.</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ ...keep, ...button(c('steel-900')), minHeight: 36, fontSize: 13 }}>View</span>
                    <span
                      style={{
                        ...button('transparent', c('steel-900')),
                        minHeight: 36,
                        fontSize: 13,
                        boxShadow: 'none',
                        border: `2px solid ${c('steel-900')}`,
                      }}
                    >
                      Ask price
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Light section + footer */}
        <div style={{ background: c('steel-100'), padding: '18px', fontSize: 14, color: c('steel-800') }}>
          Light section background (used to alternate with the page background).
        </div>
        <div style={{ ...keep, background: c('steel-950'), color: c('steel-300'), padding: '18px', fontSize: 13 }}>
          <span style={{ color: '#fff', fontWeight: 600 }}>Footer</span> · Aram Bagh, Karachi ·{' '}
          <span style={{ color: c('brass-500') }}>0333 3814911</span>
        </div>

        {/* Mobile sticky bar */}
        {device === 'phone' && (
          <div style={{ ...keep, background: c('steel-900'), display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, padding: 8 }}>
            <span style={{ ...button(c('steel-800')), minHeight: 40, fontSize: 12, padding: 0 }}>Call</span>
            <span style={{ ...button(c('whatsapp')), minHeight: 40, fontSize: 12, padding: 0 }}>WhatsApp</span>
            <span style={{ ...button(c('signal-600')), minHeight: 40, fontSize: 12, padding: 0 }}>Quote</span>
          </div>
        )}
      </div>

      {/* ---------- Brand kit sheet ---------- */}
      <section style={{ background: '#fff', borderRadius: 12, padding: 20, maxWidth: 1000, margin: '0 auto 20px', border: '1px solid #ddd' }}>
        <h3 style={{ margin: '0 0 4px', fontSize: 16, fontFamily: 'system-ui, sans-serif' }}>Brand kit</h3>
        <p style={{ margin: '0 0 16px', fontSize: 13, color: '#555', fontFamily: 'system-ui, sans-serif' }}>
          Preset: <strong>{theme.preset.title}</strong> · Mode: <strong>{theme.mode}</strong>. Give these colour codes to printers and sign makers so everything matches.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12, marginBottom: 20 }}>
          {swatches.map((s) => (
            <div key={s.name} style={{ border: '1px solid #e3e3e3', borderRadius: 8, overflow: 'hidden', fontFamily: 'system-ui, sans-serif' }}>
              <div style={{ height: 56, background: s.hex, borderBottom: '1px solid #e3e3e3' }} />
              <div style={{ padding: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                <div style={{ fontSize: 12, fontFamily: 'ui-monospace, monospace' }}>{s.hex}</div>
                <div style={{ fontSize: 11, color: '#666' }}>{s.usage}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 20 }}>
          <div style={{ border: '1px solid #e3e3e3', borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 11, color: '#666', fontFamily: 'system-ui, sans-serif', marginBottom: 6 }}>
              Headings — {theme.headingFont.title.split(' (')[0]}
            </div>
            <div style={{ ...heading, fontSize: 30, color: c('steel-900') }}>Aa Bb 123</div>
          </div>
          <div style={{ border: '1px solid #e3e3e3', borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 11, color: '#666', fontFamily: 'system-ui, sans-serif', marginBottom: 6 }}>
              Text — {theme.bodyFont.title.split(' (')[0]}
            </div>
            <div style={{ fontSize: 15 }}>The quick brown fox jumps over the lazy dog. 0123456789</div>
          </div>
          <div style={{ border: '1px solid #e3e3e3', borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 11, color: '#666', fontFamily: 'system-ui, sans-serif', marginBottom: 6 }}>
              Urdu — Noto Nastaliq Urdu (fixed)
            </div>
            <div dir="rtl" lang="ur" style={{ fontFamily: 'var(--font-urdu), serif', fontSize: 18, lineHeight: 2 }}>
              پاکستان آئرن سیف ورکس
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-end', fontFamily: 'system-ui, sans-serif', fontSize: 12, color: '#555' }}>
          <figure style={{ margin: 0 }}>
            <div style={{ width: 72, height: 72, background: c('steel-900'), borderRadius: 8, display: 'grid', placeItems: 'center' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt="Logo" width={52} height={52} style={{ objectFit: 'contain' }} />
            </div>
            <figcaption style={{ marginTop: 4 }}>Logo{doc.logo ? '' : ' (from Site settings / default)'}</figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            <div style={{ width: 72, height: 72, border: '1px solid #e3e3e3', borderRadius: 8, display: 'grid', placeItems: 'center' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={favicon ?? '/brand/favicon.svg'} alt="Browser tab icon" width={32} height={32} />
            </div>
            <figcaption style={{ marginTop: 4 }}>Tab icon{favicon ? '' : ' (default)'}</figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shareImage ?? '/brand/og-default.svg'}
              alt="Share picture"
              width={160}
              height={84}
              style={{ objectFit: 'cover', borderRadius: 8, border: '1px solid #e3e3e3', display: 'block' }}
            />
            <figcaption style={{ marginTop: 4 }}>Share picture{shareImage ? '' : ' (default)'}</figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ width: 44, height: 44, background: c('steel-100'), borderRadius: radius(), boxShadow: 'var(--shadow-card)' }} />
              <div style={{ width: 44, height: 44, background: c('brass-500'), borderRadius: radius(2) }} />
            </div>
            <figcaption style={{ marginTop: 4 }}>Corners {theme.radiusPx}px · shadows</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Accessibility ---------- */}
      <section
        style={{
          background: '#fff',
          borderRadius: 12,
          padding: 20,
          maxWidth: 1000,
          margin: '0 auto',
          border: `1px solid ${failing ? '#e8b4b0' : '#ddd'}`,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>Readability check</h3>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: '#555' }}>
          {failing
            ? `${failing} colour pair${failing > 1 ? 's are' : ' is'} hard to read for some visitors. Try a darker main/button colour or a lighter background.`
            : 'All colour pairs are easy to read (meets the WCAG AA standard).'}
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <tbody>
            {checks.map((check) => (
              <tr key={check.label} style={{ borderTop: '1px solid #eee' }}>
                <td style={{ padding: '8px 4px' }}>{check.label}</td>
                <td style={{ padding: '8px 4px', fontFamily: 'ui-monospace, monospace', whiteSpace: 'nowrap' }}>
                  {check.ratio}:1 <span style={{ color: '#888' }}>(needs {check.required})</span>
                </td>
                <td style={{ padding: '8px 4px', fontWeight: 600, color: check.pass ? '#1d7a3e' : '#b3261e', whiteSpace: 'nowrap' }}>
                  {check.pass ? '✓ Good' : '✗ Hard to read'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
