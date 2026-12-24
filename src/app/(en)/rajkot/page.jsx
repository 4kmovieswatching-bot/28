import '../city-explorer.css';
import RajkotExplorer from '../../../components/RajkotExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Rajkot Explorer – 2-day city itinerary',
  description: 'A first-time visitor plan for Rajkot: Kaba Gandhi No Delo, Mahatma Gandhi Museum, Watson Museum, Regional Science Centre, Rotary Dolls Museum, Aji Dam, local Kathiyawadi food, optional day trips to Gondal, Virpur, Khambhalida, and a budget estimator. English and Gujarati.',
  path: '/rajkot',
});

export default function Page() {
  return <RajkotExplorer />;
}
