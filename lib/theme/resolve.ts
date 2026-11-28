/**
 * Turns the "Designer" document from the admin panel into concrete design tokens
 * (CSS variables + html data attributes). Pure and dependency-free so the admin
 * live preview uses exactly the same logic as the website.
 */
import { contrastRatio, hexToRgb, isHex, rgbToHex, shade, tint, toChannels, type Rgb } from './color';
import {
  BODY_FONTS,
  CORNER_OPTIONS,
  DEFAULT_BODY_FONT,
  DEFAULT_CORNERS,
  DEFAULT_HEADING_CASE,
  DEFAULT_HEADING_FONT,
  DEFAULT_PRESET_ID,
  DEFAULT_SHADOWS,
  HEADING_FONTS,
  PRESETS,
  SHADES,
  SHADOW_OPTIONS,
  type FontOption,
  type Preset,
  type Shade,
} from './options';

/** Fields of the Sanity `brandKit` document that affect the design. All optional. */
export interface BrandKitInput {
  preset?: string | null;
  primaryColor?: string | null;
  backgroundColor?: string | null;
  accentColor?: string | null;
  buttonColor?: string | null;
  whatsappColor?: string | null;
  headingFont?: string | null;
  bodyFont?: string | null;
  headingCase?: string | null;
  corners?: string | null;
  shadows?: string | null;
  texture?: boolean | null;
  rivets?: boolean | null;
  accentRule?: boolean | null;
}

export interface ResolvedTheme {
  preset: Preset;
  primary: Record<Shade, Rgb>;
  background: Rgb;
  accent: { 300: Rgb; 500: Rgb; 600: Rgb };
  button: { 600: Rgb; 700: Rgb };
  whatsapp: Rgb;
  headingFont: FontOption;
  bodyFont: FontOption;
  headingCase: 'upper' | 'normal';
  radiusPx: number;
  shadow: string;
  texture: boolean;
  rivets: boolean;
  accentRule: boolean;
}

/** How much white (tints) or black (950) to mix into the base colour for each shade. */
const SCALE_MIX: Record<Shade, number> = {
  50: 0.95,
  100: 0.9,
  200: 0.8,
  300: 0.66,
  400: 0.5,
  500: 0.36,
  600: 0.24,
  700: 0.13,
  800: 0.06,
  900: 0,
  950: 0.45,
};

export function buildScale(base: Rgb): Record<Shade, Rgb> {
  const scale = {} as Record<Shade, Rgb>;
  for (const s of SHADES) {
    scale[s] = s === 950 ? shade(base, SCALE_MIX[s]) : tint(base, SCALE_MIX[s]);
  }
  return scale;
}

function pickColor(custom: string | null | undefined, fallback: string): Rgb {
  if (isHex(custom)) return hexToRgb(custom) as Rgb;
  return hexToRgb(fallback) as Rgb;
}

function same(a: string, b: string): boolean {
  return a.replace('#', '').toLowerCase() === b.replace('#', '').toLowerCase();
}

export function resolveTheme(input: BrandKitInput | null | undefined): ResolvedTheme {
  const kit = input ?? {};
  const preset = PRESETS.find((p) => p.id === kit.preset) ?? (PRESETS.find((p) => p.id === DEFAULT_PRESET_ID) as Preset);

  // Main colour scale: use the hand-tuned preset scale unless a different custom colour was chosen.
  const customPrimary = isHex(kit.primaryColor) && !same(kit.primaryColor, preset.primary) ? kit.primaryColor : null;
  let primary: Record<Shade, Rgb>;
  if (!customPrimary && preset.scale) {
    primary = {} as Record<Shade, Rgb>;
    for (const s of SHADES) primary[s] = hexToRgb(preset.scale[s]) as Rgb;
  } else {
    primary = buildScale(pickColor(customPrimary, preset.primary));
  }

  const customAccent = isHex(kit.accentColor) && !same(kit.accentColor, preset.accent);
  const customButton = isHex(kit.buttonColor) && !same(kit.buttonColor, preset.button);
  const accent500 = pickColor(kit.accentColor, preset.accent);
  const button600 = pickColor(kit.buttonColor, preset.button);
  const presetShade = (hex: string | undefined, custom: boolean, fallback: Rgb): Rgb =>
    !custom && hex ? (hexToRgb(hex) as Rgb) : fallback;

  const corners = CORNER_OPTIONS.find((c) => c.id === kit.corners) ?? CORNER_OPTIONS.find((c) => c.id === DEFAULT_CORNERS)!;
  const shadows = SHADOW_OPTIONS.find((s) => s.id === kit.shadows) ?? SHADOW_OPTIONS.find((s) => s.id === DEFAULT_SHADOWS)!;

  return {
    preset,
    primary,
    background: pickColor(kit.backgroundColor, preset.background),
    accent: {
      300: presetShade(preset.accent300, customAccent, tint(accent500, 0.4)),
      500: accent500,
      600: presetShade(preset.accent600, customAccent, shade(accent500, 0.16)),
    },
    button: { 600: button600, 700: presetShade(preset.button700, customButton, shade(button600, 0.2)) },
    whatsapp: pickColor(kit.whatsappColor, preset.whatsapp),
    headingFont: HEADING_FONTS.find((f) => f.id === kit.headingFont) ?? HEADING_FONTS.find((f) => f.id === DEFAULT_HEADING_FONT)!,
    bodyFont: BODY_FONTS.find((f) => f.id === kit.bodyFont) ?? BODY_FONTS.find((f) => f.id === DEFAULT_BODY_FONT)!,
    headingCase: kit.headingCase === 'normal' ? 'normal' : (DEFAULT_HEADING_CASE as 'upper'),
    radiusPx: corners.px,
    shadow: shadows.value,
    texture: kit.texture ?? true,
    rivets: kit.rivets ?? true,
    accentRule: kit.accentRule ?? true,
  };
}

