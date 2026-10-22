/**
 * The admin panel (Sanity Studio) lives at https://pakistanironsafeworks.com/studio
 * Only people invited in the Sanity project can log in.
 */
import { NextStudio } from 'next-sanity/studio';
import config from '../../../sanity.config';

export const dynamic = 'force-static';

export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  return <NextStudio config={config} />;
}
