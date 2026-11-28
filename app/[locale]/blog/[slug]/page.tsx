import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { getBlogPosts, getBlogPost } from '@/lib/blog';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/routing';
import { Clock, Calendar, ArrowLeft, MessageSquare, ShieldCheck } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function generateStaticParams() {
  const posts = getBlogPosts();
  const params: Array<{ locale: string; slug: string }> = [];

  for (const locale of routing.locales) {
    for (const post of posts) {
      params.push({ locale, slug: post.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) return {};

  return {
    title: `${post.title} | Pakistan Iron Safe Works`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }

  const isUrdu = locale === 'ur';
  const title = isUrdu && post.title_ur ? post.title_ur : post.title;

  return (
    <article className="py-8 sm:py-16 max-w-3xl mx-auto px-4 sm:px-6 w-full space-y-8">
      <Breadcrumbs
        items={[
          { label: isUrdu ? 'مضامین' : 'Articles', href: '/blog' },
          { label: title },
        ]}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-steel-600 hover:text-steel-900 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
        <span>Back to All Guides</span>
      </Link>

      <header className="space-y-4">
        <div className="flex items-center gap-3 text-xs text-steel-600 font-medium">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brass-600" aria-hidden="true" />
            {post.readingTime}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-brass-600" aria-hidden="true" />
            {post.date}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-steel-900 tracking-tight leading-tight">
          {title}
        </h1>

        <p className="text-base sm:text-lg text-steel-600 leading-relaxed font-medium">
          {isUrdu && post.excerpt_ur ? post.excerpt_ur : post.excerpt}
        </p>
      </header>

      {/* Article Content */}
      <div className="pt-6 border-t border-steel-200 text-steel-800 text-base leading-relaxed space-y-5">
        {post.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Workshop consultation CTA at end of article */}
      <div className="mt-12 p-8 bg-steel-50 text-steel-900 rounded-lg border border-steel-100 text-center space-y-4">
        <div aria-hidden="true" className="w-10 h-10 rounded-full bg-white border border-brass-500/50 text-brass-600 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <h2 className="text-xl sm:text-2xl font-display font-bold text-steel-900">
          Have Questions About Sizing or Steel Thickness?
        </h2>
        <p className="text-sm text-steel-700 max-w-md mx-auto">
          Speak directly with our Karachi workshop masters for transparent, professional advice.
        </p>
        <div className="pt-2 flex justify-center">
          <a
            href={getWhatsAppUrl(`Assalam o Alaikum, I read your article "${post.title}" and have a question.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-whatsapp text-white font-semibold text-xs shadow hover:opacity-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Consult on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
