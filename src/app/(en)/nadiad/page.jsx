import '../city-explorer.css';
import NadiadExplorer from '../../../components/NadiadExplorer';
import { pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata({
  title: 'Nadiad Explorer – Santram Mandir, Heritage & Kheda Itinerary',
  description: 'Nadiad Explorer: Santram Mandir, Sardar Patel birthplace, Govardhanram Smruti Mandir, temples, historic gates, Kheda district excursions (Vadtal, Dakor, Galteshwar) and a budget estimator. Details not on an official page are shown as Verification Pending. English and Gujarati.',
  path: '/nadiad',
});

export default function Page() {
  return <NadiadExplorer />;
}
