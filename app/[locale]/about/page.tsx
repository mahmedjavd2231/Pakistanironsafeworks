import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Clock, MapPin, MessageSquare, Navigation, Phone, Star } from 'lucide-react';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Link } from '@/i18n/routing';
import siteConfig from '@/content/site.json';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getSiteSettings } from '@/lib/settings';
import { getCategories } from '@/lib/products';
import { getAbout, type AboutPhoto } from '@/lib/about';

const DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Pakistan+Iron+Safe+Works+Aram+Bagh+Karachi';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('about');
  return { title: t('metaTitle'), description: t('metaDescription') };
}

/** Small brass rule + uppercase label above a section heading. */
function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${
        dark ? 'text-brass-300' : 'text-brass-600'
      }`}
    >
      <span aria-hidden="true" className="h-0.5 w-7 bg-brass-500" />
      {children}
    </p>
  );
}

/** Workshop photos: the first is shown large, the rest fill a grid beside it. */
function WorkshopGrid({ photos, fallbackAlt }: { photos: AboutPhoto[]; fallbackAlt: string }) {
  return (
    <ul className="mt-6 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
      {photos.map((photo, index) => (
        <li
          key={photo.src}
          className={`relative overflow-hidden rounded-lg border border-steel-200 bg-steel-100 ${
            index === 0 ? 'col-span-2 row-span-2 aspect-[4/3] lg:aspect-auto' : 'aspect-[4/3]'
          }`}
        >
          <Image
            src={photo.src}
            alt={photo.caption ?? fallbackAlt}
            fill
            className="object-cover"
            sizes={index === 0 ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 1024px) 50vw, 25vw'}
          />
          {photo.caption && (
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-steel-950/80 to-transparent px-3 pb-2 pt-6 text-xs font-semibold text-white">
              {photo.caption}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, siteSettings, categories, about] = await Promise.all([
    getTranslations('about'),
    getSiteSettings(),
    getCategories(),
    getAbout(),
  ]);

  const rating = siteConfig.rating;
  const heroPhoto = about.heroPhoto ?? siteSettings.heroImage;
  const hasOwner = Boolean(about.ownerQuote);
  const steps = [
    { title: t('step1Title'), text: t('step1Text'), link: true },
    { title: t('step2Title'), text: t('step2Text'), link: false },
    { title: t('step3Title'), text: t('step3Text'), link: false },
    { title: t('step4Title'), text: t('step4Text'), link: false },
  ];

  return (
    <div className="w-full">
      {/* 1. Who we are */}
      <section className="max-w-container mx-auto w-full px-4 pt-8 pb-12 sm:px-6 sm:pt-16 sm:pb-20">
        <Breadcrumbs items={[{ label: t('breadcrumb') }]} />
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Eyebrow>
              {t('eyebrow')}
              {about.establishedYear ? ` · ${t('since', { year: about.establishedYear })}` : ''}
            </Eyebrow>
            <h1 className="mt-3 text-3xl font-display font-bold tracking-tight text-steel-900 sm:text-5xl">
              {t('title')}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-steel-700 sm:text-lg">{t('lede')}</p>
            <dl className="mt-6 grid max-w-sm grid-cols-2 gap-3">
              <div className="rounded-lg border border-steel-200 bg-white px-3 py-3 text-center">
                <dt className="sr-only">{t('factRatingTerm')}</dt>
                <dd className="text-xl font-display font-bold text-steel-900">
                  {t('factRating', { value: rating.value })}
                </dd>
                <dd className="text-xs text-steel-600">{t('factRatingLabel', { count: rating.count })}</dd>
              </div>
              <div className="rounded-lg border border-steel-200 bg-white px-3 py-3 text-center">
                <dt className="sr-only">{t('factHoursTerm')}</dt>
                <dd className="text-xl font-display font-bold text-steel-900">{t('factHours')}</dd>
                <dd className="text-xs text-steel-600">{t('factHoursLabel')}</dd>
              </div>
            </dl>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-steel-200 bg-steel-50 shadow-card lg:col-span-6">
            <Image
              src={heroPhoto}
              alt={about.heroAlt ?? t('heroAlt')}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* 2. How an order works */}
      <section className="bg-steel-950 text-steel-200">
        <div className="max-w-container mx-auto px-4 py-12 sm:px-6 sm:py-16">
          <Eyebrow dark>{t('howEyebrow')}</Eyebrow>
          <h2 className="mt-3 text-2xl font-display font-bold text-white sm:text-3xl">{t('howTitle')}</h2>
          <p className="mt-2 text-sm text-steel-300 sm:text-base">{t('howLede')}</p>
          <ol className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-lg border border-white/10 bg-white/5 p-4 lg:flex-col"
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass-500 font-display text-lg font-bold text-steel-950"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-steel-300">
                    {step.text}
                    {step.link && (
                      <>
                        {' '}
                        <Link
                          href="/design"
                          className="font-semibold text-brass-300 underline-offset-2 hover:underline"
                        >
                          {t('step1Link')}
                        </Link>
                        .
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="max-w-container mx-auto w-full space-y-14 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16">
        {/* 3. What we make — the categories on the website */}
        {categories.length > 0 && (
          <section>
            <Eyebrow>{t('makeEyebrow')}</Eyebrow>
            <h2 className="mt-3 text-2xl font-display font-bold text-steel-900 sm:text-3xl">{t('makeTitle')}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products/${category.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-steel-200 bg-white transition-colors hover:border-steel-400"
                  >
                    <div className="relative aspect-[4/3] bg-steel-50">
                      <Image
                        src={category.image || '/placeholders/safe-placeholder.svg'}
                        alt=""
                        fill
                        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-3">
                      <h3 className="font-display text-sm font-bold text-steel-900 sm:text-base">{category.name}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-steel-600">{category.intro}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-bold text-steel-800 group-hover:text-steel-950">
                        {t('makeLink')}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 4. Workshop photos — only when photos are added in the admin panel */}
        {about.workshopPhotos.length > 0 && (
          <section>
            <Eyebrow>{t('workshopEyebrow')}</Eyebrow>
            <h2 className="mt-3 text-2xl font-display font-bold text-steel-900 sm:text-3xl">{t('workshopTitle')}</h2>
            <WorkshopGrid photos={about.workshopPhotos} fallbackAlt={t('workshopAlt')} />
          </section>
        )}

        {/* 5. Owner's message (optional) + 6. Visit the showroom */}
        <div className={`grid grid-cols-1 gap-10 ${hasOwner ? 'lg:grid-cols-2' : ''}`}>
          {hasOwner && (
            <section>
              <Eyebrow>{t('ownerEyebrow')}</Eyebrow>
              <figure className="mt-4 flex gap-4 rounded-lg bg-steel-100 p-5 sm:p-6">
                {about.ownerPhoto && (
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-brass-500 sm:h-20 sm:w-20">
                    <Image src={about.ownerPhoto} alt={about.ownerName ?? ''} fill className="object-cover" sizes="80px" />
                  </div>
                )}
                <div>
                  <blockquote className="font-display text-base font-semibold leading-relaxed text-steel-900 sm:text-lg">
                    &ldquo;{about.ownerQuote}&rdquo;
                  </blockquote>
                  {about.ownerName && (
                    <figcaption className="mt-3 text-sm text-steel-600">
                      <span className="font-semibold text-steel-800">{about.ownerName}</span>
                      {about.ownerRole ? `, ${about.ownerRole}` : ''} — {siteConfig.name}
                    </figcaption>
                  )}
                </div>
              </figure>
            </section>
          )}

          <section>
            <Eyebrow>{t('visitEyebrow')}</Eyebrow>
            <div className={`mt-4 overflow-hidden rounded-lg border border-steel-200 bg-white shadow-card ${hasOwner ? '' : 'lg:grid lg:grid-cols-2 lg:items-center'}`}>
              <ul className="divide-y divide-steel-100 px-5 text-sm text-steel-700">
                <li className="flex gap-3 py-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brass-600" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-steel-900">{siteConfig.address.line1}</span>
                    {siteConfig.address.line2}, {siteConfig.address.city}
                  </span>
                </li>
                <li className="flex gap-3 py-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brass-600" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-steel-900">
                      {t('factHours')}, {t('factHoursLabel')}
                    </span>
                    {t('visitClosed')}
                  </span>
                </li>
                <li className="flex gap-3 py-3.5">
                  <Star className="mt-0.5 h-5 w-5 shrink-0 text-brass-600" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-steel-900">{t('visitRating', { value: rating.value })}</span>
                    {' · '}
                    {t('visitReviews', { count: rating.count })}
                  </span>
                </li>
              </ul>
              <div className={`grid grid-cols-1 gap-2 p-5 pt-2 sm:grid-cols-2 ${hasOwner ? '' : 'lg:pt-5'}`}>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-whatsapp px-4 text-sm font-semibold text-white hover:opacity-95"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  {t('visitWhatsapp', { number: siteConfig.whatsappDisplay })}
                </a>
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-steel-300 bg-white px-4 text-sm font-semibold text-steel-900 hover:bg-steel-50"
                >
                  <Phone className="h-4 w-4 text-brass-600" aria-hidden="true" />
                  {t('visitCall', { number: siteConfig.phoneDisplay })}
                </a>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-steel-900 px-4 text-sm font-semibold text-white hover:bg-steel-800 sm:col-span-2"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  {t('visitDirections')}
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* 7. Next step */}
        <section className="rounded-lg bg-steel-900 p-6 text-steel-200 sm:p-10">
          <h2 className="text-2xl font-display font-bold text-white sm:text-3xl">{t('ctaTitle')}</h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base">{t('ctaText')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/design"
              className="inline-flex min-h-12 items-center gap-2 rounded bg-brass-500 px-5 text-sm font-bold text-steel-950 hover:bg-brass-300"
            >
              {t('ctaDesign')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/quote"
              className="inline-flex min-h-12 items-center rounded bg-signal-600 px-5 text-sm font-bold text-white hover:bg-signal-700"
            >
              {t('ctaQuote')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
