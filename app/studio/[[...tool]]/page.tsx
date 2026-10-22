/**
 * The admin panel (Sanity Studio) lives at https://pakistanironsafeworks.com/studio
 * Only people invited in the Sanity project can log in.
 */
import Studio from './Studio';

export const dynamic = 'force-static';

export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  return <Studio />;
}
