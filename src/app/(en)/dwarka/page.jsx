import '../city-explorer.css';
import DwarkaExplorer from '../../../components/DwarkaExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Dwarka Explorer – Pilgrimage & Coastal Itinerary',
  description: 'Dwarka Explorer: Jagat Mandir (Dwarkadhish), Gomti Ghat, Sudama Setu, Dwarka Beach, Gita Mandir, Nageshwar Jyotirlinga, Bet Dwarka via Sudarshan Setu, optional district excursions and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/dwarka',
});

export default function Page() {
  return <DwarkaExplorer />;
}
