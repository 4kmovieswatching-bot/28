import '../city-explorer.css';
import JunagadhExplorer from '../../../components/JunagadhExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Junagadh Explorer – Girnar, Heritage & Wildlife Itinerary',
  description: 'Junagadh Explorer: Uparkot Fort, Ashoka Rock Edicts, Mahabat Maqbara, Girnar Parvat and Ropeway, Bhavnath, Damodar Kund, Sakkarbaug Zoo, optional district excursions and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/junagadh',
});

export default function Page() {
  return <JunagadhExplorer />;
}
