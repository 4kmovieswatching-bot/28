import '../city-explorer.css';
import BhavnagarExplorer from '../../../components/BhavnagarExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Bhavnagar Explorer – City & Excursion Itinerary',
  description: 'Bhavnagar Explorer with heritage stops, separate Velavadar and Palitana excursions, optional Gopnath and Nishkalank Mahadev tide notices, and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/bhavnagar',
});

export default function Page() {
  return <BhavnagarExplorer />;
}
