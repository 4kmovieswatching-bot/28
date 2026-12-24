# CHANGES (v113 candidate, 2026-12-21)

| Kaam | Status | Files | Source / note |
|---|---|---|---|
| A Statue of Unity | Done | src/data/rich.js | Laser show: "included with the ticket, subject to availability", exact time removed. Express Rs 1,030 and foreigner Rs 1,530 / Rs 830 added, labelled ticket partner, not official. ticketTiming (8 AM-6 PM, closed Monday) was already done in v112 (Incredible India, Gujarat Tourism). Jungle Safari and Glow Garden stay pending. |
| B Kankaria | Done | src/data/rich.js, src/data/ahmedabadData.js | Balloon Rs 100 removed, "confirm locally". Lake Rs 10 / Rs 5 per AMC Heritage (undated), confirm at the gate. Zoo Rs 20 / Rs 10, camera Rs 5 (secondary source). Not confirmed: pack's "some 2026 guides list Rs 25 / Rs 10" not written (no source seen). |
| C Dang route | Done | src/data/circuits.js | dang-region added as first stop of dang-circuit (Gujarat Tourism Dang page lists Waghai Botanical Garden, Gira Waterfalls, Saputara). |
| D Route-less destinations | Done (single stops) | src/data/circuits.js | 7 single-stop routes. No official page links the pairs (Palitana+Sarangpur, Balaram+Polo+Shamlaji), so none were joined. |
| E 9 rich entries | Done | src/data/rich.js | Gujarat Tourism pages (see destinations.js sources). Fee/FAQ/budget stay pending. Only 1 official source for amul-dairy-museum, ratanmahal, shamlaji, morbi-heritage (Not confirmed: second source). |
| F WhatsApp | Already done (v111) | extra-pages.js, layout.js, destination.js | Only with NEXT_PUBLIC_WHATSAPP_NUMBER. |
| G Ambardi | Done | src/data/rich.js, src/data/circuits.js | girlion AboutAmbardi: closed every Tuesday; 16 Jun-15 Oct closure NOT stated for Ambardi, so "confirm closure dates". |
| H Place dropdown | Done | src/components/tools.js | Ahmedabad, Surat, Vadodara, Rajkot, Bhavnagar, Bhuj, Jamnagar added; no default (placeholder). |
| I Rajkot Explorer | Already pending-based | src/data/rajkotData.js, README.md | Last checked 2026-12-21 in sources note; README line added. Sourced numbers kept (Incredible India / Gujarat Tourism); no new content. |
| J Version | Done | VERSION.txt, CHANGES.md | |

## v114 (2026-12-21): Travel Facilities page (UI approved by Meet)
- src/components/tools.js: search bar, 5 region pills (All, South Gujarat, Saurashtra, Kutch, North & Central), top two cards joined into one legend strip, back-to-top button. gu + en.
- src/app/globals.css: styles for the above; emergency cards equal height (tel: links already existed).
- Region comes from the Gujarat Tourism zone in each official URL; 14 pages without a zone in the URL placed by district.
- Not taken from the other document: sample facility lists (Parking/ATM/First Aid/Police Chowki for every place; not verified), "108 = Ambulance" (Incredible India: 102 ambulance, 108 disaster management; both kept as on the site).

