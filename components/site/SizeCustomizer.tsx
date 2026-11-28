'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { getCustomSafeWhatsAppUrl } from '@/lib/whatsapp';
import { MessageSquare, ArrowRight, Shield, Sliders } from 'lucide-react';
import { useRouter } from '@/i18n/routing';

interface SizeCustomizerProps {
  initialType?: string;
}

export function SizeCustomizer({ initialType = 'Heavy-Duty Safe' }: SizeCustomizerProps) {
  const t = useTranslations('customSafes');
  const router = useRouter();

  const [itemType, setItemType] = useState(initialType);
  const [unit, setUnit] = useState<'in' | 'cm'>('in');
  const [height, setHeight] = useState<number>(36);
  const [width, setWidth] = useState<number>(24);
  const [depth, setDepth] = useState<number>(18);
  const [shelves, setShelves] = useState<number>(2);
  const [lockType, setLockType] = useState<string>('Digital Electronic Keypad');
  const [color, setColor] = useState<{ name: string; hex: string }>({
    name: 'Industrial Charcoal',
    hex: '#1B1F23',
  });

  const colors = [
    { name: t('finishCharcoal'), hex: '#1B1F23' },
    { name: t('finishGrey'), hex: '#4A545E' },
    { name: t('finishCream'), hex: '#EAE6DF' },
    { name: t('finishNavy'), hex: '#1B2A4A' },
    { name: t('finishBlack'), hex: '#0D0E10' },
  ];

  // SVG proportional scaling calculation (viewBox bounds 300 x 360)
  const maxDimension = Math.max(height, width, 1);
  const svgScale = 220 / maxDimension;
  const svgW = Math.max(width * svgScale, 80);
  const svgH = Math.max(height * svgScale, 100);
  const svgX = (300 - svgW) / 2;
  const svgY = (340 - svgH) / 2;

  const handleWhatsApp = () => {
    const url = getCustomSafeWhatsAppUrl({
      type: itemType,
      height,
      width,
      depth,
      unit,
      shelves,
      lock: lockType,
      color: color.name,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleGoToQuote = () => {
    const params = new URLSearchParams({
      type: itemType,
      h: height.toString(),
      w: width.toString(),
      d: depth.toString(),
      unit,
      lock: lockType,
    });
    router.push(`/quote?${params.toString()}`);
  };

  return (
    <div className="bg-white border border-steel-100 rounded-lg shadow-elevated p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Controls Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-steel-100">
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-brass-600" aria-hidden="true" />
              <h2 className="text-xl font-display font-bold text-steel-900">
                {t('customizerTitle')}
              </h2>
            </div>

            {/* Unit Toggle */}
            <div className="inline-flex rounded-md shadow-sm border border-steel-200 p-0.5 bg-steel-100">
              <button
                type="button"
                onClick={() => setUnit('in')}
                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                  unit === 'in' ? 'bg-white text-steel-900 shadow-sm' : 'text-steel-600 hover:text-steel-900'
                }`}
              >
                {t('inches')}
              </button>
              <button
                type="button"
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                  unit === 'cm' ? 'bg-white text-steel-900 shadow-sm' : 'text-steel-600 hover:text-steel-900'
                }`}
              >
                {t('cm')}
              </button>
            </div>
          </div>

          {/* Product Type Selection */}
          <div>
            <label htmlFor="sc-1" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-2">
              {t('itemType')}
            </label>
            <select
                id="sc-1"
              value={itemType}
              onChange={(e) => setItemType(e.target.value)}
              className="w-full px-3 py-2.5 rounded bg-steel-100 border border-steel-300 text-steel-900 text-sm font-medium focus:ring-2 focus:ring-brass-500 focus:outline-none"
            >
              <option value="Heavy-Duty Safe">Heavy-Duty Iron Safe</option>
              <option value="Fireproof Almirah">Fire-Resistant Almirah</option>
              <option value="Commercial Locker">Multi-Compartment Staff Locker</option>
              <option value="Security Vault Door">Burglary-Resistant Vault Door</option>
              <option value="Steel File Cabinet">Steel File Cabinet</option>
            </select>
          </div>

          {/* Dimensions Sliders / Inputs */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="sc-2" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-1">
                {t('height')} ({unit})
              </label>
              <input
                id="sc-2"
                type="number"
                min={12}
                max={unit === 'in' ? 96 : 240}
                value={height}
                onChange={(e) => setHeight(Math.max(1, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded border border-steel-300 text-steel-900 text-sm font-semibold focus:ring-2 focus:ring-brass-500"
              />
            </div>

            <div>
              <label htmlFor="sc-3" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-1">
                {t('width')} ({unit})
              </label>
              <input
                id="sc-3"
                type="number"
                min={10}
                max={unit === 'in' ? 84 : 200}
                value={width}
                onChange={(e) => setWidth(Math.max(1, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded border border-steel-300 text-steel-900 text-sm font-semibold focus:ring-2 focus:ring-brass-500"
              />
            </div>

            <div>
              <label htmlFor="sc-4" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-1">
                {t('depth')} ({unit})
              </label>
              <input
                id="sc-4"
                type="number"
                min={8}
                max={unit === 'in' ? 48 : 120}
                value={depth}
                onChange={(e) => setDepth(Math.max(1, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded border border-steel-300 text-steel-900 text-sm font-semibold focus:ring-2 focus:ring-brass-500"
              />
            </div>
          </div>

          {/* Shelves & Lock Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sc-5" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-1">
                {t('shelves')}: <span className="text-signal-700">{shelves}</span>
              </label>
              <input
                id="sc-5"
                type="range"
                min={0}
                max={6}
                value={shelves}
                onChange={(e) => setShelves(Number(e.target.value))}
                className="w-full accent-brass-500 cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="sc-6" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-1">
                {t('lockType')}
              </label>
              <select
                id="sc-6"
                value={lockType}
                onChange={(e) => setLockType(e.target.value)}
                className="w-full px-3 py-2 rounded bg-steel-100 border border-steel-300 text-steel-900 text-sm focus:ring-2 focus:ring-brass-500"
              >
                <option value="Digital Electronic Keypad">{t('lockDigital')}</option>
                <option value="Heavy Key Lock">{t('lockKey')}</option>
                <option value="Mechanical Combination Dial">{t('lockCombination')}</option>
                <option value="Consult Workshop / Not Sure">{t('lockUnsure')}</option>
              </select>
            </div>
          </div>

          {/* Color Swatches */}
          <div>
            <p id="sc-finish" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-2">
              {t('finish')}: <span className="font-semibold text-steel-900">{color.name}</span>
            </p>
            <div className="flex items-center gap-2" role="group" aria-labelledby="sc-finish">
              {colors.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => setColor(c)}
                  style={{ backgroundColor: c.hex }}
                  aria-pressed={color.hex === c.hex}
                  className={`w-11 h-11 rounded-full border-2 motion-safe:transition-transform duration-200 ${
                    color.hex === c.hex
                      ? 'border-brass-500 scale-110 shadow-md ring-2 ring-brass-300'
                      : 'border-steel-300 hover:scale-105'
                  }`}
                  title={c.name}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleWhatsApp}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-whatsapp text-white font-semibold shadow hover:opacity-95 transition-opacity"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>{t('sendWhatsApp')}</span>
            </button>

            <button
              type="button"
              onClick={handleGoToQuote}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-signal-600 text-white font-semibold shadow hover:bg-signal-700 transition-colors"
            >
              <span>{t('addToQuote')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live SVG Scaled Proportional Preview Column (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-steel-50 p-6 rounded-lg border border-steel-100">
          <div className="flex items-center gap-2 mb-2 text-steel-800 text-xs font-bold uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5 text-brass-600" aria-hidden="true" />
            <span>Live Scaled Preview (Front View)</span>
          </div>

          <svg
            viewBox="0 0 300 360"
            className="w-full max-w-[280px] h-[300px] select-none"
            role="img"
            aria-label={`Safe preview: ${width} × ${height} ${unit}`}
          >
            {/* Background Grid Lines */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(1,65,28,0.08)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="300" height="360" fill="url(#grid)" />

            {/* Custom Safe Body scaled proportionally */}
            <g>
              {/* Outer Safe Frame */}
              <rect
                x={svgX}
                y={svgY}
                width={svgW}
                height={svgH}
                rx={6}
                fill={color.hex}
                className="stroke-brass-500"
                strokeWidth={3}
              />

              {/* Inner Door Inset */}
              <rect
                x={svgX + 8}
                y={svgY + 8}
                width={Math.max(svgW - 16, 20)}
                height={Math.max(svgH - 16, 20)}
                rx={3}
                fill="none"
                className="stroke-steel-600"
                strokeWidth={1.5}
              />

              {/* Internal Shelves Horizontal Lines */}
              {shelves > 0 &&
                Array.from({ length: shelves }).map((_, idx) => {
                  const shelfY = svgY + 8 + ((svgH - 16) / (shelves + 1)) * (idx + 1);
                  return (
                    <line
                      key={idx}
                      x1={svgX + 10}
                      y1={shelfY}
                      x2={svgX + svgW - 10}
                      y2={shelfY}
                      className="stroke-steel-300"
                      strokeWidth={1.5}
                      strokeDasharray="4 2"
                      opacity={0.6}
                    />
                  );
                })}

              {/* Center Lock / Dial Representation */}
              <circle
                cx={svgX + svgW / 2}
                cy={svgY + svgH / 2}
                r={Math.min(svgW, svgH) * 0.14}
                className="fill-steel-950 stroke-brass-500"
                strokeWidth={2}
              />
              <circle
                cx={svgX + svgW / 2}
                cy={svgY + svgH / 2}
                r={Math.min(svgW, svgH) * 0.05}
                className="fill-brass-500"
              />

              {/* Handle Bar on Right */}
              <rect
                x={svgX + svgW - 16}
                y={svgY + svgH / 2 - 14}
                width={4}
                height={28}
                rx={2}
                className="fill-steel-300"
              />
            </g>

            {/* Dimension Indicators */}
            <text
              x="150"
              y="348"
              textAnchor="middle"
              className="fill-brass-600"
              fontSize="12"
              fontFamily="sans-serif"
              fontWeight="600"
            >
              Width: {width} {unit}
            </text>
            <text
              x="14"
              y="180"
              textAnchor="middle"
              transform="rotate(-90 14 180)"
              className="fill-brass-600"
              fontSize="12"
              fontFamily="sans-serif"
              fontWeight="600"
            >
              Height: {height} {unit}
            </text>
          </svg>

          <p className="text-center text-xs text-steel-700 mt-2">
            Proportional 2D scale · Finish: {color.name}
          </p>
        </div>
      </div>
    </div>
  );
}
