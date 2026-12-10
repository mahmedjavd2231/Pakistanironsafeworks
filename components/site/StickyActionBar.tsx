'use client';

import React from 'react';
import { Phone, MessageSquare, FileText } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import siteConfig from '@/content/site.json';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function StickyActionBar() {
  const t = useTranslations('sticky');

  return (
    <nav
      aria-label={t('label')}
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-paper/95 backdrop-blur-md border-t border-steel-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-3 gap-2 min-h-14">
        {/* Call Button */}
        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded bg-white border border-steel-300 text-steel-900 hover:bg-steel-50 transition-colors active:scale-95"
        >
          <Phone className="w-4 h-4 text-brass-600 mb-0.5" aria-hidden="true" />
          <span className="text-xs font-semibold">{t('call')}</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded bg-whatsapp text-white hover:opacity-95 shadow transition-all active:scale-95"
        >
          <MessageSquare className="w-4 h-4 mb-0.5" aria-hidden="true" />
          <span className="text-xs font-bold">{t('whatsapp')}</span>
        </a>

        {/* Quote Button */}
        <Link
          href="/quote"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded bg-signal-600 text-white hover:bg-signal-700 shadow transition-all active:scale-95"
        >
          <FileText className="w-4 h-4 mb-0.5" aria-hidden="true" />
          <span className="text-xs font-bold">{t('quote')}</span>
        </Link>
      </div>
    </nav>
  );
}
