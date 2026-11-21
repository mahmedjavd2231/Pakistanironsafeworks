import { defineField, defineType } from 'sanity';

/** One single document: the logo and the main picture of the website. */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings (logo & main picture)',
  type: 'document',
  fields: [
    defineField({
      name: 'logo',
      title: 'Logo (small icon in the top bar and footer)',
      description: 'Square or round icon works best. PNG, SVG or JPG.',
      type: 'image',
    }),
    defineField({
      name: 'heroImage',
      title: 'Main picture (home page and About page)',
      description: 'A wide landscape photo of your showroom or safes (about 4:3).',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});
