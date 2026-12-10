import React from 'react';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getCategories, getFeaturedProducts, getProducts } from '@/lib/products';
import { getClientLogos } from '@/lib/clients';
import { getProductWhatsAppUrl, getWhatsAppUrl } from '@/lib/whatsapp';
import { TrustStrip } from '@/components/site/TrustStrip';
import { ClientLogoStrip } from '@/components/site/ClientLogoStrip';
import { SectionHeading } from '@/components/site/SectionHeading';
import { ProductCard } from '@/components/site/ProductCard';
import { MapEmbed } from '@/components/site/MapEmbed';
import { HeroPicker, type HeroPickerItem, type HeroTheme } from '@/components/site/hero/HeroPicker';
import faqData from '@/content/faq.json';
import siteConfig from '@/content/site.json';
import heroThemes from '@/content/hero-themes.json';
import heroPickerConfig from '@/content/hero-picker.json';
import type { Category, Product } from '@/lib/schema';
import {
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Ruler,
  Clock,
  Home as HomeIcon,
  Store,
  Building2,
  GraduationCap,
  ChevronDown,
} from 'lucide-react';

const HERO_MAX_ITEMS = 12;

/** Transparent product image for the hero, if one exists (content/hero-picker.json `cutouts`). */
function cutoutFor(slug: string): string | undefined {
  return (heroPickerConfig.cutouts as Record<string, string>)[slug];
}

/**
 * Products for the home page hero: ones with a real photo (featured first), up to 12.
 * Products listed in content/hero-picker.json `excludeProducts` are left out, and the
 * `middleCategory` (if set) is added as one slide in the middle, linking to its category page.
 * Falls back to all products (placeholder drawings) if fewer than 3 have photos.
 */
