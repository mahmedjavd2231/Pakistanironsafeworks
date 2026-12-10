import siteConfig from '@/content/site.json';
import type { Product } from './schema';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pakistanironsafeworks.com';

export function getLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Store'],
    '@id': `${siteUrl}/#organization`,
    name: siteConfig.name,
    description: 'Manufacturer and shop of heavy-duty iron safes, fireproof almirahs, staff lockers and steel office furniture in Karachi, Pakistan.',
    url: siteUrl,
    telephone: [siteConfig.phoneTel, siteConfig.whatsappTel].filter(Boolean),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: siteConfig.phoneTel,
        contactType: 'customer service',
        areaServed: 'PK',
        availableLanguage: ['en', 'ur'],
      },
      {
        '@type': 'ContactPoint',
        telephone: siteConfig.whatsappTel,
        contactType: 'sales',
        areaServed: 'PK',
        availableLanguage: ['en', 'ur'],
      },
    ],
    logo: `${siteUrl}/brand/icon.svg`,
    image: `${siteUrl}/brand/og-default.svg`,
    priceRange: 'PKR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressCountry: siteConfig.address.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: siteConfig.hours.open || '11:00',
        closes: siteConfig.hours.close || '20:00',
      },
    ],
    sameAs: [siteConfig.social.facebook, siteConfig.social.googleListing].filter(Boolean),
    areaServed: {
      '@type': 'City',
      name: 'Karachi',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: siteConfig.rating.value.toString(),
      reviewCount: siteConfig.rating.count.toString(),
    },
  };
}

export function getProductJsonLd(product: Product, locale: string = 'en') {
  const isUrdu = locale === 'ur';
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: isUrdu && product.name_ur ? product.name_ur : product.name,
    description: isUrdu && product.description_ur ? product.description_ur : product.description || product.short,
    image: product.images[0]?.src ? `${siteUrl}${product.images[0].src}` : `${siteUrl}/placeholders/safe-placeholder.svg`,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: siteConfig.name,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'PKR',
      availability: 'https://schema.org/InStock',
      priceValidUntil: '2027-12-31',
      description: product.priceNote,
    },
  };
}

export function getFaqJsonLd(faqs: Array<{ q: string; a: string; q_ur?: string; a_ur?: string }>, locale: string = 'en') {
  const isUrdu = locale === 'ur';
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: isUrdu && f.q_ur ? f.q_ur : f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isUrdu && f.a_ur ? f.a_ur : f.a,
      },
    })),
  };
}
