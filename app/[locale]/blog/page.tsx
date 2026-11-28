import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { SectionHeading } from '@/components/site/SectionHeading';
import { getBlogPosts } from '@/lib/blog';
import { Link } from '@/i18n/routing';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Safe Buying Guides & Security Advice | Pakistan Iron Safe Works Karachi',
  description:
    'Expert guides and security advice on choosing home safes, fireproof almirahs, commercial lockers and lock mechanisms from Pakistan Iron Safe Works in Karachi.',
};

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isUrdu = locale === 'ur';
  const posts = getBlogPosts();

  return (
    <div className="py-8 sm:py-16 max-w-container mx-auto px-4 sm:px-6 w-full space-y-12">
      <Breadcrumbs items={[{ label: isUrdu ? 'مضامین' : 'Articles & Guides' }]} />

      <div>
        <SectionHeading
          as="h1"
          eyebrow="SECURITY KNOWLEDGE BASE"
          title={isUrdu ? 'سیکیورٹی گائیڈز اور مضامین' : 'Safe Buying Guides & Insights'}
          lede={
            isUrdu
              ? 'تجوریاں، فائر پروف الماریاں اور اسٹاف لاکرز خریدنے کے حوالے سے معلوماتی اور مفید گائیڈز۔'
              : 'Practical advice on sizing, steel gauges, fire resistance, and lock types from our Karachi workshop craftsmen.'
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post) => {
          const title = isUrdu && post.title_ur ? post.title_ur : post.title;
          const excerpt = isUrdu && post.excerpt_ur ? post.excerpt_ur : post.excerpt;

          return (
            <article
              key={post.slug}
              className="bg-white border border-steel-200 rounded-lg p-6 shadow-sm hover:shadow-card hover:border-steel-400 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-steel-600 mb-3">
                  <Clock className="w-3.5 h-3.5 text-brass-500" />
                  <span>{post.readingTime}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>

                <h2 className="text-xl font-display font-bold text-steel-900 hover:text-signal-700 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{title}</Link>
                </h2>

                <p className="mt-2.5 text-xs sm:text-sm text-steel-600 line-clamp-3 leading-relaxed">
                  {excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-steel-100 mt-6">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-signal-600 hover:text-signal-700"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
