'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useClient, useDocumentOperation, useFormValue, type ObjectInputProps } from 'sanity';
import { DesignBuilder } from '@/components/site/builder/DesignBuilder';
import type { BuilderDesign } from '@/components/site/builder/engine';
import siteConfig from '@/content/site.json';
import { autoPreset } from '@/lib/product3d';
import { resolveTheme, themeToCssVars } from '@/lib/theme/resolve';
import type { Product } from '@/lib/schema';

interface SpecRow {
  _key: string;
  _type?: string;
  label?: string;
  value?: string;
}

/** Spec rows written by the 3D editor carry this key prefix, so they can be replaced cleanly. */
const KEY_3D = '3d-';
const SIZE_LABEL = /size|dimension/i;

/** Writes the 3D details into Specs: updates the size row, replaces earlier 3D rows, keeps the rest. */
function mergeSpecs(rows: SpecRow[], design: BuilderDesign, details: [string, string][]): SpecRow[] {
  const kept = rows.filter((r) => !r._key.startsWith(KEY_3D));
  const sizeRow = kept.find((r) => r.label && SIZE_LABEL.test(r.label));
  const sizeText = sizeRow?.value && /H\s*\d/i.test(sizeRow.value)
    ? `H${design.h}″ x W${design.w}″ x D${design.d}″`
    : `${design.h}" x ${design.w}" x ${design.d}"`;
  const out = kept.map((r) => (r === sizeRow ? { ...r, value: sizeText } : r));
  details.forEach(([label, value], i) => {
    if (label === 'Item' || (sizeRow && label === 'Outer size')) return;
    out.push({ _key: `${KEY_3D}${i}`, _type: 'spec', label, value });
  });
  return out;
}

/**
 * "3D model" tab of a product in /studio: the Design Your Own editor, starting from this product.
 * Every change is saved into the model3d fields (shown read-only above) and written into Specs.
 */
export function Model3dInput(props: ObjectInputProps) {
  const client = useClient({ apiVersion: '2024-01-01' });
  const docId = ((useFormValue(['_id']) as string | undefined) ?? '').replace(/^drafts\./, '');
  const ops = useDocumentOperation(docId, 'product');
  const opsRef = useRef(ops);
  opsRef.current = ops;
  const categoryRef = useFormValue(['category', '_ref']) as string | undefined;
  const name = useFormValue(['name']) as string | undefined;
  const slug = useFormValue(['slug', 'current']) as string | undefined;
  const specRows = useFormValue(['specs']) as SpecRow[] | undefined;
  const value = props.value as Product['model3d'];

  const [category, setCategory] = useState<string | null>(categoryRef ? null : '');
  useEffect(() => {
    if (!categoryRef) return;
    client.fetch<string | null>('*[_id == $id][0].slug.current', { id: categoryRef }).then((s) => setCategory(s ?? ''));
  }, [client, categoryRef]);

  // Start values are read once, when the editor mounts; afterwards the editor is the source of truth.
  const specsRef = useRef(specRows ?? []);
  specsRef.current = specRows ?? [];
  const lastSaved = useRef(value?.design ?? '');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const start = useRef<{ initial?: BuilderDesign; preset: ReturnType<typeof autoPreset> } | null>(null);
  if (!start.current && category !== null) {
    let initial: BuilderDesign | undefined;
    try {
      initial = value?.design ? (JSON.parse(value.design) as BuilderDesign) : undefined;
    } catch {
      initial = undefined;
    }
    const specs: Product['specs'] = {};
    for (const r of specRows ?? []) if (r.label && r.value) specs[r.label] = r.value;
    start.current = { initial, preset: autoPreset({ category, slug, name, specs }) ?? { type: 'safe' } };
  }

  const onChange = useCallback(
    (design: BuilderDesign, details: [string, string][]) => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        const json = JSON.stringify(design);
        if (json === lastSaved.current || !docId) return;
        lastSaved.current = json;
        opsRef.current.patch.execute([
          { setIfMissing: { model3d: { enabled: true } } },
          {
            set: {
              'model3d.type': design.type,
              'model3d.h': design.h,
              'model3d.w': design.w,
              'model3d.d': design.d,
              'model3d.lock': design.lock,
              'model3d.colour': design.colour,
              'model3d.design': json,
              specs: mergeSpecs(specsRef.current, design, details),
            },
          },
        ]);
      }, 700);
    },
    [docId]
  );
  useEffect(() => () => clearTimeout(timer.current), []);

  const vars = useMemo(() => themeToCssVars(resolveTheme(null)), []);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {props.renderDefault(props)}
      <div style={{ ...vars, border: '1px solid #ccc', borderRadius: 6, overflow: 'hidden' } as React.CSSProperties}>
        <p style={{ margin: 0, padding: '8px 12px', fontSize: 13, fontWeight: 600 }}>
          3D editor — changes save automatically{value?.enabled === false ? ' (hidden on the website: switch is off)' : ''}
        </p>
        {start.current ? (
          <DesignBuilder
            embedded
            narrow
            pickType
            contact={{
              whatsappNumber: siteConfig.whatsappNumber,
              whatsappDisplay: siteConfig.whatsappDisplay,
              phoneDisplay: siteConfig.phoneDisplay,
              preset: start.current.preset ?? undefined,
              initial: start.current.initial,
              productName: name,
              onChange,
            }}
          />
        ) : (
          <p style={{ padding: 12, fontSize: 13 }}>Loading…</p>
        )}
      </div>
    </div>
  );
}
