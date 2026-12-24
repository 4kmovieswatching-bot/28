import '../city-explorer.css';
import AnandExplorer from '../../../components/AnandExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Anand Explorer – Amul, Karamsad & Heritage Itinerary',
  description: 'Anand Explorer: Dairy Museum & Amul Dairy Factory guided walk, Sardar Patel memorial and Sardar House in Karamsad, BAPS and other temples, district excursions (Vadtal, Bochasan, Umreth, Ralej, Sojitra, Khambhat) and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/anand',
});

export default function Page() {
  return <AnandExplorer />;
}
