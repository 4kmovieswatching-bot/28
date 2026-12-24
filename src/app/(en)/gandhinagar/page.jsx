import '../city-explorer.css';
import GandhinagarExplorer from '../../../components/GandhinagarExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Gandhinagar Explorer – 2-day city itinerary',
  description: 'Gandhinagar Explorer with BAPS Akshardham, Dandi Kutir, Indroda Nature Park, Adalaj Ni Vav, Sant Sarovar Dam, optional outings and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/gandhinagar',
});

export default function Page() {
  return <GandhinagarExplorer />;
}
