'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Link, usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { LangSwitch } from './LangSwitch';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import siteConfig from '@/content/site.json';

export function Header() {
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

  // Close mobile drawer upon route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/products', label: t('products') },
    { href: '/custom-safes', label: t('customSafes') },
    { href: '/about', label: t('about') },
    { href: '/gallery', label: t('gallery') },
    { href: '/faq', label: t('faq') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-steel-950/95 backdrop-blur-md shadow-lg py-2.5 border-b border-steel-800'
          : 'bg-steel-950/80 backdrop-blur-sm py-4 border-b border-steel-800/40'
      }`}
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group focus:outline-none">
          <div className="relative w-8 h-8 sm:w-9 sm:h-9">
            <Image
              src="/brand/icon.svg"
              alt="Pakistan Iron Safe Works Dial Icon"
              fill
              className="object-contain group-hover:rotate-12 transition-transform duration-300"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-[0.25em] text-brass-500 uppercase leading-none">
              PAKISTAN
            </span>
            <span className="text-base sm:text-lg font-display font-bold tracking-tight text-white leading-tight">
              IRON SAFE WORKS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brass-300 ${
                  isActive ? 'text-brass-300 font-semibold border-b-2 border-brass-500 pb-0.5' : 'text-steel-100'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <LangSwitch />

          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="hidden xl:flex items-center gap-1.5 text-xs text-steel-300 hover:text-white px-2 py-1 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-brass-500" />
            <span>0333 3814911</span>
          </a>

          <Link
            href="/quote"
            className="inline-flex items-center justify-center px-4 py-2 rounded text-xs font-bold uppercase tracking-wider bg-signal-600 text-white hover:bg-signal-700 shadow-md transition-all active:scale-[0.98]"
          >
            {t('getQuote')}
          </Link>
        </div>

        {/* Mobile Hamburger & Lang Switch */}
        <div className="flex items-center gap-2 lg:hidden">
          <LangSwitch />

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded text-steel-100 hover:text-white hover:bg-steel-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brass-500"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-steel-950/98 backdrop-blur-xl z-40 border-t border-steel-800 flex flex-col justify-between p-6 overflow-y-auto animate-fade-up">
          <nav className="flex flex-col space-y-4 pt-2" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xl font-display font-bold py-2 border-b border-steel-800/80 transition-colors ${
                    isActive ? 'text-brass-300 ps-2' : 'text-steel-100 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 space-y-3">
            <Link
              href="/quote"
              className="w-full flex items-center justify-center py-3.5 rounded text-sm font-bold uppercase tracking-wider bg-signal-600 text-white hover:bg-signal-700 shadow-md"
            >
              {t('getQuote')}
            </Link>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded bg-whatsapp text-white text-sm font-semibold shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center justify-center gap-2 py-3 rounded bg-steel-800 text-white text-sm font-semibold border border-steel-700"
              >
                <Phone className="w-4 h-4 text-brass-300" />
                <span>Call Shop</span>
              </a>
            </div>

            <p className="text-center text-xs text-steel-400 pt-2">
              Furniture Market, Panjrapur Road, Aram Bagh, Karachi
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
