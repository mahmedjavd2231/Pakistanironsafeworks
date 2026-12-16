import { defineArrayMember, defineField, defineType } from 'sanity';
import { Model3dInput } from '../components/Model3dInput';

const TAG_OPTIONS = [
  { title: 'Fire-resistant', value: 'fire-resistant' },
  { title: 'Burglary-resistant', value: 'burglary-resistant' },
  { title: 'Custom size', value: 'custom-size' },
  { title: 'Digital lock', value: 'digital-lock' },
  { title: 'Key lock', value: 'key-lock' },
  { title: 'Heavy-duty', value: 'heavy-duty' },
  { title: 'Bulk orders', value: 'bulk-orders' },
];

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  groups: [
    { name: 'main', title: 'Main', default: true },
    { name: 'details', title: 'Details' },
    { name: 'photos', title: 'Photos' },
    { name: 'model3d', title: '3D model' },
    { name: 'settings', title: 'Settings' },
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Product name (English)',
      type: 'string',
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address part',
      description: 'Click Generate. This becomes the link to this product. Do not change it after publishing.',
      type: 'slug',
      group: 'main',
      options: { source: 'name', maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'short',
      title: 'One-line description (English)',
      type: 'text',
      rows: 2,
      group: 'main',
      validation: (rule) => rule.required().max(200),
    }),

    defineField({ name: 'description', title: 'Full description (English)', type: 'text', rows: 5, group: 'details' }),
    defineField({
      name: 'features',
      title: 'Key features (English)',
      description: 'Add one point per line.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      group: 'details',
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { list: TAG_OPTIONS, layout: 'grid' },
      group: 'details',
    }),
    defineField({
      name: 'specs',
      title: 'Specifications',
      description: 'For example: Outer size = 36 x 24 x 18 in. Only add facts you are sure about.',
      type: 'array',
      group: 'details',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'spec',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'value', title: 'Value', type: 'string', validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        }),
      ],
    }),

    defineField({
      name: 'images',
      title: 'Photos',
      description: 'Add as many photos as you like: drop several files here at once. The first photo is the main one; visitors slide to see the rest. Drag photos to change the order.',
      type: 'array',
      options: { layout: 'grid' },
      group: 'photos',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Photo description (English)',
              description: 'Short description, e.g. "Heavy-duty iron safe, door open".',
              type: 'string',
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: 'model3d',
      title: '3D model on the product page',
      description:
        'Use the 3D editor below exactly like Design Your Own. Every change is saved here and written into Specs automatically. Remember to Publish.',
      type: 'object',
      group: 'model3d',
      options: { collapsible: false },
      components: { input: Model3dInput },
      fields: [
        defineField({ name: 'enabled', title: 'Show the 3D model on the website', type: 'boolean', initialValue: true }),
        defineField({ name: 'type', title: 'Model', type: 'string', readOnly: true }),
        defineField({ name: 'h', title: 'Height (inches)', type: 'number', readOnly: true }),
        defineField({ name: 'w', title: 'Width (inches)', type: 'number', readOnly: true }),
        defineField({ name: 'd', title: 'Depth (inches)', type: 'number', readOnly: true }),
        defineField({ name: 'lock', title: 'Main lock', type: 'string', readOnly: true }),
        defineField({ name: 'colour', title: 'Colour', type: 'string', readOnly: true }),
        defineField({ name: 'design', title: 'Saved design', type: 'text', readOnly: true, hidden: true }),
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Show on the home page',
      type: 'boolean',
      initialValue: false,
      group: 'settings',
    }),
    defineField({
      name: 'customSize',
      title: 'Custom size available',
      type: 'boolean',
      initialValue: true,
      group: 'settings',
    }),
    defineField({
      name: 'priceNote',
      title: 'Price text',
      description: 'Shown on the product page. Example: "Price on request" or "From Rs. 85,000".',
      type: 'string',
      initialValue: 'Price on request',
      group: 'settings',
    }),
    defineField({
      name: 'status',
      title: 'Visibility',
      description: 'Choose Hidden to keep it off the website without deleting it.',
      type: 'string',
      options: {
        list: [
          { title: 'Visible on website', value: 'published' },
          { title: 'Hidden', value: 'draft' },
        ],
        layout: 'radio',
      },
      initialValue: 'published',
      group: 'settings',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Position (optional)',
      description: 'Small number shows first (1, 2, 3...). Leave empty to show newest last.',
      type: 'number',
      group: 'settings',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'category.name', media: 'images.0' },
  },
});
