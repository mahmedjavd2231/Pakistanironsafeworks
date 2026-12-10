import React from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import siteConfig from '@/content/site.json';
import { Phone, MapPin, Clock, MessageSquare, ExternalLink } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function Footer({ logoSrc = '/brand/icon.svg' }: { logoSrc?: string }) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const currentYear = new Date().getFullYear();

  const productLinks = [
    { href: '/products/safes', label: 'Heavy-Duty Safes' },
    { href: '/products/fireproof-almirahs', label: 'Fireproof Almirahs' },
    { href: '/products/vaults', label: 'Vaults & Security Doors' },
    { href: '/products/lockers', label: 'Staff Lockers' },
    { href: '/products/file-cabinets', label: 'File Cabinets' },
    { href: '/products/office-tables', label: 'Office Tables' },
  ];

  const companyLinks = [
    { href: '/custom-safes', label: tNav('customSafes') },
    { href: '/about', label: tNav('about') },
    { href: '/gallery', label: tNav('gallery') },
    { href: '/faq', label: tNav('faq') },
    { href: '/contact', label: tNav('contact') },
    { href: '/quote', label: tNav('getQuote') },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms & Conditions' },
  ];

  return (
    <footer className="bg-steel-950 border-t border-steel-800 text-steel-300 pt-16 pb-24 md:pb-12">
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-steel-800/80">
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-8 h-8">
                <Image
                  src={logoSrc}
                  alt="Pakistan Iron Safe Works Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold tracking-[0.2em] text-brass-500 uppercase leading-none">
                  PAKISTAN
                </span>
                <span className="text-base font-display font-bold text-white tracking-tight leading-tight">
                  IRON SAFE WORKS
                </span>
              </div>
            </Link>

            <p className="text-sm text-steel-400 leading-relaxed">
              {t('tagline')}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-steel-900 border border-steel-800 text-xs font-medium text-steel-200 hover:text-white hover:border-steel-700 transition-colors"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-3 h-3 text-brass-300" />
                </a>
              )}
              {siteConfig.social.googleListing && (
                <a
                  href={siteConfig.social.googleListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-steel-900 border border-steel-800 text-xs font-medium text-steel-200 hover:text-white hover:border-steel-700 transition-colors"
                >
                  <span>Google (4.1★)</span>
                  <ExternalLink className="w-3 h-3 text-brass-300" />
                </a>
              )}
            </div>
          </div>

          {/* Col 2: Products */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brass-300 mb-4 font-display">
              {t('products')}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-6 items-center py-1 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brass-300 mb-4 font-display">
              {t('quickLinks')}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-6 items-center py-1 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Visit & Direct Contact */}
          <div className="space-y-3.5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brass-300 mb-4 font-display">
              {t('visit')}
            </h2>

            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="w-4 h-4 text-brass-500 mt-1 flex-shrink-0" />
              <span>
                {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city}
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-sm">
              <Clock className="w-4 h-4 text-brass-500 flex-shrink-0" />
              <span>Mon–Sat 11:00 AM – 8:00 PM (Sun closed)</span>
            </div>

            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-brass-500 flex-shrink-0" />
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="inline-flex min-h-6 items-center py-1 hover:text-white transition-colors"
              >
                Call {siteConfig.phoneDisplay}
              </a>
            </div>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-whatsapp text-white text-xs font-semibold hover:opacity-95 transition-opacity"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp {siteConfig.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-steel-400 gap-4 text-center sm:text-start">
          <p>© {currentYear} Pakistan Iron Safe Works. {t('rights')}</p>
          <p className="text-steel-400">{t('disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
