import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * One single document: the slides of the home page hero (the big product picker).
 * Add a slide to show it, remove one to hide it, drag to reorder.
 */
export const heroSlides = defineType({
  name: 'heroSlides',
  title: 'Home hero slides',
  type: 'document',
  fields: [
    defineField({
      name: 'slides',
      title: 'Slides (in order)',
      description: 'Each slide is one product or category. Drag to reorder. ⋯ → Delete removes a slide.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'heroSlide',
          fields: [
            defineField({ name: 'name', title: 'Name (big text)', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'category', title: 'Category label', type: 'string' }),
            defineField({ name: 'short', title: 'Short description', type: 'text', rows: 2 }),
            defineField({
              name: 'href',
              title: 'Link (page path)',
              description: 'e.g. /products/safes/heavy-duty-iron-safe',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'photo',
              title: 'Photo',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Photo description', type: 'string' })],
            }),
            defineField({
              name: 'cutout',
              title: 'Cut-out photo (background removed, optional)',
              description: 'A transparent PNG or WebP. If empty, the framed photo is used.',
              type: 'image',
            }),
          ],
          preview: { select: { title: 'name', media: 'photo' } },
        }),
      ],
    }),
  ],
});
