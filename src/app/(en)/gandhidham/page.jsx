import '../city-explorer.css';
import GandhidhamExplorer from '../../../components/GandhidhamExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Gandhidham Explorer – Gandhi Samadhi, Purneshwar & Kutch Gateway Itinerary',
  description: "Gandhidham Explorer: Gandhi Samadhi, Purneshwar Mahadev Temple, local temples and gardens, port-access notes and optional Anjar, Bhadreshwar and Kutch excursions, with a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.",
  path: '/gandhidham',
});

export default function Page() {
  return <GandhidhamExplorer />;
}
