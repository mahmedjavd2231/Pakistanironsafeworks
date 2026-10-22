import { defineField, defineType } from 'sanity';

export const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Gallery photo',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title (English)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'title_ur', title: 'Title (Urdu)', type: 'string' }),
    defineField({
      name: 'category',
      title: 'Group',
      type: 'string',
      options: {
        list: [
          { title: 'Showroom', value: 'showroom' },
          { title: 'Workshop', value: 'workshop' },
          { title: 'Safes & vaults', value: 'safes' },
          { title: 'Lockers & cabinets', value: 'lockers' },
          { title: 'Installations', value: 'installations' },
        ],
      },
      initialValue: 'showroom',
    }),
    defineField({ name: 'caption', title: 'Caption (English)', type: 'string' }),
    defineField({
      name: 'sortOrder',
      title: 'Position (optional)',
      description: 'Small number shows first. Leave empty to show newest first.',
      type: 'number',
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'category', media: 'image' } },
});
