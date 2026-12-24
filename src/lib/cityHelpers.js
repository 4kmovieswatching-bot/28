// Pure helpers shared by the city explorer pages (Surat, Ahmedabad, ...). No React.
// Everything that depends on a city comes from the city data object passed to createCityHelpers.
const enc = encodeURIComponent;
const clean = (s) => (s || '').trim();
const num = (x) => Math.max(0, Number(x) || 0);

/** Rupees in Indian digit grouping, e.g. 4810 -> "₹4,810". */
export const inr = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');

/** Google Maps search for any text. */
export const mapsSearchUrl = (q) => 'https://www.google.com/maps/search/?api=1&query=' + enc(q);

/** Google Maps directions to one stop. The origin is the visitor's own starting point. */
export function singleStopUrl(query, start) {
  const o = clean(start);
  return 'https://www.google.com/maps/dir/?api=1' + (o ? '&origin=' + enc(o) : '') + '&destination=' + enc(query) + '&travelmode=driving';
}

/** One Google Maps route through a list of stops. With no starting point, the first stop is the origin. */
export function routeUrl(stops, start) {
  if (!stops || !stops.length) return '';
  const o = clean(start);
  const origin = o ? o : stops[0].mapQuery;
  const via = o ? stops.slice(0, -1) : stops.slice(1, -1);
  const destination = stops[stops.length - 1].mapQuery;
  return (
    'https://www.google.com/maps/dir/?api=1&origin=' + enc(origin) +
    '&destination=' + enc(destination) +
    (via.length ? '&waypoints=' + via.map((s) => enc(s.mapQuery)).join('|') : '') +
    '&travelmode=driving'
  );
}

/** Helpers bound to one city's data. */
export function createCityHelpers(city) {
  const { RATES, TICKET_ITEMS, CITY_META, completeRouteStops } = city;
  const completeRouteUrl = (start) => routeUrl(completeRouteStops(), start);
  const staySearchUrl = (start) => mapsSearchUrl('hotels near ' + (clean(start) || CITY_META.mapsQuerySuffix));

  /**
   * Budget. Tickets use only the official rates in RATES (one entry per TICKET_ITEMS id).
   * Food, local transport and shopping are only what the visitor types in. Shopping is for the whole trip.
   */
  function calcBudget(b) {
    const adults = Math.max(1, Math.floor(num(b.adults)));
    const children = Math.floor(num(b.children));
    const seniors = Math.floor(num(b.seniors));
    const days = Math.max(1, Math.floor(num(b.days)));
    const selected = b.tickets || {};
    const byId = {};
    let tickets = 0;
    for (const item of TICKET_ITEMS) {
      const rate = RATES[item.id] || { adult: 0, child: 0, senior: 0 };
      const cost = selected[item.id]
        ? adults * (rate.adult || 0) + children * (rate.child || 0) + seniors * (rate.senior ?? rate.adult ?? 0)
        : 0;
      byId[item.id] = cost;
      tickets += cost;
    }
    const people = adults + children + seniors;
    const food = people * num(b.meal) * days;
    const transport = num(b.transport) * days;
    const shopping = num(b.shopping);
    const total = tickets + food + transport + shopping;
    return { people, days, ...byId, tickets, food, transport, shopping, total, perPerson: Math.round(total / Math.max(1, people)) };
  }

  return { singleStopUrl, routeUrl, completeRouteUrl, staySearchUrl, mapsSearchUrl, calcBudget, inr };
}
