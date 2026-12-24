'use client';

// Budget calculator, Food finder, Travel facilities, Travel safety.
import { useEffect, useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { useTrip } from '../lib/trip';
import { calcBudget } from '../lib/budget';
import { inr, mapsSearch, tp } from '../lib/format';
import { destinations } from '../data/destinations';
import { foodCategories, facilityTypes, emergencyNumbers, restaurants } from '../data/food-facilities';
import { safety } from '../data/safety';
import { Banner, FacilityChips, Section } from './ui';

const EMPTY = { travellers: '', days: '', km: '', mileage: '', fuelPrice: '', transport: '', nights: '', rooms: '', hotel: '', food: '', tickets: '' };
// Illustrative numbers only (from the business report's calculator example) – not real prices.
const EXAMPLE = { travellers: '4', days: '2', km: '300', mileage: '15', fuelPrice: '100', transport: '', nights: '1', rooms: '1', hotel: '3000', food: '250', tickets: '1000' };
const FIELDS = [
  ['travellers', 'travellers'],
  ['days', 'daysLbl'],
  ['km', 'kmLbl'],
  ['mileage', 'mileageLbl'],
  ['fuelPrice', 'fuelPriceLbl'],
  ['transport', { gu: 'અન્ય મુસાફરી ખર્ચ: ટોલ, પાર્કિંગ, ટેક્સી/બસ (₹)', en: 'Other transport: toll, parking, taxi / bus (₹)' }],
  ['nights', 'nightsLbl'],
  ['rooms', 'roomsLbl'],
  ['hotel', 'hotelLbl'],
  ['food', 'foodLbl'],
  ['tickets', 'ticketsLbl'],
];

export function BudgetPage() {
  const { t, tx } = useLang();
  const L = (x) => (typeof x === 'string' ? t(x) : tx(x));
  const { info } = useTrip();
  const [v, setV] = useState(EMPTY);
  const [travellerPrefillDismissed, setTravellerPrefillDismissed] = useState(false);
  // Travellers chosen in the home search box are used as a starting value until the visitor edits/resets the form.
  const shown = !travellerPrefillDismissed && v.travellers === '' && info.trav ? { ...v, travellers: String(info.trav) } : v;
  const r = calcBudget(Object.fromEntries(Object.entries(shown).map(([k, x]) => [k, Number(x) || 0])));
  const rows = [
    ['fuelCost', r.fuel],
    [{ gu: 'અન્ય મુસાફરી ખર્ચ', en: 'Other transport' }, r.transport],
    ['hotelCost', r.hotel],
    ['foodCost', r.food],
    ['ticketCost', r.tickets],
  ];
  return (
    <>
      <Banner title={t('calcTitle')} subtitle={t('calcSub')} />
      <div className="wrap pg-budget" style={{ padding: '30px 16px' }}>
        <div className="two">
          <form className="card" onSubmit={(e) => e.preventDefault()}>
            <div className="form">
              {FIELDS.map(([key, label]) => (
                <label key={key}>
                  {L(label)}
                  <input type="number" min="0" step="any" inputMode="decimal" value={shown[key]} onChange={(e) => { setTravellerPrefillDismissed(true); setV({ ...shown, [key]: e.target.value }); }} />
                </label>
              ))}
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn alt" onClick={() => { setTravellerPrefillDismissed(true); setV(EXAMPLE); }}>
                {t('fillExample')}
              </button>
              <button type="button" className="btn alt" onClick={() => { setTravellerPrefillDismissed(true); setV(EMPTY); }}>
                {t('resetBtn')}
              </button>
            </div>
          </form>
          <section className="res" aria-live="polite">
            <h2>{t('resultsHeading')}</h2>
            <dl>
              {rows.map(([label, value]) => (
                <div className="r" key={typeof label === 'string' ? label : label.en}>
                  <dt>{L(label)}</dt>
                  <dd>{inr(value)}</dd>
                </div>
              ))}
            </dl>
            <div className="r">
              <b>{t('totalCost')}</b>
              <span className="tot">{inr(r.total)}</span>
            </div>
            <div className="r" style={{ marginTop: 4 }}>
              <span>{t('perPerson')}</span>
              <b>{inr(r.per)}</b>
            </div>
            <p style={{ fontSize: 12, opacity: 0.75 }}>{t('calcDisclaimer')}</p>
          </section>
        </div>
      </div>
    </>
  );
}

const FOOD_GROUPS = [
  { id: 'all', label: { gu: 'બધા', en: 'All' } },
  { id: 'gujarati', label: { gu: 'ગુજરાતી અને સાત્વિક', en: 'Gujarati & Satvik' } },
  { id: 'quick', label: { gu: 'ઝડપી નાસ્તો અને કેફે', en: 'Quick bites & cafés' } },
  { id: 'global', label: { gu: 'ભારતીય, વૈશ્વિક અને નોન-વેજ', en: 'Indian, global & non-veg' } },
];

/** Category photo. Falls back to a plain banner if the image is missing or fails to load. */
function FoodPhoto({ src }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) return <div className="food-ph" role="presentation" aria-hidden="true">🍽️</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="food-ph" src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} />;
}

