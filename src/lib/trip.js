'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getDestination } from '../data/destinations';
import { CITY_SLUGS, legacyKey, loadCityData } from './cityRegistry';

const K_TRIP = 'gta-trip';
const K_INFO = 'gta-tripinfo';
const K_ORIGIN = 'gta-origin';
const K_CITY = 'gta-trip-city';

export const TripContext = createContext({
  trip: [],
  cityStops: {},
  cityCount: 0,
  tripCount: 0,
  loaded: false,
  info: { date: '', trav: '' },
  origin: '',
  has: () => false,
  toggle: () => {},
  cityHas: () => false,
  cityToggle: () => {},
  cityAdd: () => {},
  cityRemove: () => {},
  cityClear: () => {},
  cityPrune: () => {},
  setInfo: () => {},
  setOrigin: () => {},
  saveTrip: () => false,
});

// Only known cities, only text ids, no duplicates, no empty cities.
function cleanCity(obj) {
  const out = {};
  if (!obj || typeof obj !== 'object') return out;
  for (const slug of CITY_SLUGS) {
    const list = obj[slug];
    if (!Array.isArray(list)) continue;
    const ids = Array.from(new Set(list.filter((x) => typeof x === 'string' && x)));
    if (ids.length) out[slug] = ids;
  }
  return out;
}

function readCity() {
  try {
    const raw = JSON.parse(localStorage.getItem(K_CITY) || 'null');
    return cleanCity(raw && raw.cities);
  } catch {
    return {};
  }
}

const writeCity = (cities) => localStorage.setItem(K_CITY, JSON.stringify({ v: 1, cities }));

// One-time move of the old per-city keys (gujarat_travel_my_trip_<city>_v1) into the shared store.
// Ids are checked against that city's own data; the old key is removed only after the new store was written.
async function migrateLegacy(current) {
  const merged = { ...current };
  const done = [];
  let changed = false;
  for (const slug of CITY_SLUGS) {
    let raw = null;
    try {
      raw = localStorage.getItem(legacyKey(slug));
    } catch {
      return { merged, changed, done };
    }
    if (raw === null) continue;
    let ids;
    try {
      ids = JSON.parse(raw);
    } catch {
      continue; // unreadable: leave the old key alone
    }
    if (!Array.isArray(ids)) {
      done.push(slug);
      continue;
    }
    let mod = null;
    try {
      mod = await loadCityData(slug);
    } catch {}
    if (!mod || !Array.isArray(mod.ALL_STOPS)) continue; // try again on the next visit
    const valid = new Set(mod.ALL_STOPS.map((s) => s.id));
    const keep = ids.filter((x) => typeof x === 'string' && valid.has(x));
    const union = Array.from(new Set([...(merged[slug] || []), ...keep]));
    if (union.length) merged[slug] = union;
    if (union.length !== (current[slug] || []).length) changed = true;
    done.push(slug);
  }
  return { merged, changed, done };
}