function buildHeroItems(products: Product[], categories: Category[], isUrdu: boolean): HeroPickerItem[] {
  const excluded = new Set<string>(heroPickerConfig.excludeProducts);
  const hasPhoto = (p: Product) => Boolean(p.images[0]) && !p.images[0].src.startsWith('/placeholders/');
  // Products from the middle category are represented by its single category slide.
  const candidates = products.filter((p) => !excluded.has(p.slug) && p.category !== heroPickerConfig.middleCategory);
  const withPhoto = candidates.filter(hasPhoto);
  const pool = withPhoto.length >= 3 ? withPhoto : candidates;
  const ordered = [...pool.filter((p) => p.featured), ...pool.filter((p) => !p.featured)].slice(0, HERO_MAX_ITEMS - 1);

  const items = ordered.map((p): HeroPickerItem => {
    const cat = categories.find((c) => c.slug === p.category);
    const href = `/products/${p.category}/${p.slug}`;
    const image = p.images[0] ?? { src: '/placeholders/safe-placeholder.svg', alt: p.name };
    return {
      slug: p.slug,
      href,
      name: isUrdu && p.name_ur ? p.name_ur : p.name,
      category: (isUrdu && cat?.name_ur ? cat.name_ur : cat?.name) ?? '',
      short: isUrdu && p.short_ur ? p.short_ur : p.short,
      features: isUrdu && p.features_ur?.length ? p.features_ur : p.features,
      image: { src: image.src, alt: isUrdu && image.alt_ur ? image.alt_ur : image.alt },
      cutout: cutoutFor(p.slug),
      featured: p.featured,
      whatsappUrl: getProductWhatsAppUrl(p.name, `${siteConfig.url}${href}`),
    };
  });

  const middle = categories.find((c) => c.slug === heroPickerConfig.middleCategory);
  if (middle?.image) {
    const href = `/products/${middle.slug}`;
    const name = isUrdu && middle.name_ur ? middle.name_ur : middle.name;
    items.splice(Math.floor(items.length / 2), 0, {
      slug: `category-${middle.slug}`,
      href,
      name,
      category: name,
      short: isUrdu && middle.intro_ur ? middle.intro_ur : middle.intro,
      features: [],
      image: { src: middle.image, alt: name },
      cutout: cutoutFor(middle.slug),
      featured: false,
      whatsappUrl: getProductWhatsAppUrl(middle.name, `${siteConfig.url}${href}`),
    });
  }
  return items;
}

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
  const clientLogos = await getClientLogos();
  const heroItems = buildHeroItems(await getProducts(), categories, isUrdu);
  const previewFaqs = faqData.slice(0, 5);

  return (
    <div className="flex flex-col">
      {/* 1. HERO: product picker (components/site/hero). Each product re-themes the hero. */}
      <HeroPicker
        items={heroItems}
        themes={heroThemes as HeroTheme[]}
        title={tHero('title')}
        phoneTel={siteConfig.phoneTel}
      />

      {/* 2. TRUST STRIP */}
      <div className="mt-8 sm:mt-10 mb-12 sm:mb-16">
        <TrustStrip />
      </div>

      {/* 2b. CLIENT LOGO STRIP (managed in /studio → Client logos; hidden when empty) */}
      <ClientLogoStrip logos={clientLogos} locale={locale} />

      {/* 3. CATEGORIES SECTION */}
      <section className="py-12 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full">
        <SectionHeading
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
                <div className="relative aspect-[4/3] w-full bg-steel-50 overflow-hidden border-b border-steel-100">
                  <Image
                    src={cat.image || '/placeholders/safe-placeholder.svg'}
                    alt=""
                    fill
                    className="object-cover motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-500"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>

                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-xl font-display font-bold text-steel-900 group-hover:text-steel-700 transition-colors mb-1">
                      {catName}
                    </h3>
                    <p className="text-xs sm:text-sm text-steel-600 line-clamp-2">
                      {catIntro}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs font-bold text-signal-600 group-hover:text-signal-700">
                    <span>{t('exploreProducts')}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. CUSTOM-MADE SECTION (light tinted section with 4 steps) */}
      <section className="bg-steel-50 text-steel-900 py-16 sm:py-24 border-y border-steel-100">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <SectionHeading
            title={t('customTitle')}
            lede={t('customSubtitle')}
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
                className="relative bg-white border border-steel-100 p-6 rounded-md shadow-card flex flex-col justify-between"
              >
                <div>
                  <span aria-hidden="true" className="text-3xl font-display font-extrabold text-brass-600 block mb-3">
                    {step.num}
                  </span>
                  <h3 className="text-lg font-display font-bold text-steel-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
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
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS SECTION */}
      <section className="py-16 sm:py-24 max-w-container mx-auto px-4 sm:px-6 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12">
          <SectionHeading
            title={t('featuredTitle')}
            className="mb-0 sm:mb-0"
          />
          <Link
            href="/products"
            className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-signal-600 hover:text-signal-700"
          >
            <span>{t('viewAllCatalogue')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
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
            title={t('whyTitle')}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            <div className="bg-white p-8 rounded-lg shadow-card border border-steel-200">
              <h3 className="flex items-center gap-3 text-xl font-display font-bold text-steel-900 mb-2">
                <ShieldCheck className="w-6 h-6 shrink-0 text-brass-600" aria-hidden="true" strokeWidth={2.2} />
                {t('why1Title')}
              </h3>
              <p className="text-sm text-steel-600 leading-relaxed">
                {t('why1Desc')}
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-card border border-steel-200">
              <h3 className="flex items-center gap-3 text-xl font-display font-bold text-steel-900 mb-2">
                <Ruler className="w-6 h-6 shrink-0 text-brass-600" aria-hidden="true" strokeWidth={2.2} />
                {t('why2Title')}
              </h3>
              <p className="text-sm text-steel-600 leading-relaxed">
                {t('why2Desc')}
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-card border border-steel-200">
              <h3 className="flex items-center gap-3 text-xl font-display font-bold text-steel-900 mb-2">
                <Clock className="w-6 h-6 shrink-0 text-brass-600" aria-hidden="true" strokeWidth={2.2} />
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
                <div className="w-12 h-12 rounded-full bg-steel-50 border border-steel-100 flex items-center justify-center text-steel-800 mb-4" aria-hidden="true">
                  <Icon className="w-6 h-6 text-brass-600" />
                </div>
                <h3 className="text-lg font-display font-bold text-steel-900 mb-1.5">
                  {client.title}
                </h3>
                <p className="text-xs sm:text-sm text-steel-600">{client.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. FAQ PREVIEW & VISIT US SECTION */}
      <section className="py-16 sm:py-24 max-w-container mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* FAQ (7 cols) */}
          <div className="lg:col-span-7">
            <SectionHeading
              title={t('faqTitle')}
            />

            <div className="space-y-3">
              {previewFaqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-white border border-steel-200 rounded p-4 text-start [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex min-h-11 items-center justify-between gap-3 font-display font-bold text-base sm:text-lg text-steel-900 cursor-pointer select-none rounded focus-visible:outline-2">
                    <span>{isUrdu && faq.q_ur ? faq.q_ur : faq.q}</span>
                    <ChevronDown className="w-5 h-5 shrink-0 text-steel-600 group-open:rotate-180 motion-safe:transition-transform duration-200" aria-hidden="true" />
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
                <span>{t('viewAllFaqs')}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Visit Us Map & Showroom (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <SectionHeading
                title={t('visitTitle')}
              />
              <p className="text-xs sm:text-sm text-steel-600 mb-4 leading-relaxed">
                {t('visitDesc')}
              </p>
            </div>

            <MapEmbed />
          </div>
        </div>
      </section>

      {/* 10. CTA BAND */}
      {/* Brand highlight (gold) band with dark brand text; follows the Designer colours. */}
      <section className="bg-brass-500 text-steel-950 py-12 sm:py-16 border-t border-brass-600">
        <div className="max-w-container mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold uppercase tracking-tight text-steel-950">
            {t('ctaBandTitle')}
          </h2>

          <p className="text-base sm:text-lg text-steel-950 max-w-2xl mx-auto">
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
