import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './sanity/schemas';
import { DesignerPreview } from './sanity/components/DesignerPreview';
import { SANITY_DATASET, SANITY_PROJECT_ID } from './lib/sanity/config';

/** Sanity Studio = the admin panel, available at /studio on the website. */
export default defineConfig({
  name: 'default',
  title: 'Pakistan Iron Safe Works',
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // "Designer" is a single document: colours, fonts, shape and brand kit, with a live preview.
            S.listItem()
              .title('Designer (colours, fonts & brand kit)')
              .id('brandKit')
              .child(
                S.document()
                  .schemaType('brandKit')
                  .documentId('brandKit')
                  .title('Designer')
                  .views([
                    S.view.form().title('Edit').id('edit'),
                    S.view.component(DesignerPreview).title('Live preview').id('preview'),
                  ])
              ),
            // "Site settings" is a single document (logo + main picture), not a list.
            S.listItem()
              .title('Site settings (logo & main picture)')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            // "About page" is a single document: its photos, start year and the owner's message.
            S.listItem()
              .title('About page (photos & story)')
              .id('aboutPage')
              .child(S.document().schemaType('aboutPage').documentId('aboutPage').title('About page')),
            // Home hero slides: the big product picker on the home page. Add, remove or reorder slides here.
            S.listItem()
              .title('Home hero slides (photos)')
              .id('heroSlides')
              .child(S.document().schemaType('heroSlides').documentId('heroSlides').title('Home hero slides')),
            // Client logos: the strip under the home page hero. "+" adds a logo, ⋯ → Delete removes it.
            S.listItem()
              .title('Client logos')
              .id('clientLogos')
              .child(
                S.documentTypeList('clientLogo')
                  .title('Client logos')
                  .defaultOrdering([{ field: 'sortOrder', direction: 'asc' }])
              ),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (item) => !['siteSettings', 'brandKit', 'clientLogo', 'aboutPage', 'heroSlides'].includes(item.getId() ?? '')
            ),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
