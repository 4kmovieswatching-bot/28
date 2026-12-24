import '../city-explorer.css';
import SomnathExplorer from '../../../components/SomnathExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Somnath Explorer – City & Pilgrimage Itinerary',
  description: 'Somnath Explorer: Somnath Mahadev Mandir, Triveni Sangam, Bhalka Tirth, Prabhas Patan Museum, optional coastal stops, local food and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/somnath',
});

export default function Page() {
  return <SomnathExplorer />;
}
