/**
 * Colours as a single line of comma-separated hex codes, in this fixed order:
 *
 *   main, background, highlight, button, whatsapp
 *   e.g. #01411C, #F8FAF7, #C8963E, #B3261E, #1FAF5A
 *
 * Used by the Designer page so colours can be copied from a preset or pasted in one go.
 */
import { isHex } from './color';
import type { Preset } from './options';

export const CSV_FIELDS = [
  { key: 'primaryColor', label: 'main' },
  { key: 'backgroundColor', label: 'background' },
  { key: 'accentColor', label: 'highlight' },
  { key: 'buttonColor', label: 'button' },
  { key: 'whatsappColor', label: 'whatsapp' },
] as const;

export type CsvColorKey = (typeof CSV_FIELDS)[number]['key'];
export type CsvColors = Record<CsvColorKey, string>;

export const CSV_HEADER = CSV_FIELDS.map((f) => f.label).join(', ');

function normalise(hex: string): string {
  const h = hex.trim().replace(/^#/, '').toUpperCase();
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return `#${full}`;
}

export function presetToCsv(preset: Preset): string {
  return [preset.primary, preset.background, preset.accent, preset.button, preset.whatsapp].map(normalise).join(', ');
}

export function colorsToCsv(colors: CsvColors): string {
  return CSV_FIELDS.map((f) => normalise(colors[f.key])).join(', ');
}

export type CsvParseResult = { ok: true; colors: CsvColors } | { ok: false; error: string };

/**
 * Parse pasted text. Accepts commas, semicolons, spaces or new lines between values,
 * with or without "#", and ignores a header line such as "main, background, …".
 * Exactly 5 hex colours are required.
 */
export function parseColorsCsv(text: string): CsvParseResult {
  const splitTokens = (line: string) =>
    line
      .split(/[,;\s]+/)
      .map((t) => t.trim())
      .filter(Boolean);

  const tokens = text
    .split(/\r?\n/)
    .map(splitTokens)
    // Drop a header line such as "main, background, …" (a line with no colour codes at all).
    .filter((lineTokens) => lineTokens.some((t) => isHex(t)))
    .flat();

  if (tokens.length === 0) {
    return { ok: false, error: `Paste 5 colour codes: ${CSV_HEADER}.` };
  }

  const bad = tokens.filter((t) => !isHex(t));
  if (bad.length) {
    return { ok: false, error: `Not a colour code: ${bad.slice(0, 3).join(', ')}. Use codes like #01411C.` };
  }

  if (tokens.length !== CSV_FIELDS.length) {
    return {
      ok: false,
      error: `Found ${tokens.length} colour${tokens.length === 1 ? '' : 's'}; need exactly 5 in this order: ${CSV_HEADER}.`,
    };
  }

  const colors = {} as CsvColors;
  CSV_FIELDS.forEach((f, i) => {
    colors[f.key] = normalise(tokens[i]);
  });
  return { ok: true, colors };
}
