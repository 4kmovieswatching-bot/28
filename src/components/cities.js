'use client';

import Link from './L';
import { useLang } from '../lib/i18n';
import { Banner } from './ui';

// One entry per ready City Explorer. Add a new city here when its Explorer page exists.
const CITIES = [
  {
    slug: 'surat',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક', en: '2 core days + 1 optional' },
    name: { gu: 'સુરત એક્સપ્લોરર', en: 'Surat Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/surat-illustration.webp', alt: { gu: 'સુરત તાપી રિવરફ્રન્ટનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of the Surat Tapi riverfront with a cable-stayed bridge at dusk' }, w: 1000, h: 571 },
    desc: { gu: 'સુરત પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જૂનું સુરત, આધુનિક સુરત અને ડુમસ બીચ, વૈકલ્પિક પ્રકૃતિ દિવસ, ફૂડ અને શોપિંગ, અને બજેટ અંદાજ.', en: 'A guide to Surat for first-time visitors: old Surat heritage, modern Surat and Dumas Beach, an optional nature day, food and shopping, and a budget estimator.' },
  },
  {
    slug: 'ahmedabad',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'અમદાવાદ એક્સપ્લોરર', en: 'Ahmedabad Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/ahmedabad-illustration.webp', alt: { gu: 'અમદાવાદ રિવરફ્રન્ટનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of the Ahmedabad riverfront at sunset' }, w: 1000, h: 571 },
    desc: { gu: 'અમદાવાદ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જૂનું શહેર અને હેરિટેજ, સાબરમતી આશ્રમ અને કાંકરિયા, વૈકલ્પિક દિવસ, ફૂડ અને શોપિંગ, અને બજેટ અંદાજ.', en: 'A guide to Ahmedabad for first-time visitors: the old city and heritage, Sabarmati Ashram and Kankaria, an optional day, food and shopping, and a budget estimator.' },
  },
  {
    slug: 'vadodara',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક પ્રવાસ દિવસ', en: '2 core days + 1 optional excursion day' },
    name: { gu: 'વડોદરા એક્સપ્લોરર', en: 'Vadodara Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/vadodara-illustration.webp', alt: { gu: 'વડોદરા શૈલીના મહેલનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of a Vadodara-style palace beside a lake at dusk' }, w: 1000, h: 571 },
    desc: { gu: 'વડોદરા પહેલી વાર જોનાર માટે માર્ગદર્શિકા: લક્ષ્મી વિલાસ પેલેસ, સયાજી બાગ, સુરસાગર તળાવ, જૂના શહેરનો વારસો, વૈકલ્પિક ચાંપાનેર-પાવાગઢ પ્રવાસ, ફૂડ અને બજેટ અંદાજ.', en: 'A guide to Vadodara for first-time visitors: Laxmi Vilas Palace, Sayaji Baug, Sursagar Lake, old city heritage, an optional Champaner-Pavagadh excursion, food and a budget estimator.' },
  },
  {
    slug: 'rajkot',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ + દિવસના પ્રવાસ', en: '2 core days + 1 optional day + day trips' },
    name: { gu: 'રાજકોટ એક્સપ્લોરર', en: 'Rajkot Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/rajkot-illustration.webp', alt: { gu: 'રાજકોટ શૈલીના શહેરના દૃશ્યનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of a Rajkot-style city scene' }, w: 1000, h: 571 },
    desc: { gu: 'રાજકોટ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: કબા ગાંધીનો ડેલો, વોટસન મ્યુઝિયમ, રીજનલ સાયન્સ સેન્ટર, રોટરી ડોલ્સ મ્યુઝિયમ અને ગોંડલ-વીરપુર જેવા વૈકલ્પિક પ્રવાસ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Rajkot: Kaba Gandhi No Delo, Watson Museum, Regional Science Centre, Rotary Dolls Museum and optional day trips such as Gondal and Virpur. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'jamnagar',
    image: { src: '/images/jamnagar-hero.webp', alt: { gu: 'જામનગર શૈલીના શહેરના દૃશ્યનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Jamnagar (a lake palace, bridge and market)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + અલગ વન્યજીવ પ્રવાસ', en: '2 core days + separate wildlife excursions' },
    name: { gu: 'જામનગર એક્સપ્લોરર', en: 'Jamnagar Explorer' },
    desc: { gu: 'જામનગર પહેલી વાર જોનાર માટે માર્ગદર્શિકા: લાખોટા તળાવ અને મ્યુઝિયમ, બાલા હનુમાન મંદિર, ખંભાળિયા ગેટ અને ખીજડીયા-મરીન નેશનલ પાર્કના વૈકલ્પિક પ્રવાસ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Jamnagar: Lakhota Lake and Museum, Bala Hanuman Temple, Khambhalia Gate and optional Khijadiya and Marine National Park trips. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'bhavnagar',
    image: { src: '/images/bhavnagar-hero.webp', alt: { gu: 'ભાવનગર શૈલીના શહેરના દૃશ્યનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Bhavnagar (a hilltop temple, clock tower and lake)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + 2 અલગ પ્રવાસ દિવસ', en: '2 core days + 2 separate excursion days' },
    name: { gu: 'ભાવનગર એક્સપ્લોરર', en: 'Bhavnagar Explorer' },
    desc: { gu: 'ભાવનગર પહેલી વાર જોનાર માટે માર્ગદર્શિકા: શહેરના હેરિટેજ સ્થળો અને વેળાવદર તથા પાલીતાણાના અલગ પ્રવાસ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Bhavnagar: city heritage stops and separate Velavadar and Palitana excursions. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'gandhinagar',
    image: { src: '/images/gandhinagar-hero.webp', alt: { gu: 'ગાંધીનગર શૈલીના શહેરના દૃશ્યનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Gandhinagar (a temple complex and green avenues)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'ગાંધીનગર એક્સપ્લોરર', en: 'Gandhinagar Explorer' },
    desc: { gu: 'ગાંધીનગર પહેલી વાર જોનાર માટે માર્ગદર્શિકા: BAPS અક્ષરધામ, દાંડી કુટીર, ઇન્દ્રોડા નેચર પાર્ક, અડાલજની વાવ અને સંત સરોવર ડેમ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Gandhinagar: BAPS Akshardham, Dandi Kutir, Indroda Nature Park, Adalaj Ni Vav and Sant Sarovar Dam. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'somnath',
    image: { src: '/images/somnath-hero.webp', alt: { gu: 'સોમનાથ શૈલીના શહેરના દૃશ્યનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of Somnath (a seaside temple)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'સોમનાથ એક્સપ્લોરર', en: 'Somnath Explorer' },
    desc: { gu: 'સોમનાથ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: સોમનાથ મહાદેવ મંદિર, ત્રિવેણી સંગમ, ભાલકા તીર્થ અને પ્રભાસ પાટણ મ્યુઝિયમ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Somnath: Somnath Mahadev Mandir, Triveni Sangam, Bhalka Tirth and Prabhas Patan Museum. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'junagadh',
    image: { src: '/images/junagadh-hero.webp', alt: { gu: 'જૂનાગઢનું કોડથી દોરેલું ચિત્ર (ફોટો નથી)', en: 'Illustration of Junagadh drawn with code (not a photograph)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'જૂનાગઢ એક્સપ્લોરર', en: 'Junagadh Explorer' },
    desc: { gu: 'જૂનાગઢ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: ઉપરકોટ કિલ્લો, અશોક શિલાલેખ, મહાબત મકબરો અને ગિરનાર. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Junagadh: Uparkot Fort, Ashoka Rock Edicts, Mahabat Maqbara and Girnar. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'anand',
    image: { src: '/images/anand-hero.webp', alt: { gu: 'આણંદનું કોડથી દોરેલું ચિત્ર (ફોટો નથી)', en: 'Illustration of Anand drawn with code (not a photograph)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + જિલ્લા પ્રવાસ', en: '2 core days + district excursions' },
    name: { gu: 'આણંદ એક્સપ્લોરર', en: 'Anand Explorer' },
    desc: { gu: 'આણંદ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: ડેરી મ્યુઝિયમ અને અમૂલ ડેરી, કરમસદમાં સરદાર પટેલ સ્મારક અને સરદાર હાઉસ, BAPS મંદિર અને જિલ્લા પ્રવાસ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Anand: Dairy Museum and Amul Dairy, Sardar Patel memorial and Sardar House in Karamsad, BAPS temple and district excursions. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'dwarka',
    image: { src: '/images/dwarka-hero.webp', alt: { gu: 'દ્વારકાનું કોડથી દોરેલું ચિત્ર (ફોટો નથી)', en: 'Illustration of Dwarka drawn with code (not a photograph)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'દ્વારકા એક્સપ્લોરર', en: 'Dwarka Explorer' },
    desc: { gu: 'દ્વારકા પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જગત મંદિર, ગોમતી ઘાટ, સુદામા સેતુ, નાગેશ્વર અને બેટ દ્વારકા. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Dwarka: Jagat Mandir, Gomti Ghat, Sudama Setu, Nageshwar and Bet Dwarka. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'morbi',
    image: { src: '/images/morbi-hero.webp', alt: { gu: 'મોરબીનું કોડથી દોરેલું ચિત્ર (ફોટો નથી)', en: 'Illustration of Morbi drawn with code (not a photograph)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'મોરબી એક્સપ્લોરર', en: 'Morbi Explorer' },
    desc: { gu: 'મોરબી પહેલી વાર જોનાર માટે માર્ગદર્શિકા: નહેરુ ગેટ, ગ્રીન ચોક, મણિ મંદિર, કુબેર વાવ અને વાંકાનેર/માટેલ પ્રવાસ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Morbi: Nehru Gate, Green Chowk, Mani Mandir, Kuber Vav and Wankaner/Matel excursions. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'navsari',
    image: { src: '/images/navsari-hero.webp', alt: { gu: 'નવસારીનું કોડથી દોરેલું ચિત્ર (ફોટો નથી)', en: 'Illustration of Navsari drawn with code (not a photograph)' }, w: 1200, h: 686 },
    days: { gu: '2 શહેર દિવસ + 3 અલગ પ્રવાસ (3A/3B/3C)', en: '2 city days + 3 separate excursions (3A/3B/3C)' },
    name: { gu: 'નવસારી એક્સપ્લોરર', en: 'Navsari Explorer' },
    desc: { gu: 'નવસારી પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જે.એન. ટાટા જન્મસ્થળ, દાંડી સ્મારક, ઉનાઈ અને વાંસદા. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Navsari: J.N. Tata Birthplace, Dandi memorial, Unai and Vansda. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'nadiad',
    image: { src: '/images/nadiad-hero.webp', alt: { gu: 'નડિયાદનું કોડથી દોરેલું ચિત્ર (ફોટો નથી)', en: 'Illustration of Nadiad drawn with code (not a photograph)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + જિલ્લા પ્રવાસ', en: '2 core days + district excursions' },
    name: { gu: 'નડિયાદ એક્સપ્લોરર', en: 'Nadiad Explorer' },
    desc: { gu: 'નડિયાદ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: સંતરામ મંદિર, ઐતિહાસિક સ્થળો અને ખેડા જિલ્લા પ્રવાસ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Nadiad: Santram Mandir, historic sites and Kheda district excursions. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'bhuj',
    image: { src: '/images/bhuj-hero.webp', alt: { gu: 'ભુજનું કોડથી દોરેલું ચિત્ર (ફોટો નથી)', en: 'Illustration of Bhuj drawn with code (not a photograph)' }, w: 1200, h: 686 },
    days: { gu: '2 શહેર દિવસ + 1 કચ્છ પ્રવાસ દિવસ', en: '2 city days + 1 Kutch circuit day' },
    name: { gu: 'ભુજ એક્સપ્લોરર', en: 'Bhuj Explorer' },
    desc: { gu: 'ભુજ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: આયના મહેલ, પ્રાગ મહેલ, કચ્છ મ્યુઝિયમ, સ્મૃતિવન અને સાયન્સ સેન્ટર. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Bhuj: Aina Mahal, Prag Mahal, Kutch Museum, Smritivan and the Science Centre. Details not on an official page are shown as Verification Pending.' },
  },
  {
    slug: 'gandhidham',
    image: { src: '/images/gandhidham-hero.webp', alt: { gu: 'ગાંધીધામનું કોડથી દોરેલું ચિત્ર (ફોટો નથી)', en: 'Illustration of Gandhidham drawn with code (not a photograph)' }, w: 1200, h: 686 },
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'ગાંધીધામ એક્સપ્લોરર', en: 'Gandhidham Explorer' },
    desc: { gu: 'ગાંધીધામ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: ગાંધી સમાધિ, પૂર્ણેશ્વર મહાદેવ અને કચ્છ પ્રવાસ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Gandhidham: Gandhi Samadhi, Purneshwar Mahadev and Kutch excursions. Details not on an official page are shown as Verification Pending.' },
  },
];

export function CityCards() {
  const { t, tx, lp } = useLang();
  return (
    <ul className="grid plans-grid">
      {CITIES.map((c) => (
        <li className="card go city-card" key={c.slug}>
          {c.image ? (
            <figure style={{ margin: '0 0 12px' }}>
              <img src={c.image.src} alt={tx(c.image.alt)} width={c.image.w} height={c.image.h} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 10 }} />
            </figure>
          ) : null}
          <span className="dist">{tx(c.days)}</span>
          <h3>{tx(c.name)}</h3>
          <p>{tx(c.desc)}</p>
          <Link href={lp('/' + c.slug)}>
            <b>{t('viewPlan')} →</b>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CitiesPage() {
  const { tx } = useLang();
  return (
    <>
      <Banner
        title={tx({ gu: 'શહેર પ્રમાણે એક્સપ્લોર', en: 'Explore by City' })}
        subtitle={tx({ gu: 'શહેર પસંદ કરો અને દિવસ પ્રમાણે ફરવાનો કાર્યક્રમ, ફૂડ અને બજેટ અંદાજ જુઓ.', en: 'Pick a city to see a day-wise itinerary, local food and a budget estimate.' })}
      />
      <div className="wrap pg-plans" style={{ padding: '30px 16px' }}>
        <CityCards />
        <p className="note">{tx({ gu: 'ટિકિટ દર અને સમય મુલાકાત પહેલાં સ્થળ પર ખાતરી કરો.', en: 'Confirm ticket rates and timings locally before you visit.' })}</p>
      </div>
    </>
  );
}

// A short link from a destination / district page to the matching City Explorer.
const CITY_OF = {
  // destination pages (only places that the City Explorer itself covers)
  'surat-city': ['surat'], ahmedabad: ['ahmedabad'], vadodara: ['vadodara'],
  'adalaj-ni-vav': ['gandhinagar'], 'amul-dairy-museum': ['anand'], 'dakor-ranchhodraiji-temple': ['nadiad'],
  palitana: ['bhavnagar'], dholavira: ['bhuj'], 'narayan-sarovar': ['bhuj'], 'rann-of-kutch': ['bhuj'],
  'marine-national-park': ['jamnagar'], 'watson-museum': ['rajkot'], 'morbi-heritage': ['morbi'],
  dwarka: ['dwarka'], 'bet-dwarka': ['dwarka'], somnath: ['somnath'], 'prabhas-patan-museum': ['somnath'],
  'junagadh-girnar': ['junagadh'],
  // district pages
  surat: ['surat'], anand: ['anand'], bhavnagar: ['bhavnagar'], jamnagar: ['jamnagar'], rajkot: ['rajkot'],
  morbi: ['morbi'], junagadh: ['junagadh'], gandhinagar: ['gandhinagar'], navsari: ['navsari'], kheda: ['nadiad'],
  'devbhumi-dwarka': ['dwarka'], 'gir-somnath': ['somnath'], kutch: ['bhuj', 'gandhidham'],
};

export function CityGuideLink({ slug }) {
  const { tx } = useLang();
  const cities = (CITY_OF[slug] || []).map((c) => CITIES.find((x) => x.slug === c)).filter(Boolean);
  if (!cities.length) return null;
  return (
    <p style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {cities.map((c) => (
        <Link key={c.slug} className="btn out" href={'/' + c.slug}>
          {tx({ gu: 'સિટી ગાઇડ: ', en: 'City guide: ' })}{tx(c.name)} →
        </Link>
      ))}
    </p>
  );
}
