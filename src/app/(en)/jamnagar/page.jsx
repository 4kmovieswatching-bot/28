import '../city-explorer.css';
import JamnagarExplorer from '../../../components/JamnagarExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Jamnagar Explorer – 2-day city itinerary',
  description: 'A first-time visitor plan for Jamnagar: Lakhota Lake and Archaeological Museum, Bala Hanuman Temple, Khambhalia Gate, Mandvi Tower, Pratap Vilas Palace (exterior), optional Khijadiya Bird Sanctuary and Marine National Park trips, local markets, and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/jamnagar',
});

export default function Page() {
  return <JamnagarExplorer />;
}
