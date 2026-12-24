// 404 for any URL that matches no page (for example /abc and /gu/abc).
// The site has two root layouts (English and Gujarati), so Next.js needs this file (experimental.globalNotFound in next.config.mjs).
// It reuses the same site shell, so the header, footer and the Gujarati / English switch look the same as on other pages.
import RootShell, { siteViewport } from '../lib/RootShell';
import { NotFoundView } from '../components/simple';

export const metadata = {
  title: 'Page not found | Gujarat Travel Assistant',
  robots: { index: false, follow: false },
};
export const viewport = siteViewport;

export default function GlobalNotFound() {
  return (
    <RootShell lang="en" afterLoad>
      <NotFoundView />
    </RootShell>
  );
}
