'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Link, usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import siteConfig from '@/content/site.json';

export function Header({ logoSrc = '/brand/pisw-logo.png' }: { logoSrc?: string }) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  /** `short` is used in the desktop bar, where space is tight; the mobile menu shows `label`. */
  const navLinks: { href: string; label: string; short?: string }[] = [
    { href: '/', label: t('home') },
    { href: '/products', label: t('products') },
    { href: '/design', label: t('design') },
    { href: '/about', label: t('about') },
    { href: '/faq', label: t('faq') },
    { href: '/contact', label: t('contact') },
    { href: '/privacy', label: t('privacy'), short: t('privacyShort') },
    { href: '/terms', label: t('terms'), short: t('termsShort') },
  ];

  const isHome = pathname === '/';
  const isSolid = isScrolled || !isHome || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[92px] sm:h-[112px] lg:h-[72px] motion-safe:transition-[background-color,box-shadow,border-color] motion-safe:duration-300 ${
        isSolid
          ? 'bg-paper/95 backdrop-blur-md shadow-subtle border-b border-steel-100'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-container mx-auto h-14 sm:h-[72px] lg:h-full px-3 sm:px-6 flex items-center justify-between gap-2">
        <Link href="/" className="flex min-w-0 items-center gap-1.5 sm:gap-2 group focus:outline-none">
          <div className="relative h-7 w-7 sm:h-9 sm:w-9 shrink-0">
            <Image
              src={logoSrc}
              alt=""
              fill
              className="object-contain motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-300"
              priority
            />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="text-[11px] font-bold tracking-[0.14em] sm:tracking-[0.22em] text-brass-600 uppercase leading-none">
              PAKISTAN
            </span>
            <span className="truncate text-[13px] sm:text-lg font-display font-bold tracking-tight text-steel-900 leading-tight whitespace-nowrap">
              IRON SAFE WORKS
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-steel-900 border-b-2 pb-0.5 ${
                  isActive ? 'text-steel-900 font-semibold border-brass-500' : 'text-steel-700 border-transparent'
                }`}
              >
                {link.short ?? link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="hidden xl:flex items-center gap-1.5 min-h-11 text-sm font-medium text-steel-800 hover:text-steel-950 px-2 transition-colors"
          >
            <Phone className="w-4 h-4 text-brass-600" aria-hidden="true" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>

          <Link
            href="/quote"
            className="inline-flex items-center justify-center px-4 py-2 min-h-11 rounded text-xs font-bold uppercase tracking-wider bg-signal-600 text-white hover:bg-signal-700 shadow-md transition-all active:scale-[0.98]"
          >
            {t('getQuote')}
          </Link>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0 lg:hidden">          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded text-steel-800 hover:text-steel-950 hover:bg-steel-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass-500"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {/* Quick links for phones and tablets, so visitors reach the main pages without opening the menu. */}
      <nav aria-label="Quick Navigation" className="lg:hidden h-9 sm:h-10 border-t border-steel-100 overflow-x-auto [scrollbar-width:none]">
        <div className="flex h-full items-center gap-4 px-3 sm:px-6 whitespace-nowrap">
          {navLinks
            .filter((l) => l.href !== '/' && l.href !== '/privacy' && l.href !== '/terms')
            .map((link) => {
              const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-medium border-b-2 pb-0.5 ${
                    isActive ? 'text-steel-900 font-semibold border-brass-500' : 'text-steel-700 border-transparent'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
        </div>
      </nav>


      {/* The header's backdrop blur makes it the containing block for this fixed panel,
          so `bottom-0` would stop at the header's edge. An explicit height fills the screen. */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden fixed inset-x-0 top-[92px] sm:top-[112px] h-[calc(100dvh-92px)] sm:h-[calc(100dvh-112px)] z-40 flex flex-col bg-paper border-t border-steel-100 px-4 pt-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-12 items-center text-lg font-display font-bold border-b border-steel-100 transition-colors ${
                    isActive ? 'text-steel-950 ps-3 border-s-4 border-s-brass-500' : 'text-steel-700 hover:text-steel-950'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 space-y-3">
            <Link
              href="/quote"
              className="w-full flex min-h-12 items-center justify-center rounded text-sm font-bold uppercase tracking-wider bg-signal-600 text-white hover:bg-signal-700 shadow-md"
            >
              {t('getQuote')}
            </Link>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded bg-whatsapp text-white text-sm font-semibold shadow-sm"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex min-h-12 items-center justify-center gap-2 rounded bg-white text-steel-900 text-sm font-semibold border border-steel-300 hover:bg-steel-50"
              >
                <Phone className="w-4 h-4 text-brass-600" aria-hidden="true" />
                <span>{t('callShop')}</span>
              </a>
            </div>

            <p className="text-center text-xs text-steel-600 pt-2">
              Panjrapur Road, Aram Bagh (Furniture Market), Karachi, Pakistan
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
