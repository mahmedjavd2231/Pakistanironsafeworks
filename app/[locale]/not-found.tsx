import React from 'react';
import { Link } from '@/i18n/routing';
import { ShieldAlert, Home, MessageSquare, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export default function NotFound() {
  return (
    <div className="py-20 sm:py-32 max-w-container mx-auto px-4 sm:px-6 text-center space-y-6">
      <div aria-hidden="true" className="w-16 h-16 rounded-full bg-white border border-brass-500/50 text-brass-600 flex items-center justify-center mx-auto shadow-card">
        <ShieldAlert className="w-8 h-8" />
      </div>

      <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-steel-900 uppercase tracking-tight">
        404 — Page Not Found
      </h1>

      <p className="text-steel-600 max-w-md mx-auto text-base leading-relaxed">
        The page you are looking for does not exist or may have been relocated. You can return to our homepage, browse our safe catalogue, or message our workshop.
      </p>

      <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-signal-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-signal-700 shadow"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </Link>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-steel-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-steel-800"
        >
          <span>Browse Products</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </Link>

        <a
          href={getWhatsAppUrl("Assalam o Alaikum, I was browsing your website and need some help.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-whatsapp text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp Workshop</span>
        </a>
      </div>
    </div>
  );
}
