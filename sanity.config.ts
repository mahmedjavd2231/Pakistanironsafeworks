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
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
});
