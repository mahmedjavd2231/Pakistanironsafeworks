import { notFound } from 'next/navigation';

/**
 * Any unknown address (e.g. /some-old-link) shows the site's own 404 page inside the normal
 * layout (header, footer, correct language) instead of a bare browser error page.
 */
export default function CatchAllPage() {
  notFound();
}
