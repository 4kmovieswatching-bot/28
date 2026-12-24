// The City Explorer pages and how their saved stops are stored.
// Saved city stops now live in the shared My Trip store (lib/trip.js). The old per-city keys below
// are only read once, to move earlier saves across.
export const CITY_SLUGS = ['ahmedabad', 'anand', 'bhavnagar', 'bhuj', 'dwarka', 'gandhidham', 'gandhinagar', 'jamnagar', 'junagadh', 'morbi', 'nadiad', 'navsari', 'rajkot', 'somnath', 'surat', 'vadodara'];

export const legacyKey = (slug) => `gujarat_travel_my_trip_${slug}_v1`;

// City data is loaded only when needed (migration, My Trip page), so it is not part of every page.
const LOADERS = {
  ahmedabad: () => import('../data/ahmedabadData'),
  anand: () => import('../data/anandData'),
  bhavnagar: () => import('../data/bhavnagarData'),
  bhuj: () => import('../data/bhujData'),
  dwarka: () => import('../data/dwarkaData'),
  gandhidham: () => import('../data/gandhidhamData'),
  gandhinagar: () => import('../data/gandhinagarData'),
  jamnagar: () => import('../data/jamnagarData'),
  junagadh: () => import('../data/junagadhData'),
  morbi: () => import('../data/morbiData'),
  nadiad: () => import('../data/nadiadData'),
  navsari: () => import('../data/navsariData'),
  rajkot: () => import('../data/rajkotData'),
  somnath: () => import('../data/somnathData'),
  surat: () => import('../data/suratData'),
  vadodara: () => import('../data/vadodaraData'),
};

export const loadCityData = (slug) => (LOADERS[slug] ? LOADERS[slug]() : Promise.resolve(null));
