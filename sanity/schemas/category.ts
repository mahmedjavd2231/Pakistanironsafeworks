import { defineField, defineType } from 'sanity';

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name (English)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'name_ur', title: 'Name (Urdu)', type: 'string' }),
    defineField({
      name: 'slug',
      title: 'Web address part',
      description: 'Click Generate. This becomes the link, e.g. /products/safes. Do not change it later.',
      type: 'slug',
      options: { source: 'name', maxLength: 60 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', title: 'Short introduction (English)', type: 'text', rows: 3 }),
    defineField({ name: 'intro_ur', title: 'Short introduction (Urdu)', type: 'text', rows: 3 }),
    defineField({
      name: 'image',
      title: 'Category photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'order',
      title: 'Position',
      description: 'Small number shows first (1, 2, 3...).',
      type: 'number',
    }),
  ],
  orderings: [{ title: 'Position', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'name', subtitle: 'name_ur', media: 'image' },
  },
});
