import '../city-explorer.css';
import NavsariExplorer from '../../../components/NavsariExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Navsari Explorer – Heritage, Dandi & South Gujarat Itinerary',
  description: 'Navsari Explorer: J.N. Tata Birthplace (Dasturwad), temples, Dudhia Talav, gardens, Dandi Beach and National Salt Satyagraha Memorial, Unai, Vansda National Park, Waghai and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/navsari',
});

export default function Page() {
  return <NavsariExplorer />;
}
