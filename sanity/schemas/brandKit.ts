import { defineField, defineType } from 'sanity';
import { ColorInput } from '../components/ColorInput';
import { ColorsCsvInput } from '../components/ColorsCsvInput';
import {
  BODY_FONTS,
  CORNER_OPTIONS,
  DEFAULT_BODY_FONT,
  DEFAULT_CORNERS,
  DEFAULT_HEADING_CASE,
  DEFAULT_HEADING_FONT,
  DEFAULT_PRESET_ID,
  DEFAULT_SHADOWS,
  DEFAULT_MODE,
  MODE_OPTIONS,
  HEADING_CASE_OPTIONS,
  HEADING_FONTS,
  PRESETS,
  SHADOW_OPTIONS,
} from '../../lib/theme/options';

const HEX_RULE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function colorField(name: string, title: string, description: string) {
  return defineField({
    name,
    title,
    description,
    type: 'string',
    group: 'colours',
    components: { input: ColorInput },
    validation: (rule) =>
      rule.custom((value) => (!value || HEX_RULE.test(value) ? true : 'Use a colour code like #01411C')),
  });
}

/**
 * One single document: the whole look of the website and the brand kit.
 * Empty fields fall back to the chosen preset (and the preset to the current flag-green design).
 */
export const brandKit = defineType({
  name: 'brandKit',
  title: 'Designer (colours, fonts & brand kit)',
  type: 'document',
  groups: [
    { name: 'colours', title: 'Colours', default: true },
    { name: 'type', title: 'Fonts' },
    { name: 'style', title: 'Shape & style' },
    { name: 'brand', title: 'Logo & icons' },
  ],
  fields: [
    /* ---------- Colours ---------- */
    defineField({
      name: 'mode',
      title: 'Light or dark',
      description:
        'Dark makes the page background and cards dark with light text. The top bar, main picture area and footer are dark in both. Auto follows each visitor\'s phone/computer setting.',
      type: 'string',
      group: 'colours',
      initialValue: DEFAULT_MODE,
      options: { list: MODE_OPTIONS.map((o) => ({ title: o.title, value: o.id })), layout: 'radio', direction: 'horizontal' },
    }),
    defineField({
      name: 'preset',
      title: 'Colour preset',
      description:
        'Start here. A preset sets all the colours at once. To fine-tune, change a single colour below; leave a colour empty to use the preset colour.',
      type: 'string',
      group: 'colours',
      initialValue: DEFAULT_PRESET_ID,
      options: { list: PRESETS.map((p) => ({ title: p.title, value: p.id })), layout: 'radio' },
    }),
    defineField({
      name: 'colorsCsv',
      title: 'Colours as CSV (hex codes)',
      description:
        'Use a preset with one click, copy its codes, or paste your own 5 hex codes in this order: main, background, highlight, button, whatsapp.',
      type: 'string',
      group: 'colours',
      // Helper only: it fills the preset and colour fields below and stores nothing itself.
      components: { input: ColorsCsvInput },
    }),
    colorField(
      'primaryColor',
      'Main colour',
      'Header, footer, headings and text. Choose a DARK colour so text stays easy to read. Lighter and darker shades are made automatically.'
    ),
    colorField('backgroundColor', 'Page background', 'Usually a very light, almost white colour.'),
    colorField('accentColor', 'Highlight colour', 'Gold lines, small labels, icons and the keyboard focus ring.'),
    colorField('buttonColor', 'Main button colour', '"Request a Quote" and "Get Quote" buttons. Text on it is white.'),
    colorField('whatsappColor', 'WhatsApp button colour', 'WhatsApp buttons. Text on it is white.'),

    /* ---------- Fonts ---------- */
    defineField({
      name: 'headingFont',
      title: 'Headings font',
      type: 'string',
      group: 'type',
      initialValue: DEFAULT_HEADING_FONT,
      options: { list: HEADING_FONTS.map((f) => ({ title: f.title, value: f.id })), layout: 'radio' },
    }),
    defineField({
      name: 'headingCase',
      title: 'Headings style',
      type: 'string',
      group: 'type',
      initialValue: DEFAULT_HEADING_CASE,
      options: { list: HEADING_CASE_OPTIONS.map((o) => ({ title: o.title, value: o.id })), layout: 'radio' },
    }),
    defineField({
      name: 'bodyFont',
      title: 'Text font',
      description: 'Used for paragraphs, menus and buttons. Urdu pages always use Noto Nastaliq Urdu.',
      type: 'string',
      group: 'type',
      initialValue: DEFAULT_BODY_FONT,
      options: { list: BODY_FONTS.map((f) => ({ title: f.title, value: f.id })), layout: 'radio' },
    }),

    /* ---------- Shape & style ---------- */
    defineField({
      name: 'corners',
      title: 'Corners',
      description: 'Roundness of buttons, cards and photos.',
      type: 'string',
      group: 'style',
      initialValue: DEFAULT_CORNERS,
      options: { list: CORNER_OPTIONS.map((o) => ({ title: o.title, value: o.id })), layout: 'radio' },
    }),
    defineField({
      name: 'shadows',
      title: 'Shadows',
      description: 'Shadow under product cards and panels.',
      type: 'string',
      group: 'style',
      initialValue: DEFAULT_SHADOWS,
      options: { list: SHADOW_OPTIONS.map((o) => ({ title: o.title, value: o.id })), layout: 'radio' },
    }),
    defineField({
      name: 'texture',
      title: 'Brushed-metal texture on dark sections',
      type: 'boolean',
      group: 'style',
      initialValue: true,
    }),
    defineField({
      name: 'accentRule',
      title: 'Short highlight line above section headings',
      type: 'boolean',
      group: 'style',
      initialValue: true,
    }),
    defineField({
      name: 'rivets',
      title: 'Small rivet dots on cards',
      type: 'boolean',
      group: 'style',
      initialValue: true,
    }),

    /* ---------- Logo & icons ---------- */
    defineField({
      name: 'logo',
      title: 'Logo (top bar and footer)',
      description:
        'Shown on the dark top bar and footer, so a light or gold logo works best. Square or round. If empty, the logo from "Site settings" is used.',
      type: 'image',
      group: 'brand',
    }),
    defineField({
      name: 'favicon',
      title: 'Browser tab icon (favicon)',
      description: 'Small square icon shown in the browser tab and on phone home screens. At least 512×512 px, PNG.',
      type: 'image',
      group: 'brand',
    }),
    defineField({
      name: 'shareImage',
      title: 'Share picture (WhatsApp / Facebook link preview)',
      description: 'Picture shown when someone shares a link to the website. 1200×630 px works best.',
      type: 'image',
      group: 'brand',
      options: { hotspot: true },
    }),
  ],
  preview: { prepare: () => ({ title: 'Designer' }) },
});
