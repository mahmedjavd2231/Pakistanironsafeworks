'use client';

import React from 'react';
import { usePathname, useRouter } from '@/i18n/routing';
import { useLocale } from 'next-intl';

export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleToggle = () => {
    const nextLocale = locale === 'en' ? 'ur' : 'en';
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex items-center justify-center min-h-11 rounded text-xs font-semibold tracking-wider bg-white hover:bg-steel-50 text-steel-700 border border-steel-200 transition-colors ${
        compact ? 'gap-1 px-2.5' : 'gap-1.5 px-3 uppercase'
      }`}
      title={locale === 'en' ? 'Switch to Urdu' : 'Switch to English'}
    >
      <span lang="en" className={locale === 'en' ? 'text-steel-950 font-bold' : 'text-steel-600'}>EN</span>
      <span className="text-steel-400" aria-hidden="true">/</span>
      {/* On English pages use the system font here, so the large Urdu web font is not downloaded for one word. */}
      <span
        lang="ur"
        className={locale === 'ur' ? 'text-steel-950 font-bold' : 'text-steel-600 font-sans !leading-none'}
        style={locale === 'en' ? { fontFamily: 'system-ui, sans-serif' } : undefined}
      >
        اردو
      </span>
    </button>
  );
}
