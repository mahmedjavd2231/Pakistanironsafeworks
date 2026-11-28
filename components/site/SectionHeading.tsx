import React from 'react';
import { clsx } from 'clsx';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: 'center' | 'start';
  dark?: boolean;
  className?: string;
  /** Use "h1" for the main heading at the top of a page (one per page). */
  as?: 'h1' | 'h2';
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'start',
  dark = false,
  className,
  as: Heading = 'h2',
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
        aria-hidden="true"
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

      <Heading
        className={clsx(
          'text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight',
          dark ? 'text-white' : 'text-steel-900'
        )}
      >
        {title}
      </Heading>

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