export function FoodPage() {
  const { t, tx, date } = useLang();
  const [place, setPlace] = useState('');
  const [fq, setFq] = useState('');
  const [group, setGroup] = useState('all');
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 320);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const needle = fq.trim().toLowerCase();
  const cats = foodCategories.filter((c) => (group === 'all' || c.group === group) && (!needle || (c.title.en + ' ' + c.title.gu).toLowerCase().includes(needle)));
  return (
    <>
      <Banner title={t('foodTitle')} subtitle={t('foodSub')} />
      <div className="wrap pg-food" style={{ padding: '30px 16px' }}>
        <div className="card stack" style={{ marginBottom: 18 }}>
          <h2 style={{ margin: 0 }}>{tx({ gu: 'આ પેજ કેવી રીતે કામ કરે છે', en: 'How this page works' })}</h2>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            <li>{tx({ gu: 'નીચે સ્થળ પસંદ કરો.', en: 'Choose a place below.' })}</li>
            <li>{tx({ gu: 'ભોજનનો પ્રકાર પસંદ કરી “Google Mapsમાં શોધો” દબાવો.', en: 'Pick a type of food and press “Search on Google Maps”.' })}</li>
            <li>{tx({ gu: 'રેસ્ટોરન્ટ, રેટિંગ, સરનામાં અને સમય Google Maps બતાવે છે. તે અમારી ચકાસેલી યાદી નથી, તેથી જતાં પહેલાં ત્યાં જ ખાતરી કરો.', en: 'Google Maps shows the restaurants, ratings, addresses and opening hours. These are not our own verified listings, so confirm details there before you go.' })}</li>
          </ol>
        </div>
        <label style={{ maxWidth: 340 }}>
          {t('foodNearLbl')}
          <select value={place} onChange={(e) => setPlace(e.target.value)}>
            <option value="">{tx({ gu: 'સ્થળ પસંદ કરો', en: 'Select a place' })}</option>
            <option value="Gujarat">{tx({ gu: 'ગુજરાત', en: 'Gujarat' })}</option>
            <option value="Ahmedabad">{tx({ gu: 'અમદાવાદ', en: 'Ahmedabad' })}</option>
            <option value="Surat">{t('surat')}</option>
            <option value="Vadodara">{tx({ gu: 'વડોદરા', en: 'Vadodara' })}</option>
            <option value="Rajkot">{tx({ gu: 'રાજકોટ', en: 'Rajkot' })}</option>
            <option value="Bhavnagar">{tx({ gu: 'ભાવનગર', en: 'Bhavnagar' })}</option>
            <option value="Bhuj">{tx({ gu: 'ભુજ', en: 'Bhuj' })}</option>
            <option value="Jamnagar">{tx({ gu: 'જામનગર', en: 'Jamnagar' })}</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.mapsQuery}>
                {tp(tx(d.name))}
              </option>
            ))}
          </select>
        </label>
        <div className="tf-controls">
          <input type="search" className="tf-search" value={fq} onChange={(e) => setFq(e.target.value)} placeholder={tx({ gu: 'ભોજનનો પ્રકાર શોધો…', en: 'Search food type…' })} aria-label={tx({ gu: 'ભોજનનો પ્રકાર શોધો', en: 'Search food type' })} />
          <div className="tf-pills" role="group">
            {FOOD_GROUPS.map((g) => (
              <button type="button" key={g.id} className={'tf-pill' + (group === g.id ? ' on' : '')} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
                {tx(g.label)}{g.id === 'all' ? ' (' + foodCategories.length + ')' : ''}
              </button>
            ))}
          </div>
        </div>
        <ul className="grid" style={{ marginTop: 18 }}>
          {cats.map((c) => (
            <li className="card" key={c.id}>
              <FoodPhoto src={c.img} />
              <h3>{tp(tx(c.title))}</h3>
              <a className="btn" target="_blank" rel="noopener noreferrer" href={mapsSearch(c.query + ' near ' + (place || 'Gujarat'))}>
                {t('searchOnMaps')}
              </a>{' '}
              <a className="btn out" target="_blank" rel="noopener noreferrer" href={mapsSearch(c.query)}>
                {tx({ gu: 'મારા લોકેશન નજીક', en: 'Near my location' })}
              </a>
            </li>
          ))}
        </ul>
        {cats.length ? null : <p className="note">{tx({ gu: 'આ શોધ સાથે મેળ ખાતો પ્રકાર મળ્યો નથી.', en: 'No food type matches this search.' })}</p>}
        {showTop ? (
          <button type="button" className="tf-top" aria-label={tx({ gu: 'ઉપર જાઓ', en: 'Back to top' })} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
        ) : null}
        {restaurants.length ? (
          <ul className="grid" style={{ marginTop: 18 }}>
            {restaurants.map((r) => (
              <li className="card" key={r.name + r.area}>
                <h3>{r.name}</h3>
                <p>{r.area}</p>
                <p>
                  {t('lastVerified')}: {date(r.lastVerified)}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="note">{tx({ gu: 'અમારી પોતાની ચકાસેલી રેસ્ટોરન્ટ યાદી હજી ઉમેરાઈ નથી. ત્યાં સુધી બધા પરિણામો Google Maps ના છે.', en: 'We have not added our own verified restaurant list yet. Until then, all results come from Google Maps.' })}</p>
        <p className="note">{t('foodNote')}</p>
      </div>
    </>
  );
}

// Region for the filter pills. Taken from the Gujarat Tourism zone in each official URL; the few pages without a zone in their URL are placed by district.
const REGION_BY_SLUG = {
  'surat-city': 'south', 'gira-waterfall': 'south', 'dang-region': 'south', 'wilson-hills': 'south', 'tithal-beach': 'south',
  'ukai-dam': 'south', 'kabirvad': 'south', 'songadh-fort': 'south', 'parnera-hill': 'south',
  'somnath': 'saurashtra', 'gir-national-park': 'saurashtra', 'dwarka': 'saurashtra', 'diu': 'saurashtra',
  'rann-of-kutch': 'kutch',
};
function regionOf(d) {
  if (REGION_BY_SLUG[d.slug]) return REGION_BY_SLUG[d.slug];
  const urls = [d.officialUrl, ...(d.sources || []).map((s) => s.url)].filter(Boolean);
  for (const u of urls) {
    const m = u.match(/gujarattourism\.com\/([a-z-]+)\//);
    if (!m) continue;
    if (m[1] === 'south-zone') return 'south';
    if (m[1] === 'saurashtra') return 'saurashtra';
    if (m[1] === 'kutch-zone' || m[1] === 'kutch') return 'kutch';
    if (m[1] === 'central-zone' || m[1] === 'north-zone') return 'central-north';
  }
  return '';
}
const REGIONS = [
  { id: 'all', label: { gu: 'બધા', en: 'All' } },
  { id: 'south', label: { gu: 'દક્ષિણ ગુજરાત', en: 'South Gujarat' } },
  { id: 'saurashtra', label: { gu: 'સૌરાષ્ટ્ર', en: 'Saurashtra' } },
  { id: 'kutch', label: { gu: 'કચ્છ', en: 'Kutch' } },
  { id: 'central-north', label: { gu: 'ઉત્તર અને મધ્ય ગુજરાત', en: 'North & Central' } },
];

export function FacilitiesPage() {
  const { t, tx } = useLang();
  const [q, setQ] = useState('');
  const [region, setRegion] = useState('all');
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 320);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const needle = q.trim().toLowerCase();
  const list = destinations.filter((d) => {
    const names = (d.name.en + ' ' + d.name.gu).toLowerCase();
    return (!needle || names.includes(needle)) && (region === 'all' || regionOf(d) === region);
  });
  return (
    <>
      <Banner title={t('facTitle')} subtitle={t('facSub')} />
      <div className="wrap pg-fac" style={{ padding: '30px 16px' }}>
        <h2>{t('emergencyTitle')}</h2>
        <ul className="em">
          {emergencyNumbers.map((e) => (
            <li key={e.number}>
              <a href={'tel:' + e.number}>
                {e.number}
                <small>{tx(e.label)}</small>
              </a>
            </li>
          ))}
        </ul>
        <div className="tf-controls">
          <input
            type="search"
            className="tf-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={tx({ gu: 'સ્થળ શોધો…', en: 'Search destination…' })}
            aria-label={tx({ gu: 'સ્થળ શોધો', en: 'Search destination' })}
          />
          <div className="tf-pills" role="group" aria-label={tx({ gu: 'વિસ્તાર', en: 'Region' })}>
            {REGIONS.map((r) => (
              <button type="button" key={r.id} className={'tf-pill' + (region === r.id ? ' on' : '')} aria-pressed={region === r.id} onClick={() => setRegion(r.id)}>
                {tx(r.label)}
              </button>
            ))}
          </div>
        </div>
        <div className="card tf-legend">
          <div className="tf-legend-row">
            <b>{tx({ gu: 'ગુજરાત', en: 'Gujarat' })}</b>
            <FacilityChips query="Gujarat" />
          </div>
          <div className="tf-legend-row">
            <b>{tx({ gu: 'મારા લોકેશન નજીક', en: 'Near my location' })}</b>
            <ul className="chips">
              {facilityTypes.map((f) => (
                <li key={f.id}>
                  <a target="_blank" rel="noopener noreferrer" href={mapsSearch(f.query)}>
                    {tp(tx(f.title))}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {list.length ? (
          <ul className="grid">
            {list.map((d) => (
              <li className="card" key={d.slug}>
                <h3>{tp(tx(d.name))}</h3>
                <FacilityChips query={d.mapsQuery} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="note">{tx({ gu: 'આ શોધ સાથે મેળ ખાતું કોઈ સ્થળ મળ્યું નથી.', en: 'No destination matches this search.' })}</p>
        )}
        {showTop ? (
          <button type="button" className="tf-top" aria-label={tx({ gu: 'ઉપર જાઓ', en: 'Back to top' })} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            ↑
          </button>
        ) : null}
      </div>
    </>
  );
}

export function SafetyPage() {
  const { t, tx, txs } = useLang();
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const sos = [
    { n: '112', label: tx({ gu: 'ઇમરજન્સી', en: 'Emergency' }), primary: true },
    { n: '1091', label: tx({ gu: 'મહિલા સહાય', en: 'Women in distress' }) },
    { n: '181', label: tx({ gu: 'અભયમ (ગુજરાત)', en: 'Abhayam (Gujarat)' }) },
    { n: '1363', label: tx({ gu: 'ટૂરિસ્ટ હેલ્પલાઇન', en: 'Tourist helpline' }) },
  ];
  const cards = [
    { id: 'general', bg: '#eff6ff', icon: '🛡️', accent: '#2563eb', title: t('generalSafety'), items: txs(safety.general) },
    {
      id: 'women', bg: '#fff1f2', icon: '👩', accent: '#e11d48', title: tx({ gu: 'મહિલા સુરક્ષા', en: 'Women safety' }),
      items: tx({
        gu: ['મહિલા સહાય 1091 અને અભયમ 181 નંબર ફોનમાં સેવ રાખો.', 'રાત્રે સલામત, અજવાળાવાળી અને લોકોની અવરજવરવાળી જગ્યાએ રહો.', 'એકલા પ્રવાસમાં તમારું લાઇવ લોકેશન પરિવાર કે વિશ્વાસુ વ્યક્તિ સાથે શેર કરો.'],
        en: ['Save the women helplines 1091 and Abhayam 181 on your phone.', 'At night, stay in safe, well-lit places with people around.', 'When travelling alone, share your live location with family or a trusted person.'],
      }),
    },
    { id: 'beach', bg: '#ecfeff', icon: '🏖️', accent: '#0891b2', title: tx({ gu: 'દરિયાકિનારે', en: 'At the beach' }), items: txs(safety.beach) },
    { id: 'forest', bg: '#f0fdf4', icon: '🦁', accent: '#16a34a', title: tx({ gu: 'જંગલ અને અભયારણ્ય', en: 'Forests and sanctuaries' }), items: txs(safety.forest) },
    { id: 'heat', bg: '#fffbeb', icon: '☀️', accent: '#d97706', title: tx({ gu: 'ગરમી અને ચઢાણમાં', en: 'Heat and climbs' }), items: txs(safety.heat) },
    { id: 'temples', bg: '#f5f3ff', icon: '🛕', accent: '#7c3aed', title: tx({ gu: 'મંદિર અને ધાર્મિક સ્થળો', en: 'Temples and religious places' }), items: txs(safety.temples) },
    { id: 'laws', bg: '#f1f5f9', icon: '📜', accent: '#334155', title: tx({ gu: 'સ્થાનિક નિયમો', en: 'Local rules' }), items: txs(safety.laws) },
    { id: 'road', bg: '#fefce8', icon: '🚗', accent: '#ca8a04', title: tx({ gu: 'રસ્તા અને વરસાદમાં સલામતી', en: 'Road and monsoon safety' }), items: [...txs(safety.road), ...txs(safety.monsoon)] },
  ];
  return (
    <>
      <Banner title={t('safetyTitle')} subtitle={t('safetySub')} />
      <div className="wrap pg-safety ts-wrap">
        <div className="ts-sos">
          <div className="ts-sos-t">🚨 {tx({ gu: 'ઝડપી ઇમરજન્સી સંપર્ક (ટેપ કરીને કૉલ કરો)', en: 'Quick emergency contacts (tap to call)' })}</div>
          <div className="ts-sos-b">
            {sos.map((c) => (
              <a key={c.n} href={'tel:' + c.n} className={'ts-sos-btn' + (c.primary ? ' primary' : '')}>
                📞 <strong>{c.n}</strong> · {c.label}
              </a>
            ))}
          </div>
        </div>
        <div className="ts-grid">
          {cards.map((c) => (
            <section key={c.id} className="ts-card" style={{ borderLeftColor: c.accent, background: c.bg }}>
              <h3><span aria-hidden="true">{c.icon}</span> {c.title}</h3>
              <ul>
                {c.items.map((i) => (
                  <li key={i}>{tp(i)}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="ts-note">⚠️ {t('safetyNote')} {tx({ gu: 'તબીબી કટોકટીમાં તરત', en: 'In a medical emergency dial' })} <a href="tel:112">112</a> / <a href="tel:102">102</a>.</p>
        {showTop ? (
          <button type="button" className="tf-top" aria-label={tx({ gu: 'ઉપર જાઓ', en: 'Back to top' })} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
        ) : null}
      </div>
    </>
  );
}
