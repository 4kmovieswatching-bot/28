import '../city-explorer.css';
import SuratExplorer from '../../../components/SuratExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Surat Explorer – 2-day itinerary plus an optional day',
  description: 'A first-time visitor plan for Surat: old city heritage, modern Surat and Dumas, an optional nature day, local food, and a budget estimator. English and Gujarati.',
  path: '/surat',
});

export default function Page() {
  return <SuratExplorer />;
}
