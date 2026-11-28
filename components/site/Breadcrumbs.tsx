import React from 'react';
import { Link } from '@/i18n/routing';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  items: Array<{
    label: string;
    href?: string;
  }>;
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-3 text-xs text-steel-600">
      <ol className="flex items-center flex-wrap gap-1.5">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-signal-700 transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-steel-600" />
            <span>Home</span>
          </Link>
        </li>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-steel-600 rtl:rotate-180" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-signal-700 transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-steel-900 truncate max-w-[200px] sm:max-w-none">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
