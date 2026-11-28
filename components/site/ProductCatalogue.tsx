'use client';

import React, { useState, useMemo } from 'react';
import Fuse from 'fuse.js';
import type { Product, Category } from '@/lib/schema';
import { ProductCard } from '@/components/site/ProductCard';
import { useTranslations, useLocale } from 'next-intl';
import { Search, X, MessageSquare, SlidersHorizontal } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';

interface ProductCatalogueProps {
  products: Product[];
  categories: Category[];
}

export function ProductCatalogue({ products, categories }: ProductCatalogueProps) {
  const t = useTranslations('products');
  const locale = useLocale();
  const isUrdu = locale === 'ur';

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const tags = [
    { id: 'all', label: 'All Types' },
    { id: 'custom-size', label: 'Custom Size' },
    { id: 'fire-resistant', label: 'Fire-Resistant' },
    { id: 'burglary-resistant', label: 'Burglary-Resistant' },
    { id: 'heavy-duty', label: 'Heavy-Duty' },
    { id: 'digital-lock', label: 'Digital Lock' },
    { id: 'bulk-orders', label: 'Bulk Orders' },
  ];

  // Configure Fuse.js search
  const fuse = useMemo(() => {
    return new Fuse(products, {
      keys: ['name', 'name_ur', 'short', 'short_ur', 'tags', 'category'],
      threshold: 0.35,
    });
  }, [products]);

  // Filter products based on search, category, and tag
  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchQuery.trim().length > 0) {
      result = fuse.search(searchQuery).map((r) => r.item);
    }

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedTag !== 'all') {
      result = result.filter((p) => p.tags.includes(selectedTag));
    }

    return result;
  }, [products, searchQuery, selectedCategory, selectedTag, fuse]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="bg-white border border-steel-200 rounded-lg p-4 sm:p-6 shadow-sm space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-600 rtl:left-auto rtl:right-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full ps-11 pe-10 py-3 rounded border border-steel-300 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-brass-500 rtl:ps-4 rtl:pe-11"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-600 hover:text-steel-600 rtl:right-auto rtl:left-3"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Chips */}
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-steel-700">
            <SlidersHorizontal className="w-3.5 h-3.5 text-brass-500" />
            <span>Category Filter</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-steel-900 text-white shadow'
                  : 'bg-steel-100 text-steel-700 hover:bg-steel-200'
              }`}
            >
              {t('filterAll')}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat.slug
                    ? 'bg-steel-900 text-white shadow'
                    : 'bg-steel-100 text-steel-700 hover:bg-steel-200'
                }`}
              >
                {isUrdu && cat.name_ur ? cat.name_ur : cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tag Filters */}
        <div className="pt-2 border-t border-steel-100 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => setSelectedTag(tag.id)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                selectedTag === tag.id
                  ? 'bg-signal-600 text-white'
                  : 'bg-paper text-steel-600 hover:bg-steel-100 border border-steel-200'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Product Grid */}
      <div className="flex items-center justify-between text-xs text-steel-600">
        <span>
          Showing <strong>{filteredProducts.length}</strong> products
        </span>
        {(selectedCategory !== 'all' || selectedTag !== 'all' || searchQuery) && (
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedTag('all');
              setSearchQuery('');
            }}
            className="text-signal-600 hover:underline font-semibold"
          >
            Clear all filters
          </button>
        )}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} headingLevel="h2" />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-steel-200 rounded-lg p-10 text-center shadow-card space-y-4">
          <div className="w-12 h-12 rounded-full bg-steel-100 text-steel-600 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-display font-bold text-steel-900">
            {t('noProductsFound')}
          </h3>
          <p className="text-sm text-steel-600 max-w-md mx-auto">
            {t('customInquiryPrompt')}
          </p>
          <a
            href={getWhatsAppUrl(
              `Assalam o Alaikum, I am looking for a safe/product: "${searchQuery}". Please let me know what you have available or can build.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded bg-whatsapp text-white font-semibold text-xs shadow hover:opacity-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Inquire on WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );
}
