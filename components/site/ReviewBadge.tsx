import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';
import siteConfig from '@/content/site.json';

export function ReviewBadge() {
  const t = useTranslations('reviewBadge');
  return (
    <a
      href={siteConfig.social.googleListing}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-steel-200 text-steel-900 shadow-subtle hover:border-brass-500 transition-all group"
      title={t('title')}
    >
      <div className="flex items-center text-brass-500" aria-hidden="true">
        <Star className="w-4 h-4 fill-brass-500" />
      </div>

      <span className="text-xs sm:text-sm font-semibold tracking-wide">
        <strong className="text-steel-950 font-bold">{siteConfig.rating.value}★</strong> {t('onGoogle')}
        <span className="text-steel-600 font-normal ms-1">({t('reviews', { count: siteConfig.rating.count })})</span>
      </span>

      <ExternalLink className="w-3.5 h-3.5 text-steel-600 group-hover:text-steel-900 transition-colors" aria-hidden="true" />
    </a>
  );
}
