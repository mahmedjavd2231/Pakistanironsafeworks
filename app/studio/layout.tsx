import React from 'react';
import { fontVariables } from '@/lib/fonts';

/**
 * The admin panel has its own page shell, separate from the public website design.
 * Font variables are included so the Designer live preview can show every font choice.
 */
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
