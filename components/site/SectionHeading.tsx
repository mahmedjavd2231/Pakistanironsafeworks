import React from 'react';
import { clsx } from 'clsx';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: 'center' | 'start';
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'start',
  dark = false,
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div
      className={clsx(
        'mb-8 sm:mb-12',
        isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl',
        className
      )}
    >
      {/* Brass Hairline Rule */}
      <div
        className={clsx(
          'brass-rule',
          isCenter ? 'mx-auto' : ''
        )}
      />

      {eyebrow && (
        <span
          className={clsx(
            'block text-xs uppercase tracking-[0.2em] font-semibold mb-2',
            dark ? 'text-brass-300' : 'text-brass-600'
          )}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={clsx(
          'text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight',
          dark ? 'text-white' : 'text-steel-900'
        )}
      >
        {title}
      </h2>

      {lede && (
        <p
          className={clsx(
            'mt-3 sm:mt-4 text-base sm:text-lg leading-relaxed',
            dark ? 'text-steel-300' : 'text-steel-600'
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
