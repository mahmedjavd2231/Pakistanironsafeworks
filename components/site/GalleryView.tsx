'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { X, ZoomIn } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  title_ur?: string;
  category: string;
  src: string;
  caption: string;
}

interface GalleryViewProps {
  items: GalleryItem[];
}

export function GalleryView({ items }: GalleryViewProps) {
  const locale = useLocale();
  const isUrdu = locale === 'ur';

  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const tabs = [
    { id: 'all', label: 'All Photos' },
    { id: 'safes', label: 'Safes & Vaults' },
    { id: 'lockers', label: 'Lockers & Cabinets' },
    { id: 'workshop', label: 'Workshop Production' },
    { id: 'showroom', label: 'Showroom' },
  ];

  const filteredItems =
    activeTab === 'all'
      ? items
      : items.filter((item) => item.category === activeTab || (activeTab === 'safes' && item.category === 'workshop'));

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-steel-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
              activeTab === tab.id
                ? 'bg-steel-900 text-white shadow-sm'
                : 'bg-steel-100 text-steel-700 hover:bg-steel-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const title = isUrdu && item.title_ur ? item.title_ur : item.title;

          return (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer bg-white border border-steel-200 rounded-lg overflow-hidden shadow-card hover:shadow-elevated hover:border-steel-400 transition-all"
            >
              <div className="relative aspect-[4/3] w-full bg-steel-950 overflow-hidden">
                <Image
                  src={item.src}
                  alt={title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <div className="w-10 h-10 rounded-full bg-steel-900/80 flex items-center justify-center">
                    <ZoomIn className="w-5 h-5 text-brass-300" />
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-display font-bold text-base text-steel-900 group-hover:text-signal-700 transition-colors">
                  {title}
                </h3>
                <p className="mt-1 text-xs text-steel-500">
                  {item.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-steel-950 border border-steel-800 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-steel-900/80 hover:bg-steel-800 text-white flex items-center justify-center transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-black">
              <Image
                src={selectedItem.src}
                alt={selectedItem.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 80vw"
              />
            </div>

            <div className="p-6 bg-steel-900 text-white">
              <h3 className="text-xl font-display font-bold text-brass-300">
                {isUrdu && selectedItem.title_ur ? selectedItem.title_ur : selectedItem.title}
              </h3>
              <p className="mt-1 text-sm text-steel-300">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
