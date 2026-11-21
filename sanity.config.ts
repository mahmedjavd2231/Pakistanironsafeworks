import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './sanity/schemas';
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
            // "Site settings" is a single document (logo + main picture), not a list.
            S.listItem()
              .title('Site settings (logo & main picture)')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            ...S.documentTypeListItems().filter((item) => item.getId() !== 'siteSettings'),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
