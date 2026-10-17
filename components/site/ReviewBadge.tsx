import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import siteConfig from '@/content/site.json';

export function ReviewBadge() {
  return (
    <a
      href={siteConfig.social.googleListing}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-steel-900 border border-steel-800 text-white shadow-card hover:border-brass-500/60 transition-all group"
      title="View genuine Google Reviews for Pakistan Iron Safe Works"
    >
      <div className="flex items-center text-brass-500">
        <Star className="w-4 h-4 fill-brass-500" />
      </div>

      <span className="text-xs sm:text-sm font-semibold tracking-wide">
        <strong className="text-brass-300 font-bold">{siteConfig.rating.value}★</strong> on Google
        <span className="text-steel-400 font-normal ms-1">({siteConfig.rating.count} reviews)</span>
      </span>

      <ExternalLink className="w-3.5 h-3.5 text-steel-400 group-hover:text-brass-300 transition-colors" />
    </a>
  );
}
