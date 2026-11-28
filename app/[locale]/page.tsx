import React from 'react';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getCategories, getFeaturedProducts, getGallery } from '@/lib/products';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getSiteSettings } from '@/lib/settings';
import { TrustStrip } from '@/components/site/TrustStrip';
import { SectionHeading } from '@/components/site/SectionHeading';
import { ProductCard } from '@/components/site/ProductCard';
import { ReviewBadge } from '@/components/site/ReviewBadge';
import { MapEmbed } from '@/components/site/MapEmbed';
import faqData from '@/content/faq.json';
import siteConfig from '@/content/site.json';
import {
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Ruler,
  Clock,
  Sparkles,
  Home as HomeIcon,
  Store,
  Building2,
  GraduationCap,
  ChevronDown,
} from 'lucide-react';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const tHero = await getTranslations('hero');
  const isUrdu = locale === 'ur';

  const categories = await getCategories();
  const featuredProducts = await getFeaturedProducts(4);
  const galleryData = await getGallery();
  const siteSettings = await getSiteSettings();
  const previewFaqs = faqData.slice(0, 5);
  const galleryStrip = galleryData.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION (Dark Brushed Steel) */}
      <section className="relative bg-brushed-steel text-white -mt-14 sm:-mt-[72px] pt-[76px] sm:pt-[104px] pb-24 sm:pb-32 overflow-hidden border-b border-steel-800">
        {/* Subtle Dial Watermark Background */}
        <div className="absolute -right-24 -top-24 w-96 h-96 opacity-5 pointer-events-none animate-dial-spin">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="none" className="stroke-brass-500" strokeWidth="2" strokeDasharray="4 2" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="1" />
          </svg>
        </div>

        <div className="max-w-container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Hero Text (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-steel-900/90 border border-brass-500/40 text-brass-300 text-xs font-bold tracking-[0.2em] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-brass-500" />
                <span>{tHero('eyebrow')}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white uppercase leading-[1.05]">
                {tHero('title')}
              </h1>

              <p className="text-base sm:text-xl text-steel-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {tHero('subtitle')}
              </p>

              {/* Hero CTA Stack */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/quote"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded text-base font-bold uppercase tracking-wider bg-signal-600 text-white hover:bg-signal-700 shadow-elevated transition-all active:scale-[0.98]"
                >
                  {tHero('requestQuote')}
                </Link>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded text-base font-semibold bg-whatsapp text-white hover:opacity-95 shadow-md transition-opacity"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>{tHero('whatsappChat')}</span>
                </a>
              </div>

              {/* Review Badge Under CTAs */}
              <div className="pt-2 flex justify-center lg:justify-start">
                <ReviewBadge />
              </div>
            </div>

            {/* Right Hero Visual (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border-2 border-steel-700/80 shadow-2xl bg-steel-900 group">
                <Image
                  src={siteSettings.heroImage}
                  alt="Pakistan Iron Safe Works Showroom Display Karachi"
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-steel-950 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 right-3 text-center bg-steel-950/80 backdrop-blur-sm p-2 rounded border border-steel-800">
                  <span className="text-xs font-semibold text-brass-300 uppercase tracking-wider">
                    Karachi Workshop & Showroom
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP (Overlapping Hero) */}
      <div className="-mt-8 sm:-mt-10 mb-12 sm:mb-16">
        <TrustStrip />
      </div>

      {/* 3. CATEGORIES SECTION */}
      <section className="py-12 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full">
        <SectionHeading
          eyebrow={t('categoriesEyebrow')}
          title={t('categoriesTitle')}
          align="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {categories.map((cat) => {
            const catName = isUrdu && cat.name_ur ? cat.name_ur : cat.name;
            const catIntro = isUrdu && cat.intro_ur ? cat.intro_ur : cat.intro;

            return (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="group relative bg-white border border-steel-200 rounded-lg overflow-hidden shadow-card hover:shadow-elevated hover:border-steel-400 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full bg-steel-950 overflow-hidden">
                  <Image
                    src={cat.image || '/placeholders/safe-placeholder.svg'}
                    alt={catName}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-steel-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-base sm:text-xl font-display font-bold text-white group-hover:text-brass-300 transition-colors">
                      {catName}
                    </h3>
                  </div>
                </div>

                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-steel-600 line-clamp-2">
                    {catIntro}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-xs font-bold text-signal-600 group-hover:text-signal-700">
                    <span>Explore Products</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. CUSTOM-MADE SECTION (Dark Section with 4 Steps) */}
      <section className="bg-steel-950 text-white py-16 sm:py-24 border-y border-steel-800">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="MADE-TO-MEASURE WORKSHOP"
            title={t('customTitle')}
            lede={t('customSubtitle')}
            dark
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {[
              { title: t('step1'), desc: t('step1Desc'), num: '01' },
              { title: t('step2'), desc: t('step2Desc'), num: '02' },
              { title: t('step3'), desc: t('step3Desc'), num: '03' },
              { title: t('step4'), desc: t('step4Desc'), num: '04' },
            ].map((step, idx) => (
              <div
                key={idx}
                className="relative bg-steel-900 border border-steel-800 p-6 rounded-md shadow-card flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-display font-extrabold text-brass-500/40 block mb-3">
                    {step.num}
                  </span>
                  <h4 className="text-lg font-display font-bold text-white mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-steel-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/custom-safes"
              className="inline-flex items-center gap-2 px-8 py-4 rounded bg-signal-600 hover:bg-signal-700 text-white font-bold text-sm uppercase tracking-wider shadow-elevated transition-colors"
            >
              <span>{t('customCta')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS SECTION */}
      <section className="py-16 sm:py-24 max-w-container mx-auto px-4 sm:px-6 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12">
          <SectionHeading
            eyebrow={t('featuredEyebrow')}
            title={t('featuredTitle')}
            className="mb-0 sm:mb-0"
          />
          <Link
            href="/products"
            className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-signal-600 hover:text-signal-700"
          >
            <span>View All Catalogue</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <ProductCard key={prod.slug} product={prod} />
          ))}
        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION (Light Gray Section) */}
      <section className="bg-steel-100 py-16 sm:py-24 border-y border-steel-200">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow={t('whyEyebrow')}
            title={t('whyTitle')}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            <div className="bg-white p-8 rounded-lg shadow-card border border-steel-200">
              <div className="w-12 h-12 rounded bg-steel-900 text-brass-300 flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-steel-900 mb-2">
                {t('why1Title')}
              </h3>
              <p className="text-sm text-steel-600 leading-relaxed">
                {t('why1Desc')}
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-card border border-steel-200">
              <div className="w-12 h-12 rounded bg-steel-900 text-brass-300 flex items-center justify-center mb-5">
                <Ruler className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-steel-900 mb-2">
                {t('why2Title')}
              </h3>
              <p className="text-sm text-steel-600 leading-relaxed">
                {t('why2Desc')}
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-card border border-steel-200">
              <div className="w-12 h-12 rounded bg-steel-900 text-brass-300 flex items-center justify-center mb-5">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-steel-900 mb-2">
                {t('why3Title')}
              </h3>
              <p className="text-sm text-steel-600 leading-relaxed">
                {t('why3Desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHO WE SERVE SECTION */}
      <section className="py-16 sm:py-20 max-w-container mx-auto px-4 sm:px-6 w-full">
        <SectionHeading
          eyebrow="APPLICATIONS & CLIENTS"
          title={t('serveTitle')}
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: HomeIcon, title: t('serveHomes'), desc: t('serveHomesDesc') },
            { icon: Store, title: t('serveShops'), desc: t('serveShopsDesc') },
            { icon: Building2, title: t('serveOffices'), desc: t('serveOfficesDesc') },
            { icon: GraduationCap, title: t('serveInstitutions'), desc: t('serveInstitutionsDesc') },
          ].map((client, idx) => {
            const Icon = client.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded border border-steel-200 shadow-sm flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-steel-100 flex items-center justify-center text-steel-800 mb-4">
                  <Icon className="w-6 h-6 text-signal-600" />
                </div>
                <h4 className="text-lg font-display font-bold text-steel-900 mb-1.5">
                  {client.title}
                </h4>
                <p className="text-xs sm:text-sm text-steel-600">{client.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. WORKSHOP GALLERY STRIP */}
      <section className="bg-steel-950 py-16 text-white border-y border-steel-800">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
            <SectionHeading
              eyebrow={t('galleryEyebrow')}
              title={t('galleryTitle')}
              dark
              className="mb-0 sm:mb-0"
            />
            <Link
              href="/gallery"
              className="mt-4 sm:mt-0 text-sm font-bold text-brass-300 hover:text-white"
            >
              {t('galleryViewAll')} →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {galleryStrip.map((item) => (
              <div
                key={item.id}
                className="relative aspect-square rounded overflow-hidden bg-steel-900 border border-steel-800 group"
              >
                <Image
                  src={item.src}
                  alt={isUrdu && item.title_ur ? item.title_ur : item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, 16vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ PREVIEW & VISIT US SECTION */}
      <section className="py-16 sm:py-24 max-w-container mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* FAQ (7 cols) */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={t('faqEyebrow')}
              title={t('faqTitle')}
            />

            <div className="space-y-3">
              {previewFaqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-white border border-steel-200 rounded p-4 text-start [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex items-center justify-between font-display font-bold text-base sm:text-lg text-steel-900 cursor-pointer select-none">
                    <span>{isUrdu && faq.q_ur ? faq.q_ur : faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-steel-400 group-open:rotate-180 transition-transform duration-200" />
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm text-steel-600 leading-relaxed border-t border-steel-100 pt-3">
                    {isUrdu && faq.a_ur ? faq.a_ur : faq.a}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href="/faq"
                className="text-xs sm:text-sm font-bold text-signal-600 hover:text-signal-700 inline-flex items-center gap-1"
              >
                <span>View all frequently asked questions</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Visit Us Map & Showroom (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <SectionHeading
                eyebrow={t('visitEyebrow')}
                title={t('visitTitle')}
              />
              <p className="text-xs sm:text-sm text-steel-600 mb-4 leading-relaxed">
                Visit our physical showroom in Aram Bagh to inspect steel thickness, finish quality, and lock mechanisms before ordering.
              </p>
            </div>

            <MapEmbed />
          </div>
        </div>
      </section>

      {/* 10. CTA BAND */}
      <section className="bg-signal-600 text-white py-12 sm:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold uppercase tracking-tight">
            {t('ctaBandTitle')}
          </h2>

          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
            {t('ctaBandDesc')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="w-full sm:w-auto px-8 py-4 rounded bg-steel-950 text-white font-bold text-sm uppercase tracking-wider hover:bg-steel-900 shadow transition-colors"
            >
              {t('callWorkshop')}
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded bg-whatsapp text-white font-bold text-sm uppercase tracking-wider hover:opacity-95 shadow transition-opacity flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t('whatsappWorkshop')}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