## v115 (2026-12-22): Food Finder (UI approved by Meet)
- src/data/food-facilities.js: foodCategories now 25 (8 old + 17 new search categories), each with group and photo URL (Unsplash URLs from Meet's document). 5 categories have no photo because the document reused the same image for them; duplicates were not kept.
- src/components/tools.js: category search, 4 group tabs, photo banner with fallback (plain banner if image fails), back-to-top.
- src/app/globals.css: .food-ph banner style.
- Not applied: Must-Try dishes per city (no official source), "Open Now" toggle (Google Maps link cannot filter), GPS button ("Near my location" already uses the device location in Google Maps).
- Not confirmed: Unsplash photos not opened in the sandbox (host blocked); check on your PC that each photo matches its category.

## v116 (2026-12-22): audit corrections (src/data/rich.js only)
- Somnath Light & Sound: two somnath.org pages differ (FAQ 8-9 PM except monsoon; Darshan page 7:45-8:45 PM). Both shown, "confirm locally". Removed an unsourced "tickets around Rs 30".
- Gira Waterfall: Gujarat Tourism gives 3 km (description) and 6 km (directions) from Waghai; both shown. Removed unsourced Surat 115 km, Saputara 51 km, drive times, Bilimora and airport figures (now pending).
- Gir fees already matched the official page (guide 700/500/400, gypsy 2,500/3,500/4,500, permit 800/1,000, foreigner 7,360/9,200). The audit's "guide 400, gypsy 2,000" is the Girnar Nature Safari, not Gir.
- Not changed, not verified: Mahal campsite, Girnar ropeway, Tent City, Vadodara museum, Rani ki Vav Rs 30, Madhavpur fair dates (Incredible India 27-31 Mar 2026; Gujarat Tourism heading 26 Mar 2026).

## v117 (2026-12-22): Jamnagar Explorer (/jamnagar, /gu/jamnagar)
- New: src/data/jamnagarData.js, src/components/JamnagarExplorer.jsx, src/app/(en)/jamnagar/page.jsx, src/app/(gu)/gu/jamnagar/page.js. Edited: src/components/city/arts.jsx and CityChrome.jsx (JamnagarArt line art from the supplied file), tailwind.config.js, src/app/sitemap.js, src/components/cities.js, README.md.
- Verified: Lakhota Museum (jamnagar.nic.in): hours, closed days, Rs 25 / Rs 100, photography Rs 100 / Rs 500, L&S Sat-Sun 9-9:30 PM. Khambhalia Gate and Bala Hanuman, Pratap Vilas, Bhujia Kotha, Jam Ranjitsinhji Park hours (Gujarat Tourism, Jamnagar Municipal Corporation).
- Conflict kept visible: Khambhalia Gate hours (Gujarat Tourism dawn-dusk vs Municipal Corporation 3-9:30 PM) and century (17th vs 18th). Lakhota closed "2nd to 4th Saturdays" is the official wording.
- Removed as unverified: "listed by Jamnagar District Government" claims (Mandvi Tower, Pancheswar, Jain temples), Khijadiya "~10 km", Pirotan "18 NM", Marine Park "best Oct-Mar", NH-947, JGA code, "Brass City / world-famous" claims, food descriptions, Ambulance 108 (now 102).
- Not verified: Mandvi Tower, Darbargadh, BAPS, Rozi Port, Chandi Bazaar, Bandhani market, Khijadiya and Marine Park fees (all Verification Pending). No photo for the Jamnagar card (none supplied).

## v118 (2026-12-22): Jamnagar, verified items put back (src/data/jamnagarData.js)
- Khijadiya about 10 km NE (jamnagar.nic.in; Gujarat Tourism says 14 km by road), best Nov-Feb, morning to evening.
- Pirotan 18 NM from Bedi Port by boat, Oct-Mar (jamnagar.nic.in). Marine park: 56 km from Jamnagar, low tide only, permission from the Conservator of Forests office (Gujarat Tourism).
- Bhujiyo Kotho: dawn to dusk, restoration underway (Gujarat Tourism). Bandhani and brass: Incredible India wording.
- Still not put back (no official page found): "listed by Jamnagar District Government" for Mandvi Tower, Pancheswar, Jain temples; airport code JGA; NH-947; "Brass City / world-famous"; food descriptions.

## v119 (2026-12-22): Bhavnagar Explorer (/bhavnagar, /gu/bhavnagar)
- New: src/data/bhavnagarData.js, src/components/BhavnagarExplorer.jsx, src/app/(en)/bhavnagar/page.jsx, src/app/(gu)/gu/bhavnagar/page.js. Edited: src/components/city/CityExplorer.jsx (Day 4 section and plan text, shown only when a city has DAY_STOPS[4]; other cities unchanged), arts.jsx, CityChrome.jsx, tailwind.config.js, sitemap.js, cities.js, README.md.
- Verified: Nishkalank Mahadev (Gujarat Tourism): visit at low tide, 10 AM-2 PM depending on tides, about 1 km into the sea.
- Everything else stays Verification Pending (no official page read). Ambulance 108 changed to 102. Food descriptions made neutral. No Day 4 tab (the supplied TABS list has 5 tabs).

## v120 (2026-12-22): Travel Safety text only (no UI change)
- Edited: src/data/safety.js (Local rules, Road safety), src/data/food-facilities.js (1033 NHAI helpline added; PIB), src/components/tools.js (two Sections on SafetyPage).
- Declined (no official source): 1073, e-permits via Gujarat Tourism, GSRTC female seats, tide schedules, phone ban in Somnath/Dwarka, 24/7 claims. UI redesign not applied by user choice.

## v121 (2026-12-22): Travel Safety UI (user approved)
- Edited: src/components/tools.js (SafetyPage), src/app/globals.css (.ts-*). SOS bar 112/1091/181/1363 (numbers already on site from Incredible India), 8 equal-height cards in 2 columns with accent borders, back-to-top, note strip. Women safety card is generic advice only. Text claims from the doc without official source not used. Header helpline not changed (header has no helpline number).

## v122 (2026-12-22): Blog page UI (user approved UI changes)
- Edited: src/components/simple.js (BlogPage: search, category pills with counts, equal-height 4-column pastel cards, 4th section Food/culture/festivals, back-to-top), src/lib/paths.js (festivals), src/app/globals.css (.bl-*).
- Existing 12 articles kept. 3 new neutral food/festival/market cards written without unverified facts. Doc cards NOT used (unsourced claims: itineraries, tide schedules, e-permits, Rann Utsav permit; links /weather-seasons and /find-places and /road-trips do not exist as cards targets).

## v123 (2026-12-22): Travel Safety cards now have soft pastel backgrounds (src/components/tools.js, globals.css).

## v124 (2026-12-22): Gandhinagar Explorer (/gandhinagar, /gu/gandhinagar)
- New: src/data/gandhinagarData.js, src/components/GandhinagarExplorer.jsx, src/app/(en)/gandhinagar/page.jsx, src/app/(gu)/gu/gandhinagar/page.js. Edited: arts.jsx, CityChrome.jsx, tailwind.config.js, sitemap.js, cities.js, README.md. Shared CityExplorer.jsx not changed.
- Verified: Akshardham (BAPS operator site, not government: hours, Monday closed, exhibition and water show fees, dress code, phones/cameras), Dandi Kutir (Incredible India hours, closed Monday), Adalaj (GT 8-6, 19 km north of Ahmedabad), Sant Sarovar and Mahudi (Incredible India 6-8), Indroda (GT all day open, GEER, 30 km from Ahmedabad).
- Removed (no official source): Dandi Kutir Rs10/Rs200, Indroda closed Mondays, sector numbers, Sukhdi-Mahudi link, videography ban, coordinates kept. Doc source list entries not read (gandhinagarmunicipal.com, gandhinagar.nic.in, II Adalaj) dropped. Cityscape image sent by user not used (source/licence unknown, image slots empty).

## v125: Gandhinagar hero image (user-supplied, user said add it). CityChrome.jsx: optional CITY_META.heroImage (other cities unchanged, they use line art). Image is illustrative (looks AI-generated), alt text says so.

## v126: Jamnagar and Bhavnagar hero images (user-supplied; user said add). Illustrative images (look AI-generated), alt text says so. Files: public/images/jamnagar-hero.webp, bhavnagar-hero.webp; src/data/jamnagarData.js, bhavnagarData.js.

## v127 (2026-12-22): Somnath Explorer (/somnath, /gu/somnath) with user-supplied hero image
- New: src/data/somnathData.js, src/components/SomnathExplorer.jsx, src/app/(en)/somnath/page.jsx, src/app/(gu)/gu/somnath/page.js, public/images/somnath-hero.webp. Edited: arts.jsx, CityChrome.jsx, tailwind.config.js, sitemap.js, cities.js, README.md.
- Verified: somnath.org FAQ (entry free, darshan 6-10, aarti 7/12/7, L&S 8-9 PM except monsoon, gadgets and photography prohibited, free cloakroom), Gujarat Tourism and Incredible India museum pages (Thu-Tue 10:30-5:30, closed Wed and 2nd/4th Sat, about 300 m north of temple). L&S conflict (FAQ 8-9 vs darshan page 7:45-8:45) kept as Verification Pending. Ambulance 108 to 102. Food and market descriptions neutralised. girsomnath.nic.in could not be fetched, removed from sources. Hero image is illustrative (looks AI-generated), alt text says so.

## v128: City card images (Explore by City page and home city cards) for Jamnagar, Bhavnagar, Gandhinagar, Somnath, same card style as Surat/Ahmedabad/Vadodara/Rajkot. Alt text says AI-generated illustration. File: src/components/cities.js.

## v129: City cards: View plan link aligned at card bottom (src/components/cities.js class city-card, src/app/globals.css).

## v130 (2026-12-23): Junagadh Explorer (/junagadh, /gu/junagadh) + Somnath Bhalka Tirth and Triveni Sangam verified
- New: src/data/junagadhData.js, src/components/JunagadhExplorer.jsx, src/app/(en)/junagadh/page.jsx, src/app/(gu)/gu/junagadh/page.js. Edited: arts.jsx, CityChrome.jsx, tailwind.config.js, sitemap.js, cities.js, README.md, src/data/somnathData.js.
- Verified: Uparkot dawn-dusk and contents (Gujarat Tourism), Bhalka Tirth 6am-10pm and Triveni Sangam dawn-dusk (Gujarat Tourism), ropeway 7-5 (operator site Udan Khatola, not government). Removed (no official source): Sakkarbaug closed Wednesday, Darbar Hall temporarily closed, Science Museum, coins museum, nearby-site claims, Ambaji ropeway claim. Ambulance 108 to 102. Fees all Verification Pending. No Junagadh photo supplied: line art used.

## v131: Junagadh restored items on user request. Sakkarbaug closed Wednesday and fee Rs20/Rs5 now VERIFIED from Central Zoo Authority (cza.nic.in, undated listing). Darbar Hall: closed claim replaced by Verification Pending plus unofficial press note about Aug 2026 reopening. Science Museum, Majevadi Gate and Coins Museum, Datar and Jama Masjid notes restored, each labelled unverified/confirm locally. Ropeway-to-Ambaji line not restored (no source).

## v132: Anand Explorer (/anand, /gu/anand) added from user doc, adapted to route groups. Verified: GT lists Dairy Museum and Amul Dairy Factory (2-hour guided walk); anand.nic.in: Sardar monuments and home in Karamsad; GT lists Stambheshwar Mahadev under Bharuch. Removed as unsourced: "separate booking required", 1 km Sardar House distance, Jambusar taluka, tide claim, ISKCON description, coordinates, "Milk Capital" label, ambulance 108 -> 102, market/food claims neutralised. Jova Jevi Duniya 119 kept as unverified. No photo (line art).

## v133: Anand corrections. Vadtal is in Kheda district (kheda.nic.in: Nadiad taluka, 12 km from Anand station), not Anand district: labels fixed. BAPS Anand hours/aarti added from Gujarat Tourism. Bochasan note from anand.nic.in. Sources added.

## v134: Junagadh details from Gujarat Tourism: Ashoka edicts 8-6 daily, Rs25 Indians / Rs250 foreigners; Mahabat Maqbara dawn-dusk + description; Girnar Hill dawn-dusk, ~10,000 steps; Damodar Kund description (no hours); Buddhist Caves (Khapra Kodiya) dawn-dusk. 5 sources added. Still pending: Bhavnath, Muchkunda, Baba Pyare, Narsinh Mehta, Darbar Hall, Willingdon Dam etc.

## v135: Junagadh and Anand hero illustrations (original SVG drawn with code, rendered to webp 1200x686; not photographs, no known artwork). Used on city pages and city cards. Source SVGs kept in scratchpad img/.

## v136: Dwarka, Morbi, Navsari, Nadiad Explorers added (/dwarka, /morbi, /navsari, /nadiad and /gu/...). Nadiad uses slug nadiad (doc said nadiyad). Verified: Dwarkadhish hours 6:30-1, 5-9:30 and Nageshwar dawn-dusk (Incredible India); Sudarshan Setu 2.32 km, opened 25 Feb 2024 (PM India); J.N. Tata Birthplace Mon-Sat 10-1 and 3-5, closed Sun/holidays, free (Tata Central Archives); Dandi memorial GT 9:30-7:30 but memorial site differs -> kept pending; Santram/Galteshwar (Thasra taluka)/Vadtal/Gopaldas Haveli 16 km from Nadiad (Kheda district site); Morbi Green Chowk/Nehru Gate/Suspension Bridge/Jadeshwar/Matel (Morbi district site). Removed unsourced: coordinates, 19-20 km Dandi, 50 km Galteshwar/Sarnal, Narara tide claim as fact, market/food claims, Atash Behram restriction wording, ceramic prior-approval, dev notes shown to users. Ambulance 108->102. Added code-drawn illustrations (not photos). Jhulto Pul kept as do-not-assume-open notice.

## v137: Bhuj and Gandhidham Explorers added (/bhuj, /gandhidham and /gu/...). Verified: Aina Mahal and Prag Mahal 9-12 and 3-6 (Incredible India); Smritivan Tue-Sun, memorial 5AM-11PM (free 5-9AM, Rs20 after), museum 11-7, closed Monday, museum Rs300 adult / Rs100 child (Gujarat Tourism); Regional Science Centre 10-8, closed Monday, Rs20/50 (Gujarat Tourism); Kutch Museum closed 2nd and 4th Saturday; Sharad Baug 9-12 and 3-5:45 Sat-Thu; Swaminarayan Mandir 6-11 and 4-9; Vijay Vilas 7-7; Lakhpat sunrise-sunset; Dholavira ~250 km, ASI portal tickets; Dhordo ~81 km from Bhuj; Gandhi Samadhi, Purneshwar, Bhadreshwar from kachchh.nic.in. Corrected doc: Prag Mahal 9-6 -> 9-12 and 3-6; Science Centre fees added; Smritivan fees added (museum rates in budget calculator, seniors counted as adults). Removed unsourced: all hero coordinates, 'Official permit required' for White Rann (not stated on official pages), Kandla/Mundra 'restricted' wording, Steam Engine Museum 'near station', Hiralaxmi hours, Nirona craft claim, food/market claims, dev notes shown to users ('Verify Day 3 route button'); ambulance 108->102. Part 2 checklist (Anand, Bhavnagar, Somnath, Dwarka): already matched v136; doc's 'Jambusar taluka' and '~1 km Sardar House' stay removed (not on official pages); Vadtal stays in Kheda district. Code-drawn hero illustrations (not photos).

## v138: Bhuj: added Ramkund Stepwell, Bhujia Hill and Fort, Kutch Fossil Park, Kateshwar (Siyot) Buddhist Caves, Pingleshwar Mahadev Beach (Incredible India / Gujarat Tourism listings; hours and fees Verification Pending). Fixed doubled 'Starting Point (...) (Verification Pending)' text on first stops in Bhuj and Gandhidham (data only, shared component unchanged).

## v139: Explore by City audit. City card day labels aligned with each Explorer: Navsari (2 city days + 3A/3B/3C excursions), Anand and Nadiad (district excursions), Rajkot (+ day trips), Jamnagar (separate wildlife excursions), Ahmedabad (optional day, same as its Explorer). Bhavnagar: Day 4 Palitana section existed but had no tab; tab added (Day 4 Palitana; Food and Budget tabs renumbered 5 and 6).

## v140
- My Trip unified: one store in `src/lib/trip.js` (key `gta-trip-city`) for destinations + city-guide stops; old `gujarat_travel_my_trip_<city>_v1` keys migrated (validated, deduped, removed only after successful write). /my-trip and /gu/my-trip show city stops grouped by city with remove / remove all; header counts (site + city) in sync.
- Branded 404 for /abc and /gu/abc via Next `global-not-found` (experimental flag), links Home / Destinations / My Trip (EN + GU).
- City header: menu button with city section links + full site menu, My Trip link with count, EN/ગુજરાતી toggle, /gu routes on Gujarati pages.
- 404 hydration fix: on the global 404 the page shell is drawn after load (the server cannot see /gu in the URL), removing React hydration warning #418 on /gu/... 404 pages. New file `src/components/ShellAfterLoad.jsx`; `RootShell` has `afterLoad` prop.

## v141
- Colour contrast: added the "Text contrast fixes" block at the end of `src/app/globals.css` (from Meet's file), with two corrections: active menu link text is navy on its orange pill (brown text was 2.1:1), and orange menu text in dark mode is lighter (#ffb15c). Automated WCAG AA check on 19 pages (light + dark): 0 failing text combinations. Theme colours unchanged.

## v142 (built on v140; colours unchanged, v141 contrast change not included)
- "City guide" link on destination and district pages now exists for all 16 City Explorers (only where the Explorer covers that place). Kutch district links to both Bhuj and Gandhidham. Files: `src/components/cities.js`.
