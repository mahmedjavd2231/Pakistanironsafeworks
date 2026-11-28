import React from 'react';
import { Ruler, ShieldCheck, Store, Star } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function TrustStrip() {
  const t = useTranslations('trust');

  const items = [
    {
      icon: Ruler,
      title: t('madeToSize'),
    },
    {
      icon: ShieldCheck,
      title: t('metals'),
    },
    {
      icon: Store,
      title: t('showroom'),
    },
    {
      icon: Star,
      title: t('rating'),
      highlight: true,
    },
  ];

  return (
    <div className="relative z-20 max-w-container mx-auto px-4 sm:px-6">
      <div className="bg-white border border-steel-100 text-steel-900 rounded-lg shadow-elevated p-4 sm:p-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`flex items-center gap-3 ${idx > 1 ? 'pt-3 md:pt-0' : ''} ${
                idx % 2 !== 0 && idx < 2 ? 'pt-0' : ''
              }`}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded bg-steel-50 border border-steel-100 flex items-center justify-center text-steel-700">
                <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <span
                className={`text-sm sm:text-base font-medium leading-snug ${
                  item.highlight ? 'text-brass-600 font-semibold' : 'text-steel-800'
                }`}
              >
                {item.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
