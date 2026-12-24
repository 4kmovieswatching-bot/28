import '../city-explorer.css';
import VadodaraExplorer from '../../../components/VadodaraExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Vadodara Explorer – 2-day itinerary plus an optional excursion day',
  description: 'A first-time visitor plan for Vadodara: Laxmi Vilas Palace, Sayaji Baug, Sursagar Lake, Old City heritage, optional Champaner-Pavagadh excursion, Dabhoi & Vadhvana day trips, local food, and a budget estimator. English and Gujarati.',
  path: '/vadodara',
});

export default function Page() {
  return <VadodaraExplorer />;
}
