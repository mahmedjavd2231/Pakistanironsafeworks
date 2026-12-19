/**
 * The choices shown in the admin Designer page and how each one maps to the website.
 * Shared by the Sanity schema (lists of options), the theme resolver and the live preview.
 */

export const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
export type Shade = (typeof SHADES)[number];

/* ----------------------------------------------------------------------------
 * Colour presets. `primary` is the dark brand colour used for the header,
 * footer and main text (the "900" shade). A preset may give an exact scale;
 * otherwise the scale is calculated from `primary`.
 * ------------------------------------------------------------------------- */

export interface Preset {
  id: string;
  title: string;
  primary: string;
  background: string;
  accent: string;
  button: string;
  whatsapp: string;
  /** Optional hand-tuned scale (hex per shade). */
  scale?: Record<Shade, string>;
  /** Optional hand-tuned light/dark highlight and button-hover shades. */
  accent300?: string;
  accent600?: string;
  button700?: string;
}

export const PRESETS: Preset[] = [
  {
    id: 'flag-green',
    title: 'Flag green & gold (current)',
    primary: '#01411C',
    background: '#F8FAF7',
    accent: '#C8963E',
    button: '#B3261E',
    whatsapp: '#178244',
    scale: {
      50: '#F3F8F5',
      100: '#E8F0EA',
      200: '#D3E1D8',
      300: '#B5C9BC',
      400: '#8BA899',
      500: '#5E8570',
      600: '#3F6652',
      700: '#1F5C3B',
      800: '#0B4A29',
      900: '#01411C',
      950: '#01230F',
    },
    accent300: '#E3C186',
    accent600: '#86601F',
    button700: '#8F1D17',
  },
  {
    id: 'classic-steel',
    title: 'Classic steel & brass',
    primary: '#1B1F23',
    background: '#FAFAF8',
    accent: '#C8963E',
    button: '#B3261E',
    whatsapp: '#178244',
  },
  {
    id: 'navy-gold',
    title: 'Navy & gold',
    primary: '#14284B',
    background: '#F7F8FA',
    accent: '#C9A227',
    button: '#B3261E',
    whatsapp: '#178244',
  },
  {
    id: 'charcoal-copper',
    title: 'Charcoal & copper',
    primary: '#22201E',
    background: '#FAF8F5',
    accent: '#B87333',
    button: '#9F2A1C',
    whatsapp: '#178244',
  },
  {
    id: 'maroon-gold',
    title: 'Maroon & gold',
    primary: '#4A1020',
    background: '#FBF8F6',
    accent: '#C8963E',
    button: '#B4430C',
    whatsapp: '#178244',
  },
];

export const DEFAULT_PRESET_ID = 'flag-green';

/* ----------------------------------------------------------------------------
 * Fonts. Every font listed here is declared in lib/fonts.ts. Fonts that are not
 * selected are never downloaded by visitors (browsers only fetch fonts in use).
 * ------------------------------------------------------------------------- */

export interface FontOption {
  id: string;
  title: string;
  /** CSS variable set by next/font in lib/fonts.ts. */
  cssVar: string;
  fallback: string;
}

export const HEADING_FONTS: FontOption[] = [
  { id: 'barlow', title: 'Barlow Condensed (strong, industrial — current)', cssVar: '--font-barlow', fallback: 'Arial, Helvetica, sans-serif' },
  { id: 'oswald', title: 'Oswald (tall, bold)', cssVar: '--font-oswald', fallback: 'Arial, Helvetica, sans-serif' },
  { id: 'montserrat', title: 'Montserrat (wide, modern)', cssVar: '--font-montserrat', fallback: 'Arial, Helvetica, sans-serif' },
  { id: 'roboto-slab', title: 'Roboto Slab (sturdy, traditional)', cssVar: '--font-roboto-slab', fallback: 'serif' },
  { id: 'playfair', title: 'Playfair Display (elegant, premium)', cssVar: '--font-playfair', fallback: 'serif' },
  { id: 'inter', title: 'Inter (same as body text)', cssVar: '--font-inter', fallback: 'Arial, Helvetica, sans-serif' },
];

export const BODY_FONTS: FontOption[] = [
  { id: 'inter', title: 'Inter (clear, modern — current)', cssVar: '--font-inter', fallback: 'Arial, Helvetica, sans-serif' },
  { id: 'roboto', title: 'Roboto (familiar on Android)', cssVar: '--font-roboto', fallback: 'Arial, Helvetica, sans-serif' },
  { id: 'open-sans', title: 'Open Sans (friendly)', cssVar: '--font-open-sans', fallback: 'Arial, Helvetica, sans-serif' },
  { id: 'source-sans', title: 'Source Sans 3 (compact)', cssVar: '--font-source-sans', fallback: 'Arial, Helvetica, sans-serif' },
];

export const DEFAULT_HEADING_FONT = 'barlow';
export const DEFAULT_BODY_FONT = 'inter';

/* ----------------------------------------------------------------------------
 * Shape & style.
 * ------------------------------------------------------------------------- */

export const CORNER_OPTIONS = [
  { id: 'sharp', title: 'Sharp (square corners)', px: 0 },
  { id: 'subtle', title: 'Subtle (current)', px: 6 },
  { id: 'rounded', title: 'Rounded', px: 12 },
  { id: 'soft', title: 'Extra round', px: 18 },
] as const;
export const DEFAULT_CORNERS = 'subtle';

export const SHADOW_OPTIONS = [
  { id: 'none', title: 'Flat (no shadows)', value: 'none' },
  {
    id: 'soft',
    title: 'Soft (current)',
    value: '0 1px 0 rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.10)',
  },
  {
    id: 'strong',
    title: 'Strong',
    value: '0 2px 0 rgba(0, 0, 0, 0.14), 0 16px 40px rgba(0, 0, 0, 0.18)',
  },
] as const;
export const DEFAULT_SHADOWS = 'soft';

export const HEADING_CASE_OPTIONS = [
  { id: 'upper', title: 'CAPITAL LETTERS (current)' },
  { id: 'normal', title: 'Normal case' },
] as const;
export const DEFAULT_HEADING_CASE = 'upper';

export const MODE_OPTIONS = [
  { id: 'light', title: 'Light (current)' },
  { id: 'dark', title: 'Dark' },
  { id: 'auto', title: "Auto — follow the visitor's phone/computer setting" },
] as const;
export const DEFAULT_MODE = 'light';
