'use client';

import { createContext, useContext } from 'react';

// Gives the shared explorer components the data of the city they show (stops, food, rates, ...).
const CityContext = createContext(null);
export const CityProvider = CityContext.Provider;
export function useCity() {
  const c = useContext(CityContext);
  if (!c) throw new Error('useCity must be used inside <CityExplorer>');
  return c;
}
