// Surat Explorer data.
// Stop, food and market details are copied as-is from surat-explorer-page.tsx.
// Nothing here was re-checked by the converter; ticket and timing text is shown exactly as supplied.
// Fields ending in "Gu" are the Gujarati versions.

export const DAY_STOPS = {
  "1": [
    {
      id: "surat-fort",
      day: 1,
      stopNumber: 1,
      name: "Surat Fort + Sardar Vallabhbhai Patel Museum",
      nameGu: "સુરત કિલ્લો + સરદાર વલ્લભભાઈ પટેલ મ્યુઝિયમ",
      category: "Heritage Monument & Museum",
      distanceFromPrev: "Starting Point (Chowk Bazaar / Tapi Riverfront)",
      approxDuration: "90–120 mins visit",
      ticketPrice: "Adult (17–60): ₹100 | Child (3–16): ₹50 | Senior (60+): ₹50 | Foreign visitor: ₹500 | Camera (DSLR/mirrorless): ₹500",
      ticketPriceGu: "પુખ્ત (17–60): ₹100 | બાળક (3–16): ₹50 | સિનિયર (60+): ₹50 | વિદેશી મુલાકાતી: ₹500 | કેમેરા (DSLR/મિરરલેસ): ₹500",
      openingHours: "Tue–Sun: 10:00 AM – 6:00 PM (Ticket sale until 4:10 PM; closed Mondays & some festival days)",
      openingHoursGu: "મંગળ–રવિ: સવારે 10:00 – સાંજે 6:00 (ટિકિટ વેચાણ સાંજે 4:10 સુધી; સોમવાર અને કેટલાક તહેવારના દિવસે બંધ)",
      notes: "Houses the historical Sardar Vallabhbhai Patel Museum collection inside the restored 16th-century fort.",
      notesGu: "ઐતિહાસિક સરદાર વલ્લભભાઈ પટેલ મ્યુઝિયમનો સંગ્રહ સુરત કિલ્લામાં આવેલો છે.",
      mapQuery: "Surat Castle (Old Fort), Chowk Bazaar, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "surat-clock-tower",
      day: 1,
      stopNumber: 2,
      name: "Surat Clock Tower",
      nameGu: "સુરત ક્લોક ટાવર",
      category: "Colonial Landmark",
      distanceFromPrev: "~0.5 km from Surat Fort",
      approxDuration: "~3–5 mins drive / 7 mins walk",
      ticketPrice: "Free (Exterior Landmark)",
      ticketPriceGu: "નિઃશુલ્ક (બહારથી દર્શન)",
      openingHours: "Open 24 Hours (Exterior)",
      openingHoursGu: "24 કલાક ખુલ્લું (બહારથી)",
      mapQuery: "Surat Clock Tower, Chowk Bazaar, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "mughal-sarai",
      day: 1,
      stopNumber: 3,
      name: "Mughal Sarai",
      nameGu: "મુઘલ સરાઈ",
      category: "Mughal Architecture (SMC HQ)",
      distanceFromPrev: "~0.4 km from Clock Tower",
      approxDuration: "~3 mins drive / 5 mins walk",
      ticketPrice: "Free (Exterior & Courtyard)",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Mon–Sat: 10:30 AM – 6:00 PM (Municipal Office Hours)",
      openingHoursGu: "સોમ–શનિ: સવારે 10:30 – સાંજે 6:00 (SMC કચેરી સમય)",
      mapQuery: "Mughal Sarai, Muglisara, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "khudawand-khan-tomb",
      day: 1,
      stopNumber: 4,
      name: "Khudawand Khan's Tomb",
      nameGu: "ખુદાવંદ ખાનનો મકબરો",
      category: "16th-Century Mausoleum",
      distanceFromPrev: "~1.2 km from Mughal Sarai",
      approxDuration: "~5–8 mins via Rajmarg",
      ticketPrice: "Free",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Daytime hours (Verify local access)",
      openingHoursGu: "દિવસ દરમિયાન (સ્થાનિક સમય ચકાસો)",
      mapQuery: "Khudawand Khan Tomb, Chakla Bazaar, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "chintamani-jain-temple",
      day: 1,
      stopNumber: 5,
      name: "Chintamani Jain Temple",
      nameGu: "ચિંતામણિ જૈન દેરાસર",
      category: "400-Year-Old Wooden Temple",
      distanceFromPrev: "~1.0 km from Khudawand Khan's Tomb",
      approxDuration: "~5–7 mins drive",
      ticketPrice: "Free",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Morning & Evening Darshan Hours (Modest dress required)",
      openingHoursGu: "સવાર અને સાંજ દર્શન સમય (મર્યાદિત પોશાક જરૂરી)",
      mapQuery: "Chintamani Jain Temple, Shahpore, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "gopi-talav",
      day: 1,
      stopNumber: 6,
      name: "Gopi Talav",
      nameGu: "ગોપી તળાવ",
      category: "Historic Step-Tank & Recreation Zone",
      distanceFromPrev: "~2.8 km from Chintamani Jain Temple",
      approxDuration: "~10–12 mins drive",
      ticketPrice: "Nominal SMC Entry Fee (Verify at counter)",
      ticketPriceGu: "SMC નજીવી પ્રવેશ ફી (કાઉન્ટર પર ચકાસો)",
      openingHours: "10:00 AM – 10:00 PM (Verify zone-specific timings)",
      openingHoursGu: "સવારે 10:00 – રાત્રે 10:00",
      mapQuery: "Gopi Talav, Navsari Bazaar, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "day1-food-stop",
      day: 1,
      stopNumber: 7,
      name: "Local Surat Food Stop (Old City Farsan & Thali)",
      nameGu: "સ્થાનિક સુરતી ફૂડ સ્ટોપ (ફરસાણ અને થાળી)",
      category: "Culinary Break",
      distanceFromPrev: "~1.5 km from Gopi Talav",
      approxDuration: "~45–60 mins lunch break",
      ticketPrice: "Pay as you order",
      ticketPriceGu: "ઓર્ડર મુજબ",
      openingHours: "Morning to Late Evening",
      openingHoursGu: "સવારથી મોડી સાંજ સુધી",
      notes: "Sample authentic Surti Locho, Khaman, Sev Khamani, or Ghari using the Food Finder.",
      notesGu: "ફૂડ ફાઇન્ડરની મદદથી અસલી સુરતી લોચો, ખમણ, સેવ ખમણી અથવા ઘારીનો સ્વાદ માણો.",
      mapQuery: "Zampa Bazaar / Bhagal Farsan Street, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
      isFoodStop: true,
    },
    {
      id: "dutch-garden",
      day: 1,
      stopNumber: 8,
      name: "Dutch Garden (Dutch & Armenian Cemetery)",
      nameGu: "ડચ ગાર્ડન",
      category: "Colonial Heritage Garden",
      distanceFromPrev: "~2.2 km from Old City Food Stop",
      approxDuration: "~8–10 mins drive",
      ticketPrice: "Free",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Morning & Evening Garden Hours",
      openingHoursGu: "સવાર અને સાંજ બગીચાના સમય મુજબ",
      mapQuery: "Dutch Garden, Nanpura, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "gandhi-baug",
      day: 1,
      stopNumber: 9,
      name: "Gandhi Baug",
      nameGu: "ગાંધી બાગ",
      category: "Heritage Public Park",
      distanceFromPrev: "~0.8 km from Dutch Garden",
      approxDuration: "~4 mins drive / 10 mins walk",
      ticketPrice: "Free",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Morning & Evening Public Park Hours",
      openingHoursGu: "સવાર અને સાંજ જાહેર બગીચાના સમય મુજબ",
      mapQuery: "Gandhi Baug, Chowk Bazaar, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80",
    },
  ],
  "2": [
    {
      id: "science-centre",
      day: 2,
      stopNumber: 1,
      name: "Science Centre, City Light",
      nameGu: "સાયન્સ સેન્ટર, સિટી લાઇટ",
      category: "Science Museum, Diamond Gallery & Planetarium",
      distanceFromPrev: "Starting Point (City Light Road)",
      approxDuration: "2–2.5 hours visit",
      ticketPrice: "Science Centre + Diamond Gallery: ₹60 Adult / ₹40 Child (5–18) | Khoj Museum: ₹60 Adult / ₹40 Child (5–18) | Power of Play: ₹40 (Ages 3–12)",
      ticketPriceGu: "સાયન્સ સેન્ટર + ડાયમંડ ગેલેરી: ₹60 પુખ્ત / ₹40 બાળક (5–18) | ખોજ મ્યુઝિયમ: ₹60 પુખ્ત / ₹40 બાળક | પાવર ઓફ પ્લે: ₹40 (3–12 વર્ષ)",
      openingHours: "Tue–Sun: 9:30 AM – 4:30 PM (Ticket sales: 9:30 AM – 3:00 PM; Closed Mondays & specified holidays)",
      openingHoursGu: "મંગળ–રવિ: સવારે 9:30 – સાંજે 4:30 (ટિકિટ: 9:30 – 3:00; સોમવાર બંધ)",
      notes: "Note: Sardar Vallabhbhai Patel Museum's collection is housed at Surat Fort (Day 1). Check individual gallery combo counters before 3:00 PM.",
      notesGu: "નોંધ: સરદાર વલ્લભભાઈ પટેલ મ્યુઝિયમનો સંગ્રહ સુરત કિલ્લા (દિવસ 1) ખાતે છે. બપોરે 3:00 પહેલાં ટિકિટ મેળવી લેવી.",
      mapQuery: "Science Centre Surat, City Light Road, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ambika-niketan",
      day: 2,
      stopNumber: 2,
      name: "Ambika Niketan Temple",
      nameGu: "અંબિકા નિકેતન મંદિર",
      category: "Riverfront Temple (Tapi Banks)",
      distanceFromPrev: "~3.5 km from Science Centre",
      approxDuration: "~10–12 mins drive",
      ticketPrice: "Free",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Morning & Evening Aarti / Darshan Hours",
      openingHoursGu: "સવાર અને સાંજ આરતી / દર્શન સમય",
      mapQuery: "Ambika Niketan Temple, Athwalines, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "vr-surat",
      day: 2,
      stopNumber: 3,
      name: "VR Surat",
      nameGu: "વીઆર સુરત (VR Surat)",
      category: "Lifestyle, Art & Retail Destination",
      distanceFromPrev: "~4.2 km from Ambika Niketan Temple",
      approxDuration: "~12–15 mins drive via Dumas Road",
      ticketPrice: "Free Entry",
      ticketPriceGu: "પ્રવેશ નિઃશુલ્ક",
      openingHours: "11:00 AM – 10:00 PM",
      openingHoursGu: "સવારે 11:00 – રાત્રે 10:00",
      mapQuery: "VR Surat, Dumas Road, Magdalla, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "day2-food-stop",
      day: 2,
      stopNumber: 4,
      name: "Local Surat Food Stop (Dumas Road / Piplod Street Food)",
      nameGu: "સ્થાનિક સુરતી ફૂડ સ્ટોપ (ડુમસ રોડ / પીપલોદ)",
      category: "Evening Snacks & Local Flavors",
      distanceFromPrev: "~1.5 km along Dumas Road",
      approxDuration: "~45 mins refreshment break",
      ticketPrice: "Pay as you order",
      ticketPriceGu: "ઓર્ડર મુજબ",
      openingHours: "Afternoon to Night",
      openingHoursGu: "બપોરથી રાત સુધી",
      notes: "Enjoy Surti snacks, Bhajiya, and seasonal delicacies en route to Dumas Beach.",
      notesGu: "ડુમસ બીચ જતા પહેલા સુરતી નાસ્તા અને ભજીયાનો આનંદ માણો.",
      mapQuery: "Piplod Dumas Road Food Zone, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
      isFoodStop: true,
    },
    {
      id: "dumas-beach",
      day: 2,
      stopNumber: 5,
      name: "Dumas Beach / Dumas Sea Face",
      nameGu: "ડુમસ બીચ / ડુમસ સી ફેસ",
      category: "Arabian Sea Promenade (Evening Finale)",
      distanceFromPrev: "~11.5 km from VR Surat / Piplod",
      approxDuration: "~20–25 mins drive",
      ticketPrice: "Free",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Best visited before sunset; follow local police/SMC coastal advisory",
      openingHoursGu: "સૂર્યાસ્ત પહેલાં મુલાકાત લેવી ઉત્તમ; સ્થાનિક પોલીસ/SMC સૂચનાઓનું પાલન કરો",
      notes: "Final evening destination of Day 2. Avoid venturing into deep water or restricted areas after dark.",
      notesGu: "દિવસ 2 નું અંતિમ સાંજનું સ્થળ. અંધારું થયા પછી દરિયાના ઊંડા પાણીમાં જવું નહીં.",
      mapQuery: "Dumas Beach, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    },
  ],
  "3": [
    {
      id: "sarthana-nature-park",
      day: 3,
      stopNumber: 1,
      name: "Sarthana Nature Park",
      nameGu: "સરથાણા નેચર પાર્ક",
      category: "Zoological & Botanical Park",
      distanceFromPrev: "Starting Point (Varachha / Kamrej Road)",
      approxDuration: "90–120 mins visit",
      ticketPrice: "Above 12 yrs: ₹30 | Child (3–12) & 65+: ₹20 (SMC rates; confirm at gate)",
      ticketPriceGu: "12 વર્ષથી ઉપર: ₹30 | બાળક (3–12) અને 65+: ₹20 (SMC દર; ગેટ પર ચકાસો)",
      openingHours: "Tue–Sun: 10:00 AM – 5:00 PM (Closed Mondays and some festival eves)",
      openingHoursGu: "મંગળ–રવિ: સવારે 10:00 – સાંજે 5:00 (સોમવાર અને કેટલીક તહેવાર પૂર્વસંધ્યાએ બંધ)",
      mapQuery: "Sarthana Nature Park, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "lake-garden-katargam",
      day: 3,
      stopNumber: 2,
      name: "Lake Garden, Katargam",
      nameGu: "લેક ગાર્ડન, કતારગામ",
      category: "Waterfront Park & Walking Track",
      distanceFromPrev: "~7.5 km from Sarthana Nature Park",
      approxDuration: "~18–22 mins drive",
      ticketPrice: "Nominal / Free (Verify at gate)",
      ticketPriceGu: "નજીવી ફી / નિઃશુલ્ક",
      openingHours: "Morning & Evening Park Hours",
      openingHoursGu: "સવાર અને સાંજ બગીચાના સમય મુજબ",
      mapQuery: "Lake Garden Katargam, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "iskcon-jahangirpura",
      day: 3,
      stopNumber: 3,
      name: "ISKCON Temple, Jahangirpura",
      nameGu: "ઇસ્કોન મંદિર, જહાંગીરપુરા",
      category: "Spiritual & Cultural Complex",
      distanceFromPrev: "~6.0 km from Lake Garden, Katargam",
      approxDuration: "~15–18 mins drive",
      ticketPrice: "Free",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Morning & Evening Darshan Hours",
      openingHoursGu: "સવાર અને સાંજ દર્શન સમય",
      mapQuery: "ISKCON Temple Jahangirpura, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "baps-swaminarayan-adajan",
      day: 3,
      stopNumber: 4,
      name: "BAPS Swaminarayan Temple, Adajan",
      nameGu: "BAPS સ્વામિનારાયણ મંદિર, અડાજણ",
      category: "Riverfront Stone Temple",
      distanceFromPrev: "~5.5 km from ISKCON Jahangirpura",
      approxDuration: "~14–16 mins drive",
      ticketPrice: "Free",
      ticketPriceGu: "નિઃશુલ્ક",
      openingHours: "Morning & Evening Darshan Hours",
      openingHoursGu: "સવાર અને સાંજ દર્શન સમય",
      mapQuery: "BAPS Shri Swaminarayan Mandir, Adajan, Surat, Gujarat",
      image: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=800&q=80",
    },
  ],
};

// Gujarati text for the category, distance and duration lines (English values stay in DAY_STOPS above).
// Distances and minutes are approximate and not from an official source; the page tells visitors to confirm on Google Maps.
const STOP_GU = {
  'surat-fort': { categoryGu: "વારસા સ્મારક અને મ્યુઝિયમ", distanceFromPrevGu: "શરૂઆતનું સ્થળ (ચોક બજાર / તાપી રિવરફ્રન્ટ)", approxDurationGu: "90–120 મિનિટની મુલાકાત" },
  'surat-clock-tower': { categoryGu: "વસાહતી સીમાચિહ્ન", distanceFromPrevGu: "સુરત કિલ્લાથી ~0.5 કિમી", approxDurationGu: "~3–5 મિનિટ ડ્રાઇવ / 7 મિનિટ ચાલીને" },
  'mughal-sarai': { categoryGu: "મુઘલ સ્થાપત્ય (SMC મુખ્યાલય)", distanceFromPrevGu: "ક્લોક ટાવરથી ~0.4 કિમી", approxDurationGu: "~3 મિનિટ ડ્રાઇવ / 5 મિનિટ ચાલીને" },
  'khudawand-khan-tomb': { categoryGu: "16મી સદીનો મકબરો", distanceFromPrevGu: "મુઘલ સરાઈથી ~1.2 કિમી", approxDurationGu: "~5–8 મિનિટ (રાજમાર્ગ થઈને)" },
  'chintamani-jain-temple': { categoryGu: "400 વર્ષ જૂનું લાકડાનું મંદિર", distanceFromPrevGu: "ખુદાવંદ ખાનના મકબરાથી ~1.0 કિમી", approxDurationGu: "~5–7 મિનિટ ડ્રાઇવ" },
  'gopi-talav': { categoryGu: "ઐતિહાસિક તળાવ અને મનોરંજન વિસ્તાર", distanceFromPrevGu: "ચિંતામણિ જૈન મંદિરથી ~2.8 કિમી", approxDurationGu: "~10–12 મિનિટ ડ્રાઇવ" },
  'day1-food-stop': { categoryGu: "ભોજન વિરામ", distanceFromPrevGu: "ગોપી તળાવથી ~1.5 કિમી", approxDurationGu: "~45–60 મિનિટ ભોજન વિરામ" },
  'dutch-garden': { categoryGu: "વસાહતી વારસા બગીચો", distanceFromPrevGu: "જૂના શહેરના ફૂડ સ્ટોપથી ~2.2 કિમી", approxDurationGu: "~8–10 મિનિટ ડ્રાઇવ" },
  'gandhi-baug': { categoryGu: "વારસા જાહેર ઉદ્યાન", distanceFromPrevGu: "ડચ ગાર્ડનથી ~0.8 કિમી", approxDurationGu: "~4 મિનિટ ડ્રાઇવ / 10 મિનિટ ચાલીને" },
  'science-centre': { categoryGu: "સાયન્સ મ્યુઝિયમ, ડાયમંડ ગેલેરી અને પ્લેનેટોરિયમ", distanceFromPrevGu: "શરૂઆતનું સ્થળ (સિટી લાઇટ રોડ)", approxDurationGu: "2–2.5 કલાકની મુલાકાત" },
  'ambika-niketan': { categoryGu: "તાપી કિનારે આવેલું મંદિર", distanceFromPrevGu: "સાયન્સ સેન્ટરથી ~3.5 કિમી", approxDurationGu: "~10–12 મિનિટ ડ્રાઇવ" },
  'vr-surat': { categoryGu: "લાઇફસ્ટાઇલ, કલા અને રિટેલ સ્થળ", distanceFromPrevGu: "અંબિકા નિકેતન મંદિરથી ~4.2 કિમી", approxDurationGu: "~12–15 મિનિટ ડ્રાઇવ (ડુમસ રોડ થઈને)" },
  'day2-food-stop': { categoryGu: "સાંજનો નાસ્તો અને સ્થાનિક સ્વાદ", distanceFromPrevGu: "ડુમસ રોડ પર ~1.5 કિમી", approxDurationGu: "~45 મિનિટ નાસ્તા વિરામ" },
  'dumas-beach': { categoryGu: "અરબી સમુદ્ર પ્રોમેનેડ (સાંજનો અંતિમ પડાવ)", distanceFromPrevGu: "VR સુરત / પીપલોદથી ~11.5 કિમી", approxDurationGu: "~20–25 મિનિટ ડ્રાઇવ" },
  'sarthana-nature-park': { categoryGu: "પ્રાણી અને વનસ્પતિ ઉદ્યાન", distanceFromPrevGu: "શરૂઆતનું સ્થળ (વરાછા / કામરેજ રોડ)", approxDurationGu: "90–120 મિનિટની મુલાકાત" },
  'lake-garden-katargam': { categoryGu: "તળાવ કિનારે ઉદ્યાન અને વૉકિંગ ટ્રેક", distanceFromPrevGu: "સરથાણા નેચર પાર્કથી ~7.5 કિમી", approxDurationGu: "~18–22 મિનિટ ડ્રાઇવ" },
  'iskcon-jahangirpura': { categoryGu: "આધ્યાત્મિક અને સાંસ્કૃતિક સંકુલ", distanceFromPrevGu: "લેક ગાર્ડન, કતારગામથી ~6.0 કિમી", approxDurationGu: "~15–18 મિનિટ ડ્રાઇવ" },
  'baps-swaminarayan-adajan': { categoryGu: "નદી કિનારે પથ્થરનું મંદિર", distanceFromPrevGu: "ઇસ્કોન જહાંગીરપુરાથી ~5.5 કિમી", approxDurationGu: "~14–16 મિનિટ ડ્રાઇવ" },
};
Object.values(DAY_STOPS).flat().forEach((s) => Object.assign(s, STOP_GU[s.id] || {}));

export const FOOD_ITEMS = [
  {
    id: "surti-locho",
    name: "Surti Locho",
    nameGu: "સુરતી લોચો",
    tag: "Signature Breakfast",
    tagGu: "ખાસ નાસ્તો",
    description: "Steamed spiced gram-flour delicacy topped with sev, butter/oil, green chutney, and special locho masala.",
    descriptionGu: "સેવ, માખણ/તેલ, લીલી ચટણી અને ખાસ લોચો મસાલા સાથે પીરસાતી સુરતની પ્રખ્યાત વાનગી.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "khaman",
    name: "Khaman",
    nameGu: "ખમણ",
    tag: "All-Day Farsan",
    tagGu: "આખો દિવસ ફરસાણ",
    description: "Soft, fluffy steamed chana dal cubes tempered with mustard seeds, curry leaves, and green chillies.",
    descriptionGu: "રાઈ, મીઠા લીમડા અને લીલા મરચાના વઘાર સાથેના નરમ અને સ્વાદિષ્ટ ખમણ.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "sev-khamani",
    name: "Sev Khamani",
    nameGu: "સેવ ખમણી",
    tag: "Sweet & Tangy",
    tagGu: "મીઠું અને ખાટું-તીખું",
    description: "Crumbled spiced chana dal topped generously with crisp nylon sev, pomegranate pearls, and coriander.",
    descriptionGu: "ઝીણી સેવ, દાડમના દાણા અને કોથમીરથી સજાવેલી ખાટી-મીઠી સેવ ખમણી.",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ghari",
    name: "Ghari",
    nameGu: "ઘારી",
    tag: "Traditional Mithai",
    tagGu: "પરંપરાગત મીઠાઈ",
    description: "Rich traditional Surti sweet filled with mawa, pure ghee, and dry fruits (Pistachio, Badam-Pista, Kesar).",
    descriptionGu: "માવા, શુદ્ધ ઘી અને પિસ્તા-બદામથી ભરપૂર સુરતની પરંપરાગત મીઠાઈ.",
    image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "undhiyu",
    name: "Undhiyu",
    nameGu: "ઊંધિયું",
    tag: "Classic Gujarati Feast",
    tagGu: "ક્લાસિક ગુજરાતી ભોજન",
    description: "Slow-cooked winter vegetable medley with muthiya, purple yam, surti papdi, and aromatic green herbs.",
    descriptionGu: "સુરતી પાપડી, રતાળુ, મુઠીયા અને લીલા મસાલાથી બનતું પ્રખ્યાત ગુજરાતી શાક.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ponk",
    name: "Ponk (Seasonal)",
    nameGu: "પોંક (શિયાળુ વિશેષ)",
    tag: "Winter Specialty (Nov–Feb)",
    tagGu: "શિયાળુ વિશેષ (નવે–ફેબ્રુ)",
    description: "Tender roasted sorghum (jowar) grains served fresh with lemon, pepper sev, and garlic chutney during winter.",
    descriptionGu: "શિયાળામાં લીંબુ, મરી સેવ અને લસણની ચટણી સાથે પીરસાતો તાજો શેકેલો પોંક.",
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
  },
];

export const MARKETS = [
  {
    id: "chowk-bazaar",
    name: "Chowk Bazaar & Old City Lanes",
    nameGu: "ચોક બજાર અને જૂના શહેરની ગલીઓ",
    specialty: "Traditional handicrafts, jari work, local snacks, and historic market atmosphere.",
    specialtyGu: "પરંપરાગત હસ્તકલા, જરીકામ અને સ્થાનિક બજાર.",
    mapQuery: "Chowk Bazaar, Surat, Gujarat",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ring-road-textile",
    name: "Ring Road Textile Market",
    nameGu: "રિંગ રોડ ટેક્સટાઇલ માર્કેટ",
    specialty: "India's largest synthetic and dress-material wholesale & retail textile hub.",
    specialtyGu: "ભારતનું સૌથી મોટું કાપડ અને ડ્રેસ મટિરિયલ બજાર.",
    mapQuery: "Ring Road Textile Market, Surat, Gujarat",
    image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "saree-markets",
    name: "Surat Saree Markets (Sahara Darwaja & Ghod Dod Road)",
    nameGu: "સુરત સાડી માર્કેટ (સહારા દરવાજા અને ઘોડદોડ રોડ)",
    specialty: "Silk, georgette, embroidered, and designer bridal sarees across wholesale & retail showrooms.",
    specialtyGu: "સિલ્ક, જ્યોર્જેટ અને એમ્બ્રોઇડરી સાડીઓના શોરૂમ.",
    mapQuery: "Sahara Darwaja Textile Market, Surat, Gujarat",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "diamond-market",
    name: "Surat Diamond Bourse & Mahidharpura Diamond Market",
    nameGu: "સુરત ડાયમંડ બુર્સ અને મહિધરપુરા હીરા બજાર",
    specialty: "Global diamond cutting and polishing hub.",
    specialtyGu: "વિશ્વનું પ્રખ્યાત હીરા કટિંગ અને પોલિશિંગ કેન્દ્ર.",
    notice: "Visitor Access Notice: High-security commercial zones. Prior appointment, ID verification, and authorized entry permissions must be verified before visiting.",
    noticeGu: "મુલાકાતી પ્રવેશ સૂચના: ઉચ્ચ સુરક્ષા ધરાવતો વિસ્તાર. મુલાકાત પહેલાં પૂર્વ મંજૂરી અને ઓળખપત્ર ચકાસણી અનિવાર્ય છે.",
    mapQuery: "Surat Diamond Bourse, Khajod, Surat, Gujarat",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80",
  },
];

// UI text. Every key has { en, gu }.
export const I18N = {
  brand: {
    en: "Gujarat Travel Assistant",
    gu: "ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ",
  },
  tagline: {
    en: "OFFICIAL TRIP PLANNER",
    gu: "સત્તાવાર પ્રવાસ આયોજક",
  },
  navDestinations: {
    en: "Itinerary",
    gu: "પ્રવાસ કાર્યક્રમ",
  },
  navFood: {
    en: "Food Finder",
    gu: "ફૂડ ફાઇન્ડર",
  },
  navStay: {
    en: "Stay Options",
    gu: "રહેવાના વિકલ્પો",
  },
  navBudget: {
    en: "Budget & Maps",
    gu: "બજેટ અને મેપ્સ",
  },
  myTrip: {
    en: "My Trip",
    gu: "મારી ટ્રિપ",
  },
  langBtn: {
    en: "ગુજરાતી",
    gu: "EN",
  },
  heroEyebrow: {
    en: "GUJARAT TRAVEL ASSISTANT • SURAT CITY GUIDE",
    gu: "ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ • સુરત સિટી ગાઇડ",
  },
  heroTitle: {
    en: "Surat Explorer",
    gu: "સુરત એક્સપ્લોરર",
  },
  heroDesc: {
    en: "Discover the Diamond & Silk City on the banks of the Tapi River—from 16th-century fortified heritage and historic wooden Jain temples to modern science galleries, vibrant farsan streets, and sunset views at Dumas Sea Face.",
    gu: "તાપી નદીના કિનારે આવેલા ડાયમંડ અને સિલ્ક સિટીને જાણો — 16મી સદીના કિલ્લાના વારસા અને ઐતિહાસિક લાકડાના જૈન મંદિરોથી લઈને આધુનિક સાયન્સ ગેલેરી, ફરસાણની ગલીઓ અને ડુમસ સી ફેસ પરના સૂર્યાસ્ત સુધી.",
  },
  heroQuote: {
    en: "“Gujarat... A Journey of Endless Beauty”",
    gu: "“ગુજરાત... અનંત સુંદરતાની સફર”",
  },
  heroChip: {
    en: "2 Core Days + 1 Optional Nature Day",
    gu: "2 મુખ્ય દિવસ + 1 વૈકલ્પિક પ્રકૃતિ દિવસ",
  },
  heroNote: {
    en: "Note: Fort & Science Centre closed Mondays",
    gu: "નોંધ: કિલ્લો અને સાયન્સ સેન્ટર સોમવારે બંધ",
  },
  heroCardTitle: {
    en: "TAPI RIVERFRONT & HERITAGE",
    gu: "તાપી રિવરફ્રન્ટ અને વારસો",
  },
  heroCoords: {
    en: "21.1702° N, 72.8311° E",
    gu: "21.1702° ઉ, 72.8311° પૂ",
  },
  heroCardBadge: {
    en: "Based on SMC published rates; confirm locally",
    gu: "SMC ના પ્રકાશિત દર પર આધારિત; સ્થળ પર ચકાસો",
  },
  heroCardPlace: {
    en: "Surat, GJ",
    gu: "સુરત, ગુજરાત",
  },
  tab1: {
    en: "1. Day 1 – Heritage & History",
    gu: "1. દિવસ 1 – વારસો અને ઇતિહાસ",
  },
  tab2: {
    en: "2. Day 2 – Modern & Science",
    gu: "2. દિવસ 2 – આધુનિક અને સાયન્સ",
  },
  tab3: {
    en: "3. Day 3 – Nature & Riverfront",
    gu: "3. દિવસ 3 – પ્રકૃતિ અને રિવરફ્રન્ટ",
  },
  tab4: {
    en: "4. Food & Textile Shopping",
    gu: "4. ભોજન અને કાપડ શોપિંગ",
  },
  tab5: {
    en: "5. Budget Estimator & Maps",
    gu: "5. બજેટ અંદાજ અને મેપ્સ",
  },
  startTitle: {
    en: "CUSTOM STARTING POINT (UPDATES ALL MAPS LINKS)",
    gu: "તમારું પ્રારંભિક સ્થળ (બધી મેપ્સ લિંક અપડેટ થશે)",
  },
  startHelp: {
    en: "Enter your hotel, station, or area in Surat for live Google Maps directions.",
    gu: "લાઇવ Google Maps દિશા માટે સુરતમાં તમારી હોટેલ, સ્ટેશન કે વિસ્તાર લખો.",
  },
  startPlaceholder: {
    en: "e.g., Surat Railway Station, Surat Airport...",
    gu: "દા.ત. સુરત રેલ્વે સ્ટેશન, સુરત એરપોર્ટ...",
  },
  day1Kicker: {
    en: "DAY 01",
    gu: "દિવસ 01",
  },
  day1Areas: {
    en: "Chowk Bazaar • Shahpor • Nanpura",
    gu: "ચોક બજાર • શાહપોર • નાનપુરા",
  },
  day1Title: {
    en: "Day 1 – Old Surat Heritage Tour",
    gu: "દિવસ 1 – જૂના સુરતનો હેરિટેજ પ્રવાસ",
  },
  day1Desc: {
    en: "9 curated stops covering Surat’s fortified castle, historic sarai, wooden Jain architecture, and evening riverfront gardens.",
    gu: "સુરતના કિલ્લા, ઐતિહાસિક સરાય, લાકડાના જૈન સ્થાપત્ય અને સાંજના બગીચાઓને આવરી લેતા 9 પસંદ કરેલા સ્ટોપ.",
  },
  day1Route: {
    en: "Day 1 Route on Maps",
    gu: "દિવસ 1 નો મેપ્સ રૂટ",
  },
  day2Kicker: {
    en: "DAY 02",
    gu: "દિવસ 02",
  },
  day2Areas: {
    en: "City Light • Parle Point • Dumas Road",
    gu: "સિટી લાઇટ • પાર્લે પોઇન્ટ • ડુમસ રોડ",
  },
  day2Title: {
    en: "Day 2 – Modern Surat Explorer",
    gu: "દિવસ 2 – આધુનિક સુરત એક્સપ્લોરર",
  },
  day2Desc: {
    en: "Interactive science & diamond galleries, riverside temple darshan, modern retail, local snacks, and sunset at Dumas Sea Face.",
    gu: "ઇન્ટરેક્ટિવ સાયન્સ અને ડાયમંડ ગેલેરી, નદી કિનારે મંદિર દર્શન, આધુનિક રિટેલ, સ્થાનિક નાસ્તા અને ડુમસ સી ફેસ પર સૂર્યાસ્ત.",
  },
  day2Route: {
    en: "Day 2 Route on Maps",
    gu: "દિવસ 2 નો મેપ્સ રૂટ",
  },
  day3Kicker: {
    en: "DAY 03 OPTIONAL DAY",
    gu: "દિવસ 03 વૈકલ્પિક દિવસ",
  },
  day3Title: {
    en: "Day 3 – Nature, Parks & Riverfront (Optional)",
    gu: "દિવસ 3 – પ્રકૃતિ, ઉદ્યાનો અને રિવરફ્રન્ટ (વૈકલ્પિક)",
  },
  day3Desc: {
    en: "Extended 4-stop itinerary for families and spiritual travelers exploring Varachha, Katargam, Jahangirpura, and Adajan.",
    gu: "વરાછા, કતારગામ, જહાંગીરપુરા અને અડાજણ ફરતા પરિવારો અને આધ્યાત્મિક પ્રવાસીઓ માટે 4 સ્ટોપનો વિસ્તૃત પ્રવાસ.",
  },
  day3Route: {
    en: "Day 3 Route on Maps",
    gu: "દિવસ 3 નો મેપ્સ રૂટ",
  },
  aquariumTitle: {
    en: "Jagdishchandra Bose Aquarium (Pal) – Status Notice",
    gu: "જગદીશચંદ્ર બોઝ માછલીઘર (પાલ) – સ્થિતિ સૂચના",
  },
  aquariumBadge: {
    en: "TEMPORARILY CLOSED",
    gu: "કામચલાઉ બંધ",
  },
  aquariumText: {
    en: "Temporarily closed while the official SMC maintenance notice remains active. Excluded from active itinerary stops until reopening is officially confirmed by Surat Municipal Corporation.",
    gu: "SMC ની સત્તાવાર જાળવણી સૂચના ચાલુ હોય ત્યાં સુધી કામચલાઉ બંધ. સુરત મહાનગરપાલિકા દ્વારા ફરી ખુલવાની સત્તાવાર પુષ્ટિ થાય ત્યાં સુધી આ સ્થળ પ્રવાસના સ્ટોપમાં સામેલ નથી.",
  },
  foodKicker: {
    en: "CULINARY & TEXTILE HERITAGE",
    gu: "ભોજન અને કાપડ વારસો",
  },
  foodTitle: {
    en: "Local Food & Textile Shopping Guide",
    gu: "સ્થાનિક ભોજન અને ટેક્સટાઇલ શોપિંગ માર્ગદર્શિકા",
  },
  foodDesc: {
    en: "Authentic Surti delicacies and iconic textile hubs. Linked directly to Google Maps search without unverified vendor pricing.",
    gu: "અસલી સુરતી વાનગીઓ અને જાણીતા ટેક્સટાઇલ બજાર. ચકાસ્યા વગરના વેપારીઓના ભાવ વિના સીધા Google Maps શોધ સાથે જોડાયેલા.",
  },
  foodSpecialties: {
    en: "Must-Try Surti Specialties",
    gu: "અવશ્ય ચાખવા જેવી સુરતી વાનગીઓ",
  },
  openFinder: {
    en: "Open Full Food Finder →",
    gu: "સંપૂર્ણ ફૂડ ફાઇન્ડર ખોલો →",
  },
  findInFinder: {
    en: "Find in Food Finder →",
    gu: "ફૂડ ફાઇન્ડરમાં જુઓ →",
  },
  textileTitle: {
    en: "Textile Markets & Bazaars",
    gu: "ટેક્સટાઇલ માર્કેટ અને બજાર",
  },
  navigateMarket: {
    en: "Navigate to Market",
    gu: "બજારનો નકશો",
  },
  budgetKicker: {
    en: "TRANSPARENT TRIP PLANNER",
    gu: "પારદર્શક ટ્રિપ પ્લાનર",
  },
  budgetTitle: {
    en: "Budget Estimator & Route Planner",
    gu: "બજેટ અંદાજ અને રૂટ પ્લાનર",
  },
  budgetSub: {
    en: "Official Tickets Separated from User Estimates",
    gu: "સત્તાવાર ટિકિટ અને તમારા અંદાજ અલગ",
  },
  adults: {
    en: "Adults (17–60 yrs)",
    gu: "પુખ્ત (17–60 વર્ષ)",
  },
  seniors: {
    en: "Seniors (60+ yrs)",
    gu: "સિનિયર (60+ વર્ષ)",
  },
  children: {
    en: "Children (3–16 yrs)",
    gu: "બાળકો (3–16 વર્ષ)",
  },
  numDays: {
    en: "Number of Days",
    gu: "દિવસની સંખ્યા",
  },
  days2: {
    en: "2 Days (Core Plan)",
    gu: "2 દિવસ (મુખ્ય પ્લાન)",
  },
  days3: {
    en: "3 Days (with Nature Day)",
    gu: "3 દિવસ (પ્રકૃતિ દિવસ સાથે)",
  },
  transportMode: {
    en: "Transport Mode",
    gu: "મુસાફરીનું સાધન",
  },
  modeAuto: {
    en: "Auto-Rickshaw",
    gu: "ઓટો-રિક્ષા",
  },
  modeBrts: {
    en: "BRTS / Sitilink Bus",
    gu: "BRTS / સિટીલિંક બસ",
  },
  modeCab: {
    en: "App-based Cab",
    gu: "એપ આધારિત કેબ",
  },
  modeCar: {
    en: "Private Car",
    gu: "પોતાની કાર",
  },
  ticketsTitle: {
    en: "1. Official Entry Tickets",
    gu: "1. સત્તાવાર પ્રવેશ ટિકિટ",
  },
  ticketsBadge: {
    en: "SMC Published Rates",
    gu: "SMC ના પ્રકાશિત દર",
  },
  ticketsHelp: {
    en: "Automatically calculated from published SMC tariffs. Toggle galleries below:",
    gu: "પ્રકાશિત SMC દર મુજબ આપમેળે ગણતરી. નીચેની ગેલેરી પસંદ કરો:",
  },
  ticketFort: {
    en: "Surat Fort + Sardar Patel Museum",
    gu: "સુરત કિલ્લો + સરદાર પટેલ મ્યુઝિયમ",
  },
  ticketFortRate: {
    en: "Day 1 • ₹100 Adult | ₹50 Child (3–16)",
    gu: "દિવસ 1 • ₹100 પુખ્ત | ₹50 બાળક (3–16)",
  },
  ticketSci: {
    en: "Science Centre + Diamond Gallery",
    gu: "સાયન્સ સેન્ટર + ડાયમંડ ગેલેરી",
  },
  ticketSciRate: {
    en: "Day 2 • ₹60 Adult | ₹40 Child (5–18)",
    gu: "દિવસ 2 • ₹60 પુખ્ત | ₹40 બાળક (5–18)",
  },
  ticketKhoj: {
    en: "Khoj Museum (Optional Add-on)",
    gu: "ખોજ મ્યુઝિયમ (વૈકલ્પિક ઉમેરો)",
  },
  ticketKhojRate: {
    en: "Day 2 • ₹60 Adult | ₹40 Child (5–18)",
    gu: "દિવસ 2 • ₹60 પુખ્ત | ₹40 બાળક (5–18)",
  },
  ticketPop: {
    en: "Power of Play (Ages 3–12)",
    gu: "પાવર ઑફ પ્લે (3–12 વર્ષ)",
  },
  ticketPopRate: {
    en: "Day 2 • ₹40 per child",
    gu: "દિવસ 2 • ₹40 પ્રતિ બાળક",
  },
  ticketSarthana: {
    en: "Sarthana Nature Park",
    gu: "સરથાણા નેચર પાર્ક",
  },
  ticketSarthanaRate: {
    en: "Day 3 • ₹30 Adult/Senior | ₹20 Child (3–12)",
    gu: "દિવસ 3 • ₹30 પુખ્ત/સિનિયર | ₹20 બાળક (3–12)",
  },
  sourcesTitle: {
    en: "Sources",
    gu: "સ્ત્રોત",
  },
  sourcesIntro: {
    en: "Ticket rates, timings and closing days for Surat Fort, the Science Centre and Sarthana Nature Park come from these official Surat Municipal Corporation pages. Distances, minutes and the timings of other places are approximate and not from an official source, so confirm them on Google Maps or on site.",
    gu: "સુરત કિલ્લો, સાયન્સ સેન્ટર અને સરથાણા નેચર પાર્કના ટિકિટ દર, સમય અને બંધ દિવસ સુરત મહાનગરપાલિકાના આ સત્તાવાર પેજ પરથી છે. અંતર, મિનિટ અને અન્ય સ્થળોના સમય અંદાજિત છે અને સત્તાવાર સ્ત્રોતના નથી, તેથી Google Maps પર અથવા સ્થળ પર ચકાસો.",
  },
  ageNote: {
    en: "Age limits differ at each place. Seniors (60+) pay ₹50 at Surat Fort and the adult rate at the Science Centre and Khoj. At Sarthana, children above 12 pay ₹30 and ages 65+ pay ₹20; this calculator uses ₹20 for all children and ₹30 for seniors there, so confirm at the gate.",
    gu: "દરેક સ્થળે ઉંમરની મર્યાદા અલગ છે. સુરત કિલ્લામાં 60+ માટે ₹50 છે; સાયન્સ સેન્ટર અને ખોજમાં પુખ્ત દર લાગુ. સરથાણામાં 12 વર્ષથી ઉપરના બાળકોને ₹30 અને 65+ ને ₹20 છે; આ કેલ્ક્યુલેટર ત્યાં બધાં બાળકો માટે ₹20 અને સિનિયર માટે ₹30 ગણે છે, તેથી ગેટ પર ચકાસો.",
  },
  estTitle: {
    en: "2. User-Editable Estimates",
    gu: "2. તમે બદલી શકો તેવા અંદાજ",
  },
  estBadge: {
    en: "Editable by You",
    gu: "તમે બદલી શકો",
  },
  estHelp: {
    en: "Starting estimates only, not official rates (food ₹400 per person per day, transport ₹500 per day, shopping ₹1,000). Change them to match your plan:",
    gu: "ફક્ત શરૂઆતના અંદાજ, સત્તાવાર દર નથી (ભોજન ₹400 પ્રતિ વ્યક્તિ પ્રતિ દિવસ, પરિવહન ₹500 પ્રતિ દિવસ, ખરીદી ₹1,000). તમારા પ્લાન મુજબ બદલો:",
  },
  estFood: {
    en: "Food & Meals (₹ / person / day)",
    gu: "ખોરાક અને ભોજન (₹ / વ્યક્તિ / દિવસ)",
  },
  estFoodHelp: {
    en: "User-editable meal allowance",
    gu: "તમે બદલી શકો તેવું ભોજન બજેટ",
  },
  estTransport: {
    en: "Local Transport (₹ / group / day)",
    gu: "સ્થાનિક મુસાફરી (₹ / ગ્રુપ / દિવસ)",
  },
  estTransportMode: {
    en: "Mode:",
    gu: "સાધન:",
  },
  estEditable: {
    en: "(editable)",
    gu: "(બદલી શકાય)",
  },
  estShopping: {
    en: "Shopping & Misc (₹ total trip)",
    gu: "શોપિંગ અને અન્ય (₹ કુલ ટ્રિપ)",
  },
  estShoppingHelp: {
    en: "Textiles, Ghari boxes, souvenirs",
    gu: "કાપડ, ઘારીના બોક્સ, સંભારણા",
  },
  resTickets: {
    en: "Official Entry Tickets",
    gu: "સત્તાવાર પ્રવેશ ટિકિટ",
  },
  resFood: {
    en: "Food & Meals (Est.)",
    gu: "ખોરાક અને ભોજન (અંદાજ)",
  },
  resTransport: {
    en: "Local Transport (Est.)",
    gu: "સ્થાનિક મુસાફરી (અંદાજ)",
  },
  resShopping: {
    en: "Shopping & Misc (Est.)",
    gu: "શોપિંગ અને અન્ય (અંદાજ)",
  },
  resTotal: {
    en: "COMBINED ESTIMATED TRIP BUDGET",
    gu: "કુલ અંદાજિત ટ્રિપ બજેટ",
  },
  perPerson: {
    en: "/ person",
    gu: "/ વ્યક્તિ",
  },
  pdfWithBudget: {
    en: "Download PDF with Budget",
    gu: "બજેટ સાથે PDF ડાઉનલોડ",
  },
  actionsTitle: {
    en: "Trip Actions & Export",
    gu: "ટ્રિપ ક્રિયાઓ અને નિકાસ",
  },
  ready: {
    en: "READY",
    gu: "તૈયાર",
  },
  openRoute: {
    en: "Open Complete Route on Google Maps",
    gu: "સંપૂર્ણ રૂટ Google Maps માં ખોલો",
  },
  routeNote: {
    en: "Opens 9 main stops of Day 1 and Day 2 as one route.",
    gu: "દિવસ 1 અને દિવસ 2 ના 9 મુખ્ય સ્ટોપ એક રૂટ તરીકે ખુલે છે.",
  },
  pdfItin: {
    en: "Download PDF Itinerary",
    gu: "PDF પ્રવાસ કાર્યક્રમ ડાઉનલોડ",
  },
  reset: {
    en: "Reset / Customize Plan",
    gu: "પ્લાન રીસેટ / કસ્ટમાઇઝ",
  },
  toolsTitle: {
    en: "QUICK TRIP TOOLS",
    gu: "ઝડપી ટ્રિપ ટૂલ્સ",
  },
  addAll: {
    en: "+ Add All Places to My Trip",
    gu: "+ બધાં સ્થળો મારી ટ્રિપમાં ઉમેરો",
  },
  savedWord: {
    en: "saved",
    gu: "સેવ",
  },
  copy: {
    en: "Copy This Plan",
    gu: "પ્લાન કોપી કરો",
  },
  copied: {
    en: "Copied!",
    gu: "કોપી થયું!",
  },
  share: {
    en: "Share WhatsApp",
    gu: "WhatsApp શેર",
  },
  stay: {
    en: "Stay Options",
    gu: "રહેવાના વિકલ્પો",
  },
  safety: {
    en: "Safety Tips",
    gu: "સલામતી ટિપ્સ",
  },
  gettingTitle: {
    en: "Getting Around Surat",
    gu: "સુરતમાં ફરવા માટે",
  },
  essentialsTitle: {
    en: "A-to-Z Travel Essentials",
    gu: "A-to-Z પ્રવાસ જરૂરિયાતો",
  },
  verifyStatus: {
    en: "VERIFY STATUS",
    gu: "સ્થિતિ ચકાસો",
  },
  skylineKicker: {
    en: "OFFICIAL HERITAGE & CULTURAL SHOWCASE",
    gu: "વારસો અને સાંસ્કૃતિક પ્રદર્શન",
  },
  skylineDesc: {
    en: "From the historic bastions of Surat Castle and the Tapi Riverfront to Gujarat’s iconic architectural landmarks.",
    gu: "સુરત કિલ્લાના ઐતિહાસિક બુર્જ અને તાપી રિવરફ્રન્ટથી લઈને ગુજરાતના પ્રતિષ્ઠિત સ્થાપત્ય સ્થળો સુધી.",
  },
  footerTitle: {
    en: "Gujarat Travel Assistant – Surat Explorer",
    gu: "ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ – સુરત એક્સપ્લોરર",
  },
  footerDesc: {
    en: "Curated city itinerary. Ticket rates and hours are from Surat Municipal Corporation (SMC) pages where stated; confirm locally before you visit.",
    gu: "શહેર પ્રવાસ કાર્યક્રમ. ટિકિટ દર અને સમય જ્યાં લખ્યા છે ત્યાં સુરત મહાનગરપાલિકા (SMC) ના પેજ પરથી છે; મુલાકાત પહેલાં સ્થળ પર ખાતરી કરો.",
  },
  jumpsTitle: {
    en: "QUICK ITINERARY JUMPS",
    gu: "ઝડપી પ્રવાસ લિંક",
  },
  jump1: {
    en: "Day 1 – Old Surat Heritage Tour",
    gu: "દિવસ 1 – જૂના સુરતનો હેરિટેજ પ્રવાસ",
  },
  jump2: {
    en: "Day 2 – Modern Surat Explorer",
    gu: "દિવસ 2 – આધુનિક સુરત એક્સપ્લોરર",
  },
  jump3: {
    en: "Day 3 – Nature, Parks & Riverfront (Optional)",
    gu: "દિવસ 3 – પ્રકૃતિ, ઉદ્યાનો અને રિવરફ્રન્ટ (વૈકલ્પિક)",
  },
  jump4: {
    en: "Surti Food & Textile Bazaars",
    gu: "સુરતી ભોજન અને ટેક્સટાઇલ બજાર",
  },
  verifyTitle: {
    en: "VERIFICATION NOTICE",
    gu: "ચકાસણી સૂચના",
  },
  verifyText: {
    en: "Official ticket tariffs and Monday closures reflect SMC published schedules for Surat Fort and Science Centre. Always verify seasonal timings, gate entry, and Dumas tidal conditions locally before travel.",
    gu: "સત્તાવાર ટિકિટ દર અને સોમવારની બંધી સુરત કિલ્લા અને સાયન્સ સેન્ટર માટે SMC ના પ્રકાશિત સમયપત્રક મુજબ છે. મુસાફરી પહેલાં મોસમી સમય, પ્રવેશ અને ડુમસની ભરતીની સ્થિતિ સ્થાનિક રીતે ચકાસો.",
  },
  copyright: {
    en: "© 2026 Gujarat Travel Assistant – Surat City Guide",
    gu: "© 2026 ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ – સુરત સિટી ગાઇડ",
  },
  emergency: {
    en: "Emergency: 112 | Police: 100 | Ambulance: 102",
    gu: "ઇમરજન્સી: 112 | પોલીસ: 100 | એમ્બ્યુલન્સ: 102",
  },
  stopNo: {
    en: "Stop #",
    gu: "સ્ટોપ #",
  },
  save: {
    en: "Save",
    gu: "સેવ",
  },
  saved: {
    en: "✓ Saved",
    gu: "✓ સેવ કર્યું",
  },
  distance: {
    en: "Approx. distance (confirm on Maps):",
    gu: "અંદાજિત અંતર (Maps પર ચકાસો):",
  },
  ticket: {
    en: "Ticket:",
    gu: "ટિકિટ:",
  },
  hours: {
    en: "Hours:",
    gu: "સમય:",
  },
  directions: {
    en: "Google Maps Directions",
    gu: "ગૂગલ મેપ્સ દિશા",
  },
  openFoodFinder: {
    en: "Open Food Finder",
    gu: "ફૂડ ફાઇન્ડર ખોલો",
  },
  foodFinderTitle: {
    en: "Surti Food Finder",
    gu: "સુરતી ફૂડ ફાઇન્ડર",
  },
  all: {
    en: "All",
    gu: "બધું",
  },
  findOnMaps: {
    en: "Find on Maps",
    gu: "મેપ્સ પર શોધો",
  },
  myTripModalTitle: {
    en: "My Saved Surat Trip",
    gu: "મારી સેવ કરેલી સુરત ટ્રિપ",
  },
  noSaved: {
    en: "No attractions saved yet.",
    gu: "હજી કોઈ સ્થળ સેવ કર્યું નથી.",
  },
  clearAll: {
    en: "Clear All",
    gu: "બધું દૂર કરો",
  },
  done: {
    en: "Done",
    gu: "પૂર્ણ",
  },
  day: {
    en: "Day",
    gu: "દિવસ",
  },
  close: {
    en: "Close",
    gu: "બંધ કરો",
  },
  remove: {
    en: "Remove",
    gu: "દૂર કરો",
  },
  toastSaved: {
    en: "Saved to My Trip",
    gu: "મારી ટ્રિપમાં સેવ કર્યું",
  },
  toastRemoved: {
    en: "Removed from My Trip",
    gu: "મારી ટ્રિપમાંથી દૂર કર્યું",
  },
  toastAddedAll: {
    en: "All places added to My Trip",
    gu: "બધાં સ્થળો મારી ટ્રિપમાં ઉમેર્યાં",
  },
  toastCleared: {
    en: "My Trip cleared",
    gu: "મારી ટ્રિપ ખાલી કરી",
  },
  toastCopied: {
    en: "Plan copied to clipboard",
    gu: "પ્લાન કોપી થયો",
  },
  toastCopyFail: {
    en: "Could not copy. Please copy manually.",
    gu: "કોપી ન થયું. કૃપા કરીને જાતે કોપી કરો.",
  },
  toastReset: {
    en: "Plan reset to defaults",
    gu: "પ્લાન મૂળ સ્થિતિમાં પાછો",
  },
  toastPdf: {
    en: "Opening print dialog: choose “Save as PDF”",
    gu: "પ્રિન્ટ વિન્ડો ખુલે છે: “Save as PDF” પસંદ કરો",
  },
  toastShare: {
    en: "Opening WhatsApp…",
    gu: "WhatsApp ખુલે છે…",
  },
  toastStay: {
    en: "Opening hotel search in Google Maps…",
    gu: "Google Maps માં હોટેલ શોધ ખુલે છે…",
  },
  toastRoute: {
    en: "Opening route in Google Maps…",
    gu: "Google Maps માં રૂટ ખુલે છે…",
  },
  toastSafety: {
    en: "Safety & Dress Code",
    gu: "સલામતી અને ડ્રેસ કોડ",
  },
  toastLang: {
    en: "Language: English",
    gu: "ભાષા: ગુજરાતી",
  },
};

export const TABS = [
  {
    id: "day-1",
    key: "tab1",
  },
  {
    id: "day-2",
    key: "tab2",
  },
  {
    id: "day-3",
    key: "tab3",
  },
  {
    id: "food-shopping",
    key: "tab4",
  },
  {
    id: "budget-estimator",
    key: "tab5",
  },
];

export const GETTING_AROUND = [
  {
    id: "brts",
    icon: "bus",
    title: {
      en: "BRTS City Bus (Sitilink)",
      gu: "BRTS સિટી બસ (સિટીલિંક)",
    },
    body: {
      en: "Dedicated bus corridors connecting Surat Station, City Light, Adajan, Varachha, and Dumas Road.",
      gu: "સુરત સ્ટેશન, સિટી લાઇટ, અડાજણ, વરાછા અને ડુમસ રોડને જોડતા ખાસ બસ કોરિડોર.",
    },
  },
  {
    id: "auto",
    icon: "car",
    title: {
      en: "Auto-Rickshaws",
      gu: "ઓટો-રિક્ષા",
    },
    body: {
      en: "Widely available across Old Surat (Chowk Bazaar) and modern hubs; confirm fare or meter before boarding.",
      gu: "જૂના સુરત (ચોક બજાર) અને આધુનિક વિસ્તારોમાં સહેલાઈથી મળે છે; બેસતાં પહેલાં ભાડું કે મીટર નક્કી કરો.",
    },
  },
  {
    id: "metro",
    icon: "train",
    badge: true,
    title: {
      en: "Surat Metro",
      gu: "સુરત મેટ્રો",
    },
    body: {
      en: "Under phased development by GMRC; verify official operational corridor updates before relying on Metro transit.",
      gu: "GMRC દ્વારા તબક્કાવાર વિકાસ હેઠળ; મેટ્રો પર આધાર રાખતાં પહેલાં સત્તાવાર ચાલુ કોરિડોરની માહિતી ચકાસો.",
    },
  },
  {
    id: "cab",
    icon: "smartphone",
    title: {
      en: "App-based Cabs",
      gu: "એપ આધારિત કેબ",
    },
    body: {
      en: "Convenient for longer stretches such as Dumas Sea Face, Jahangirpura, and Airport transfers.",
      gu: "ડુમસ સી ફેસ, જહાંગીરપુરા અને એરપોર્ટ જેવા લાંબા અંતર માટે અનુકૂળ.",
    },
  },
  {
    id: "walk",
    icon: "footprints",
    title: {
      en: "Walking",
      gu: "ચાલવું",
    },
    body: {
      en: "Ideal for the compact Chowk Bazaar heritage cluster (Surat Fort, Clock Tower, Mughal Sarai).",
      gu: "ચોક બજારના નાના હેરિટેજ વિસ્તાર (સુરત કિલ્લો, ક્લોક ટાવર, મુઘલ સરાય) માટે ઉત્તમ.",
    },
  },
];

export const ESSENTIALS = [
  {
    id: "monday",
    tone: "alert",
    openByDefault: true,
    title: {
      en: "Monday Closure Notice",
      gu: "સોમવારની બંધી સૂચના",
    },
    body: {
      en: "Surat Fort (Sardar Patel Museum) and Science Centre (City Light) remain closed on Mondays and specified public holidays. Plan heritage & museum visits Tuesday–Sunday.",
      gu: "સુરત કિલ્લો (સરદાર પટેલ મ્યુઝિયમ) અને સાયન્સ સેન્ટર (સિટી લાઇટ) સોમવારે અને નિર્ધારિત જાહેર રજાઓમાં બંધ રહે છે. હેરિટેજ અને મ્યુઝિયમની મુલાકાત મંગળવારથી રવિવાર વચ્ચે ગોઠવો.",
    },
  },
  {
    id: "best-time",
    title: {
      en: "Best Time to Visit",
      gu: "મુલાકાત માટે શ્રેષ્ઠ સમય",
    },
    body: {
      en: "October to February offers pleasant weather for walking Old Surat and enjoying seasonal winter delicacies like Undhiyu and Ponk. Summers (April–June) can be hot and humid.",
      gu: "ઓક્ટોબરથી ફેબ્રુઆરી જૂના સુરતમાં ચાલવા અને ઊંધિયું-પોંક જેવી શિયાળુ વાનગીઓ માણવા માટે સુખદ હવામાન આપે છે. ઉનાળો (એપ્રિલ–જૂન) ગરમ અને ભેજવાળો હોઈ શકે.",
    },
  },
  {
    id: "reach",
    title: {
      en: "How to Reach Surat",
      gu: "સુરત કેવી રીતે પહોંચવું",
    },
    body: {
      en: "Air: Surat International Airport (STV) near Dumas Road. Rail: Surat Junction (ST) on the main Mumbai–Ahmedabad line. Road: Well connected via NH-48.",
      gu: "હવાઈ માર્ગ: ડુમસ રોડ પાસે સુરત આંતરરાષ્ટ્રીય એરપોર્ટ (STV). રેલ: મુંબઈ–અમદાવાદ મુખ્ય લાઇન પર સુરત જંક્શન (ST). માર્ગ: NH-48 દ્વારા સારી રીતે જોડાયેલું.",
    },
  },
  {
    id: "warnings",
    title: {
      en: "Important Warnings",
      gu: "મહત્વની ચેતવણીઓ",
    },
    body: {
      en: "Follow tidal safety advisories at Dumas Sea Face and avoid venturing into deep mudflats. Always double-check retail availability before visiting wholesale textile towers on Ring Road.",
      gu: "ડુમસ સી ફેસ પર ભરતીની સલામતી સૂચનાઓ પાળો અને ઊંડા કાદવમાં ન જશો. રિંગ રોડ પરના હોલસેલ ટેક્સટાઇલ ટાવરની મુલાકાત પહેલાં છૂટક ખરીદીની ઉપલબ્ધતા ચકાસો.",
    },
  },
  {
    id: "safety",
    title: {
      en: "Safety & Dress Code",
      gu: "સલામતી અને ડ્રેસ કોડ",
    },
    body: {
      en: "Modest attire is appreciated at Chintamani Jain Temple, Ambika Niketan, ISKCON, and BAPS Swaminarayan Temple. Carry light cotton clothing, water, and comfortable walking shoes for Old Surat lanes.",
      gu: "ચિંતામણી જૈન મંદિર, અંબિકા નિકેતન, ISKCON અને BAPS સ્વામિનારાયણ મંદિરમાં શાલીન પોશાક આવકાર્ય છે. જૂના સુરતની ગલીઓ માટે હળવા સુતરાઉ કપડાં, પાણી અને આરામદાયક ચાલવાના બૂટ સાથે રાખો.",
    },
  },
];

// Official SMC ticket rates used by the budget estimator (rupees).
export const RATES = {
  fort: {
    adult: 100,
    child: 50,
    senior: 50,
  },
  // Science Centre and Khoj list one rate for everyone above 18, so seniors pay the adult rate.
  sci: {
    adult: 60,
    child: 40,
    senior: 60,
  },
  khoj: {
    adult: 60,
    child: 40,
    senior: 60,
  },
  pop: {
    adult: 0,
    child: 40,
    senior: 0,
  },
  // SMC Nature Park: above 12 yrs Rs 30; children 3-12 and 65+ Rs 20. Seniors here are costed at the adult rate.
  sarthana: {
    adult: 30,
    child: 20,
    senior: 30,
  },
};

export const TRANSPORT_MODES = [
  {
    id: "auto",
    key: "modeAuto",
  },
  {
    id: "brts",
    key: "modeBrts",
  },
  {
    id: "cab",
    key: "modeCab",
  },
  {
    id: "car",
    key: "modeCar",
  },
];

export const DEFAULT_START = "Surat Railway Station, Surat, Gujarat";

// Starting numbers for the editable estimates. These are NOT official prices.
export const DEFAULT_BUDGET = {
  adults: 2,
  children: 1,
  seniors: 0,
  days: 2,
  mode: "auto",
  meal: 400,
  transport: 500,
  shopping: 1000,
  tickets: {
    fort: true,
    sci: true,
    khoj: false,
    pop: false,
    sarthana: false,
  },
};

export const STORAGE_KEY = "gujarat_travel_my_trip_surat_v1";

export const CITY_META = {
  slug: "surat",
  nameEn: "Surat",
  nameGu: "સુરત",
  mapsQuerySuffix: "Surat Gujarat",
  brandHeader: "SURAT EXPLORER – GUJARAT TRAVEL ASSISTANT",
  art: "surat",
};

// Ticket checkboxes in the budget estimator. Each id needs an entry in RATES (Power of Play is for children only).
export const TICKET_ITEMS = [
  { id: "fort", nameKey: "ticketFort", rateKey: "ticketFortRate" },
  { id: "sci", nameKey: "ticketSci", rateKey: "ticketSciRate" },
  { id: "khoj", nameKey: "ticketKhoj", rateKey: "ticketKhojRate" },
  { id: "pop", nameKey: "ticketPop", rateKey: "ticketPopRate" },
  { id: "sarthana", nameKey: "ticketSarthana", rateKey: "ticketSarthanaRate" },
];

// "Complete route": the first 5 stops of Day 1 and the first 4 stops of Day 2 (9 stops).
export const completeRouteStops = () => [...DAY_STOPS[1].slice(0, 5), ...DAY_STOPS[2].slice(0, 4)];

// Official pages used for the ticket rates and timings (shown in the Sources block).
export const SOURCES = [
  { en: "Surat Municipal Corporation – Surat Fort", gu: "સુરત મહાનગરપાલિકા – સુરત કિલ્લો", href: "https://www.suratmunicipal.gov.in/Services/SuratFortHome" },
  { en: "Surat Municipal Corporation – Ticket Rates (Science Centre)", gu: "સુરત મહાનગરપાલિકા – ટિકિટ દર (સાયન્સ સેન્ટર)", href: "https://www.suratmunicipal.gov.in/services/ticketrates" },
  { en: "Surat Municipal Corporation – Nature Park (Sarthana)", gu: "સુરત મહાનગરપાલિકા – નેચર પાર્ક (સરથાણા)", href: "https://suratmunicipal.gov.in/Services/NatureParkHome" },
];

export const ALL_STOPS = [...DAY_STOPS[1], ...DAY_STOPS[2], ...DAY_STOPS[3]];
