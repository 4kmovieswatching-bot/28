import '../city-explorer.css';
import BhujExplorer from '../../../components/BhujExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Bhuj Explorer – Palaces, Museums, Smritivan & Kutch Gateway Itinerary',
  description: "Bhuj Explorer: Aina Mahal, Prag Mahal, Kutch Museum, Hamirsar Lake, Smritivan Earthquake Memorial, Regional Science Centre, Sharad Baug and separate Kutch excursions (White Rann, Hodka, Mandvi, Dholavira, Lakhpat), with a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.",
  path: '/bhuj',
});

export default function Page() {
  return <BhujExplorer />;
}
