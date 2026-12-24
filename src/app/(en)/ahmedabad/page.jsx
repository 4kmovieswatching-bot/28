import '../city-explorer.css';
import AhmedabadExplorer from '../../../components/AhmedabadExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Ahmedabad Explorer – 2-day itinerary plus an extended day',
  description: 'A first-time visitor plan for Ahmedabad: old city heritage, Sabarmati Ashram, Sabarmati Riverfront and Kankaria, an extended Architecture & Science day, local food, and a budget estimator. English and Gujarati.',
  path: '/ahmedabad',
});

export default function Page() {
  return <AhmedabadExplorer />;
}
