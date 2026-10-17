import categoriesData from '@/content/categories.json';
import productsData from '@/content/products.json';
import { CategorySchema, ProductSchema, type Category, type Product } from './schema';

const categories: Category[] = categoriesData.map((c) => CategorySchema.parse(c));
const products: Product[] = productsData.map((p) => ProductSchema.parse(p));

export function getCategories(): Category[] {
  return [...categories].sort((a, b) => a.order - b.order);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProducts(): Product[] {
  return products.filter((p) => p.status === 'published');
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug && p.status === 'published');
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug && p.status === 'published');
}

export function getFeaturedProducts(limit = 4): Product[] {
  const featured = products.filter((p) => p.featured && p.status === 'published');
  return (featured.length > 0 ? featured : products.slice(0, limit)).slice(0, limit);
}

export function getRelatedProducts(currentSlug: string, category: string, limit = 3): Product[] {
  return products
    .filter((p) => p.category === category && p.slug !== currentSlug && p.status === 'published')
    .slice(0, limit);
}
