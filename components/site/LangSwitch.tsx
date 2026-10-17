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
      className={`inline-flex items-center justify-center min-h-11 rounded text-xs font-semibold tracking-wider bg-steel-800 hover:bg-steel-600 text-steel-300 hover:text-white border border-steel-800 transition-colors ${
        compact ? 'gap-1 px-2.5' : 'gap-1.5 px-3 uppercase'
      }`}
      title={locale === 'en' ? 'Switch to Urdu' : 'Switch to English'}
      aria-label="Toggle language between English and Urdu"
    >
      <span className={locale === 'en' ? 'text-brass-300 font-bold' : 'text-steel-300'}>EN</span>
      <span className="text-steel-300">/</span>
      <span className={locale === 'ur' ? 'text-brass-300 font-bold' : 'text-steel-300'}>اردو</span>
    </button>
  );
}
