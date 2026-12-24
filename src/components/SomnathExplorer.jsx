'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/somnathData';

// This city's explorer page. All behaviour lives in the shared CityExplorer; only the data differs.
export default function SomnathExplorer() {
  return <CityExplorer city={city} />;
}