/** CSS variables for :root. Same names as app/globals.css, so every page picks them up. */
export function themeToCssVars(theme: ResolvedTheme): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const s of SHADES) vars[`--steel-${s}`] = toChannels(theme.primary[s]);
  vars['--paper'] = toChannels(theme.background);
  vars['--brass-300'] = toChannels(theme.accent[300]);
  vars['--brass-500'] = toChannels(theme.accent[500]);
  vars['--brass-600'] = toChannels(theme.accent[600]);
  vars['--signal-600'] = toChannels(theme.button[600]);
  vars['--signal-700'] = toChannels(theme.button[700]);
  vars['--whatsapp'] = toChannels(theme.whatsapp);
  vars['--radius'] = `${theme.radiusPx}px`;
  vars['--shadow-card'] = theme.shadow;
  vars['--font-heading'] = `var(${theme.headingFont.cssVar}), ${theme.headingFont.fallback}`;
  vars['--font-body'] = `var(${theme.bodyFont.cssVar}), ${theme.bodyFont.fallback}`;
  return vars;
}

export function themeToCss(theme: ResolvedTheme): string {
  const body = Object.entries(themeToCssVars(theme))
    .map(([k, v]) => `${k}:${v}`)
    .join(';');
  return `:root{${body}}`;
}

/** Attributes for <html>; app/globals.css switches decorations on/off with them. */
export function themeToDataAttributes(theme: ResolvedTheme): Record<string, string> {
  return {
    'data-heading-case': theme.headingCase,
    'data-texture': theme.texture ? 'on' : 'off',
    'data-rivets': theme.rivets ? 'on' : 'off',
    'data-accent-rule': theme.accentRule ? 'on' : 'off',
  };
}

/* ----------------------------------------------------------------------------
 * Accessibility checks (WCAG 2.2 AA) shown in the admin Designer preview.
 * ------------------------------------------------------------------------- */

export interface ContrastCheck {
  label: string;
  ratio: number;
  /** Minimum ratio needed: 4.5 for normal text, 3 for large text. */
  required: number;
  pass: boolean;
}

export function contrastChecks(theme: ResolvedTheme): ContrastCheck[] {
  const white: Rgb = [255, 255, 255];
  const rows: Array<[string, Rgb, Rgb, number]> = [
    ['Main text on page background', theme.primary[900], theme.background, 4.5],
    ['White text on header & footer', white, theme.primary[900], 4.5],
    ['Grey text (descriptions) on page background', theme.primary[600], theme.background, 4.5],
    ['White text on main button', white, theme.button[600], 4.5],
    ['White text on WhatsApp button', white, theme.whatsapp, 4.5],
    ['Highlight colour on dark sections', theme.accent[500], theme.primary[950], 3],
  ];
  return rows.map(([label, fg, bg, required]) => {
    const ratio = contrastRatio(fg, bg);
    return { label, ratio: Math.round(ratio * 10) / 10, required, pass: ratio >= required };
  });
}

/** Hex values for display in the brand kit sheet. */
export function themeSwatches(theme: ResolvedTheme): Array<{ name: string; hex: string; usage: string }> {
  return [
    { name: 'Main', hex: rgbToHex(theme.primary[900]), usage: 'Header, footer, headings, text' },
    { name: 'Main · dark', hex: rgbToHex(theme.primary[950]), usage: 'Hero and footer background' },
    { name: 'Main · light', hex: rgbToHex(theme.primary[100]), usage: 'Light sections, borders' },
    { name: 'Background', hex: rgbToHex(theme.background), usage: 'Page background' },
    { name: 'Highlight', hex: rgbToHex(theme.accent[500]), usage: 'Gold lines, icons, focus ring' },
    { name: 'Main button', hex: rgbToHex(theme.button[600]), usage: 'Request a Quote' },
    { name: 'WhatsApp', hex: rgbToHex(theme.whatsapp), usage: 'WhatsApp buttons' },
  ];
}
