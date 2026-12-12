/**
 * Turns the "Designer" document from the admin panel into concrete design tokens
 * (CSS variables + html data attributes). Pure and dependency-free so the admin
 * live preview uses exactly the same logic as the website.
 */
import { contrastRatio, hexToRgb, isHex, rgbToHex, shade, tint, toChannels, type Rgb } from './color';

/** Darken a colour step by step until it reaches `ratio` contrast against `bg` (for text colours). */
function ensureContrast(color: Rgb, bg: Rgb, ratio: number): Rgb {
  let c = color;
  for (let i = 0; i < 20 && contrastRatio(c, bg) < ratio; i++) c = shade(c, 0.08);
  return c;
}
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
  mode?: string | null;
}

export type ThemeMode = 'light' | 'dark' | 'auto';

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
  /** light = always light, dark = always dark, auto = follow the visitor's phone/computer setting. */
  mode: ThemeMode;
  /** Shades used on light-coloured areas when dark mode is on. */
  dark: { scale: Record<Shade, Rgb>; paper: Rgb; surface: Rgb };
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

/**
 * Dark-mode neutrals, tinted with the main colour. Same roles as the light scale:
 * paper = page, 50–100 = light sections, 200–300 = borders, 400–600 = muted text, 700–950 = text.
 */
const DARK_MIX: Record<Shade, number> = {
  50: 0.03,
  100: 0.07,
  200: 0.13,
  300: 0.22,
  400: 0.4,
  500: 0.52,
  600: 0.68,
  700: 0.8,
  800: 0.88,
  900: 0.94,
  950: 0.98,
};

export function buildDarkScale(base: Rgb): { scale: Record<Shade, Rgb>; paper: Rgb; surface: Rgb } {
  const ink = shade(base, 0.72);
  const scale = {} as Record<Shade, Rgb>;
  for (const s of SHADES) scale[s] = tint(ink, DARK_MIX[s]);
  return { scale, paper: ink, surface: tint(ink, 0.05) };
}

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
      // Used for gold TEXT on light backgrounds, so it must stay readable (WCAG AA on light sections).
      600: presetShade(preset.accent600, customAccent, ensureContrast(shade(accent500, 0.16), tint(primary[900], 0.9), 4.6)),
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
    mode: kit.mode === 'dark' || kit.mode === 'auto' ? kit.mode : 'light',
    dark: buildDarkScale(primary[900]),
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
  vars['--surface'] = '255 255 255';
  return vars;
}

/**
 * Overrides for light-coloured areas in dark mode. Footer and other
 * already-dark sections get the normal (light-mode) values back — see DARK_KEEP_SELECTOR.
 */
export function themeToDarkCssVars(theme: ResolvedTheme): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const s of SHADES) vars[`--steel-${s}`] = toChannels(theme.dark.scale[s]);
  vars['--paper'] = toChannels(theme.dark.paper);
  vars['--surface'] = toChannels(theme.dark.surface);
  // Darker gold labels are hard to read on dark backgrounds: use the light gold instead.
  vars['--brass-600'] = toChannels(theme.accent[300]);
  // Red text links: lighter red on dark. Red buttons keep their colour (they are in DARK_KEEP_SELECTOR).
  vars['--signal-600'] = toChannels(tint(theme.button[600], 0.4));
  vars['--signal-700'] = toChannels(tint(theme.button[600], 0.25));
  return vars;
}

/** Sections that are dark in both modes. They keep the light-mode colour values. */
/**
 * Match a class that STARTS with the given prefix (e.g. "bg-steel-9" matches "bg-steel-900/80"),
 * but not variants like "hover:bg-steel-900" or "selection:bg-brass-500".
 */
const startsWithClass = (prefix: string) => `[class^="${prefix}"],[class*=" ${prefix}"]`;

export const DARK_KEEP_SELECTOR = [
  'footer',
  '.bg-brushed-steel',
  startsWithClass('bg-steel-8'),
  startsWithClass('bg-steel-9'),
  startsWithClass('bg-signal'),
  startsWithClass('bg-whatsapp'),
  startsWithClass('bg-brass'),
].join(',');

const block = (vars: Record<string, string>) =>
  Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(';');

const COLOUR_KEYS = (k: string) =>
  k.startsWith('--steel-') || ['--paper', '--surface', '--brass-600', '--signal-600', '--signal-700'].includes(k);

/**
 * `html:root` outranks the `:root` defaults in app/globals.css, whatever order the
 * stylesheets load in.
 */
const ROOT = 'html:root';

/** On/off switches from the Designer page (heading case, texture, rivets, gold line). */
function switchesToCss(theme: ResolvedTheme): string {
  let css = '';
  if (theme.headingCase === 'normal') css += `${ROOT} .font-display{text-transform:none;letter-spacing:normal}`;
  if (!theme.texture) css += `${ROOT} .bg-brushed-steel{background-image:none}`;
  if (!theme.rivets) css += `${ROOT} .rivet-dot{display:none}`;
  if (!theme.accentRule) css += `${ROOT} .brass-rule{display:none}`;
  return css;
}

/**
 * The whole Designer theme as one stylesheet, served at /theme.css to every page.
 * Self-contained: it needs no attributes on <html>, so pages cached before a change
 * still show the new colours, fonts and switches.
 */
export function themeToCss(theme: ResolvedTheme): string {
  const light = themeToCssVars(theme);
  let css = `${ROOT}{${block(light)}}${switchesToCss(theme)}`;
  if (theme.mode === 'light') return css;

  const dark = `${block(themeToDarkCssVars(theme))};color-scheme:dark`;
  const keepLight = Object.fromEntries(Object.entries(light).filter(([k]) => COLOUR_KEYS(k)));
  const darkRules = `${ROOT}{${dark}}${ROOT} :is(${DARK_KEEP_SELECTOR}){${block(keepLight)}}`;

  css += theme.mode === 'dark' ? darkRules : `@media (prefers-color-scheme: dark){${darkRules}}`;
  return css;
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
    ['Dark text on highlight band (bottom of home page)', theme.primary[950], theme.accent[500], 4.5],
  ];
  if (theme.mode !== 'light') {
    rows.push(
      ['Dark mode: main text on page background', theme.dark.scale[900], theme.dark.paper, 4.5],
      ['Dark mode: grey text on page background', theme.dark.scale[600], theme.dark.paper, 4.5],
      ['Dark mode: gold labels on cards', theme.accent[300], theme.dark.surface, 4.5],
      ['Dark mode: red links on cards', tint(theme.button[600], 0.4), theme.dark.surface, 4.5]
    );
  }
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
