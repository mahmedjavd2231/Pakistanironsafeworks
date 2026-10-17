'use client';

import React from 'react';
import { usePathname, useRouter } from '@/i18n/routing';
import { useLocale } from 'next-intl';

export function LangSwitch() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleToggle = () => {
    const nextLocale = locale === 'en' ? 'ur' : 'en';
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      onClick={handleToggle}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider bg-steel-800/80 hover:bg-steel-700 text-steel-100 hover:text-white border border-steel-700 transition-colors"
      title={locale === 'en' ? 'Switch to Urdu' : 'Switch to English'}
      aria-label="Toggle language between English and Urdu"
    >
      <span className={locale === 'en' ? 'text-brass-300 font-bold' : 'text-steel-300'}>EN</span>
      <span className="text-steel-400">/</span>
      <span className={locale === 'ur' ? 'text-brass-300 font-bold' : 'text-steel-300'}>اردو</span>
    </button>
  );
}
