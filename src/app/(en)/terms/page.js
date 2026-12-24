import { pageMetadata } from '../../../lib/seo';
import { pageDescriptions } from '../../../data/seo-descriptions';
import { TermsPage } from '../../../components/extra-pages';

export const metadata = pageMetadata({
  title: 'Terms of use – ઉપયોગની શરતો',
  description: pageDescriptions['terms'],
  path: '/terms',
});

export default function Page() {
  return <TermsPage />;
}
