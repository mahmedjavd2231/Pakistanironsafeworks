import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * One single document: the photos and owner-supplied text of the About page.
 * Every field is optional. A section whose photos or text are empty is hidden on the website,
 * so nothing half-finished is ever shown.
 */
export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page (photos & story)',
  type: 'document',
  groups: [
    { name: 'top', title: 'Top of page', default: true },
    { name: 'workshop', title: 'Workshop photos' },
    { name: 'owner', title: "Owner's message" },
  ],
  fields: [
    defineField({
      name: 'heroPhoto',
      title: 'Main photo (top of the About page)',
      description:
        'A real photo of the shop front or showroom works best (landscape, about 4:3). If empty, the website main picture is used.',
      type: 'image',
      group: 'top',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'What is in the photo? (for Google and blind visitors)',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'establishedYear',
      title: 'Year the business started',
      description: 'Shown as "Since 19xx" at the top. Leave empty to hide it.',
      type: 'number',
      group: 'top',
      validation: (rule) => rule.integer().min(1900).max(new Date().getFullYear()),
    }),
    defineField({
      name: 'workshopPhotos',
      title: 'Workshop photos',
      description:
        'Real photos: work in progress, finished safes, lock fitting, the showroom. 3 or more look best. The first photo is shown largest. Leave empty to hide this section.',
      type: 'array',
      group: 'workshop',
      validation: (rule) => rule.max(9),
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'caption',
              title: 'Short caption (optional)',
              description: 'e.g. "Welding a safe body"',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'ownerQuote',
      title: "Owner's message",
      description:
        '2–3 true sentences in your own words: how and when the shop started, what you care about. Leave empty to hide this section.',
      type: 'text',
      rows: 4,
      group: 'owner',
      validation: (rule) => rule.max(400),
    }),
    defineField({
      name: 'ownerName',
      title: 'Name',
      type: 'string',
      group: 'owner',
    }),
    defineField({
      name: 'ownerRole',
      title: 'Role',
      description: 'e.g. Owner, Founder',
      type: 'string',
      group: 'owner',
      initialValue: 'Owner',
    }),
    defineField({
      name: 'ownerPhoto',
      title: 'Photo (optional)',
      type: 'image',
      group: 'owner',
      options: { hotspot: true },
    }),
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
});
