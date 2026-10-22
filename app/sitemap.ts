import { MetadataRoute } from 'next';
import { getProducts, getCategories } from '@/lib/products';
import { getBlogPosts } from '@/lib/blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pakistanironsafeworks.com';
  const products = await getProducts();
  const categories = await getCategories();
  const blogPosts = getBlogPosts();

  const staticRoutes = [
    '',
    '/products',
    '/custom-safes',
    '/quote',
    '/about',
    '/gallery',
    '/faq',
    '/contact',
    '/blog',
    '/privacy',
    '/terms',
  ];

  const sitemapItems: MetadataRoute.Sitemap = [];

  // Static routes for both EN (default) and UR (/ur)
  for (const route of staticRoutes) {
    sitemapItems.push({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === '' ? 'daily' : 'weekly',
      priority: route === '' ? 1.0 : 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}${route}`,
          ur: `${baseUrl}/ur${route}`,
          'x-default': `${baseUrl}${route}`,
        },
      },
    });

    sitemapItems.push({
      url: `${baseUrl}/ur${route}`,
      lastModified: new Date(),
      changeFrequency: route === '' ? 'daily' : 'weekly',
      priority: route === '' ? 0.9 : 0.7,
    });
  }

  // Category pages
  for (const cat of categories) {
    sitemapItems.push({
      url: `${baseUrl}/products/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/products/${cat.slug}`,
          ur: `${baseUrl}/ur/products/${cat.slug}`,
          'x-default': `${baseUrl}/products/${cat.slug}`,
        },
      },
    });

    sitemapItems.push({
      url: `${baseUrl}/ur/products/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  // Product pages
  for (const prod of products) {
    sitemapItems.push({
      url: `${baseUrl}/products/${prod.category}/${prod.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
      alternates: {
        languages: {
          en: `${baseUrl}/products/${prod.category}/${prod.slug}`,
          ur: `${baseUrl}/ur/products/${prod.category}/${prod.slug}`,
          'x-default': `${baseUrl}/products/${prod.category}/${prod.slug}`,
        },
      },
    });

    sitemapItems.push({
      url: `${baseUrl}/ur/products/${prod.category}/${prod.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.75,
    });
  }

  // Blog posts
  for (const post of blogPosts) {
    sitemapItems.push({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: {
          en: `${baseUrl}/blog/${post.slug}`,
          ur: `${baseUrl}/ur/blog/${post.slug}`,
          'x-default': `${baseUrl}/blog/${post.slug}`,
        },
      },
    });
  }

  return sitemapItems;
}