// "My trip": the destinations and the city-guide stops the visitor picked, the travel date and number of travellers.
// Saved only in this browser (localStorage). There is no server or account.
// Destinations are saved by destination slug; city stops by city slug + stop id, so the two kinds never mix.
export function TripProvider({ children }) {
  const [trip, setTrip] = useState([]);
  const [cityStops, setCityStops] = useState({});
  const [info, setInfoState] = useState({ date: '', trav: '' });
  const [origin, setOriginState] = useState('');
  const [loaded, setLoaded] = useState(false);
  // The text last read from / written to storage, so a change that came from another tab is never written back.
  const synced = useRef('');
  const serialize = (t, c, i, o) => JSON.stringify([t, c, i, o]);

  const readMain = useCallback(() => {
    let t = [];
    let i = { date: '', trav: '' };
    let o = '';
    try {
      const saved = JSON.parse(localStorage.getItem(K_TRIP) || '[]');
      if (Array.isArray(saved)) t = Array.from(new Set(saved.filter((x) => typeof x === 'string' && getDestination(x))));
      const ti = JSON.parse(localStorage.getItem(K_INFO) || 'null');
      if (ti) i = { date: ti.date || '', trav: ti.trav || '' };
      const ob = localStorage.getItem(K_ORIGIN);
      if (ob !== null) o = ob;
    } catch {}
    return { t, i, o };
  }, []);

  const apply = useCallback((t, c, i, o) => {
    synced.current = serialize(t, c, i, o);
    setTrip(t);
    setCityStops(c);
    setInfoState(i);
    setOriginState(o);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let cities = readCity();
      try {
        const { merged, changed, done } = await migrateLegacy(cities);
        if (changed || done.length) {
          writeCity(merged);
          cities = merged;
          done.forEach((slug) => localStorage.removeItem(legacyKey(slug)));
        }
      } catch {}
      if (cancelled) return;
      const m = readMain();
      apply(m.t, cities, m.i, m.o);
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [readMain, apply]);

  // Another tab changed the trip: follow it, so every open page shows the same count.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== null && ![K_TRIP, K_INFO, K_ORIGIN, K_CITY].includes(e.key)) return;
      const m = readMain();
      apply(m.t, readCity(), m.i, m.o);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [readMain, apply]);

  useEffect(() => {
    if (!loaded) return;
    const now = serialize(trip, cityStops, info, origin);
    if (now === synced.current) return;
    try {
      localStorage.setItem(K_TRIP, JSON.stringify(trip));
      localStorage.setItem(K_INFO, JSON.stringify(info));
      localStorage.setItem(K_ORIGIN, origin);
      writeCity(cityStops);
      synced.current = now;
    } catch {}
  }, [loaded, trip, cityStops, info, origin]);

  const has = useCallback((slug) => trip.includes(slug), [trip]);
  const toggle = useCallback((slug, force) => {
    setTrip((cur) => {
      const on = force === undefined ? !cur.includes(slug) : force;
      const rest = cur.filter((s) => s !== slug);
      return on ? [...rest, slug] : rest;
    });
  }, []);

  const cityHas = useCallback((slug, id) => (cityStops[slug] || []).includes(id), [cityStops]);
  const setCity = useCallback((slug, fn) => {
    if (!CITY_SLUGS.includes(slug)) return;
    setCityStops((cur) => {
      const next = Array.from(new Set(fn(cur[slug] || [])));
      const out = { ...cur };
      if (next.length) out[slug] = next;
      else delete out[slug];
      return out;
    });
  }, []);
  const cityToggle = useCallback((slug, id) => setCity(slug, (l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])), [setCity]);
  const cityAdd = useCallback((slug, ids) => setCity(slug, (l) => [...l, ...ids]), [setCity]);
  const cityRemove = useCallback((slug, id) => setCity(slug, (l) => l.filter((x) => x !== id)), [setCity]);
  const cityClear = useCallback((slug) => setCity(slug, () => []), [setCity]);
  // Drop ids that no longer exist in that city's data (keeps the counts honest if a stop is ever renamed).
  const cityPrune = useCallback((slug, validIds) => setCity(slug, (l) => l.filter((x) => validIds.has(x))), [setCity]);

  const setInfo = useCallback((next) => setInfoState({ date: next.date || '', trav: next.trav || '' }), []);
  const setOrigin = useCallback((o) => setOriginState(o), []);
  // Persist the current itinerary immediately when the visitor presses Save.
  const saveTrip = useCallback(() => {
    try {
      localStorage.setItem(K_TRIP, JSON.stringify(trip));
      localStorage.setItem(K_INFO, JSON.stringify(info));
      localStorage.setItem(K_ORIGIN, origin);
      writeCity(cityStops);
      return true;
    } catch {
      return false;
    }
  }, [trip, cityStops, info, origin]);

  const cityCount = useMemo(() => Object.values(cityStops).reduce((n, l) => n + l.length, 0), [cityStops]);
  const value = {
    trip, cityStops, cityCount, tripCount: trip.length + cityCount, loaded, info, origin,
    has, toggle, cityHas, cityToggle, cityAdd, cityRemove, cityClear, cityPrune, setInfo, setOrigin, saveTrip,
  };
  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export const useTrip = () => useContext(TripContext);
