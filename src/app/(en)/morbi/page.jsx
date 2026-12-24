import '../city-explorer.css';
import MorbiExplorer from '../../../components/MorbiExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Morbi Explorer – Heritage, Palaces & Ceramics Itinerary',
  description: 'Morbi Explorer: Nehru Gate, Green Chowk, Mani Mandir, Wellingdon Secretariat, Darbargadh and New Palace (exterior notes), Kuber Vav, temples, ceramic industry note, Wankaner, Tankara, Halvad, Matel and Rampara excursions and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/morbi',
});

export default function Page() {
  return <MorbiExplorer />;
}
