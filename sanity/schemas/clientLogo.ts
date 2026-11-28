import { defineField, defineType } from 'sanity';

/**
 * One client logo in the strip under the home page hero.
 * Add a logo with "+", remove it with ⋯ → Delete, or untick "Show on website" to hide it for now.
 * Only add real clients who are happy for their logo to be shown.
 */
export const clientLogo = defineType({
  name: 'clientLogo',
  title: 'Client logo',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Client name',
      description: 'Used for screen readers and search engines (e.g. the company name). Not shown on the page.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      description: 'PNG or SVG with a transparent background works best. Wide logos look best (about 3:1).',
      type: 'image',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Client website (optional)',
      description: 'If filled, the logo links to this website.',
      type: 'url',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'visible',
      title: 'Show on website',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'sortOrder',
      title: 'Order',
      description: 'Smaller numbers are shown first (1, 2, 3 …).',
      type: 'number',
    }),
  ],
  orderings: [
    { title: 'Order', name: 'sortOrderAsc', by: [{ field: 'sortOrder', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'name', media: 'logo', visible: 'visible', sortOrder: 'sortOrder' },
    prepare: ({ title, media, visible, sortOrder }) => ({
      title,
      media,
      subtitle: [visible === false ? 'Hidden' : 'Shown', sortOrder != null ? `Order ${sortOrder}` : null]
        .filter(Boolean)
        .join(' · '),
    }),
  },
});
