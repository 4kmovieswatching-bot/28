import { pageMetadata } from '../../../lib/seo';
import { CitiesPage } from '../../../components/cities';

export const metadata = pageMetadata({
  title: 'Explore by City – શહેર પ્રમાણે એક્સપ્લોર',
  description: 'City guides for Gujarat: Surat, Ahmedabad and Vadodara day-wise itineraries, local food and budget estimators. English and Gujarati.',
  path: '/cities',
});

export default function Page() {
  return <CitiesPage />;
}
