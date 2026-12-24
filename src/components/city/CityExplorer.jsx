'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Inter, Noto_Sans_Gujarati } from 'next/font/google';
import { useLang } from '../../lib/i18n';
import { useTrip } from '../../lib/trip';
import { createCityHelpers } from '../../lib/cityHelpers';
import { CityProvider } from './CityContext';
import { CityHeader, CityHero, QuickTabs } from './CityChrome';
import DaySection from './DaySection';
import FoodAndMarkets from './FoodAndMarkets';
import BudgetEstimator from './BudgetEstimator';
import TripSidebar from './TripSidebar';
import { FoodFinderModal } from './CityModals';
import Toasts from './Toasts';

const inter = Inter({ subsets: ['latin'], variable: '--font-city-inter', display: 'swap' });
const gujarati = Noto_Sans_Gujarati({ subsets: ['gujarati'], variable: '--font-city-gu', display: 'swap' });

// One explorer for every city. The city data (a module with DAY_STOPS, I18N, RATES, ...) comes in as `city`.
export default function CityExplorer({ city }) {
  const { DAY_STOPS, OPTIONAL_ATTRACTIONS = [], ALL_STOPS, I18N, TABS, DEFAULT_START, DEFAULT_BUDGET, CITY_META, ESSENTIALS, SOURCES = [] } = city;
  const H = useMemo(() => createCityHelpers(city), [city]);
  const { singleStopUrl, routeUrl, completeRouteUrl, staySearchUrl, calcBudget, inr } = H;
  const { lang, setLang } = useLang();
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const [start, setStart] = useState(DEFAULT_START);
  const [budget, setBudget] = useState(DEFAULT_BUDGET);
  const [showFood, setShowFood] = useState(false);
  const [foodFilter, setFoodFilter] = useState('all');
  const [copied, setCopied] = useState(false);
  const [openEssential, setOpenEssential] = useState(city.DEFAULT_ESSENTIAL || (ESSENTIALS && ESSENTIALS[0] && ESSENTIALS[0].id) || null);
  const [printMode, setPrintMode] = useState('itinerary');
  const [toasts, setToasts] = useState([]);

  const t = useCallback((k) => (I18N[k] ? I18N[k][lang] : k), [lang]);
  const gu = lang === 'gu';

  // ---- toasts ----
  const notify = useCallback((key) => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list.slice(-2), { id, key }]);
    setTimeout(() => setToasts((list) => list.filter((x) => x.id !== id)), 2800);
  }, []);

  // ---- saved places: one shared My Trip store (lib/trip.js), so /my-trip and both headers show the same stops ----
  const slug = CITY_META.slug;
  const { cityStops, cityToggle, cityAdd, cityClear, cityPrune, tripCount, loaded } = useTrip();
  const validIds = useMemo(() => new Set(ALL_STOPS.map((x) => x.id)), [ALL_STOPS]);
  const stored = cityStops[slug];
  const savedIds = useMemo(() => (stored || []).filter((id) => validIds.has(id)), [stored, validIds]);
  useEffect(() => {
    if (loaded && stored && stored.some((id) => !validIds.has(id))) cityPrune(slug, validIds);
  }, [loaded, stored, validIds, slug, cityPrune]);
  const toggleSave = (id) => {
    const on = savedIds.includes(id);
    cityToggle(slug, id);
    notify(on ? 'toastRemoved' : 'toastSaved');
  };
  const addAll = () => {
    cityAdd(slug, ALL_STOPS.map((x) => x.id));
    notify('toastAddedAll');
  };

  // ---- language ----
  useEffect(() => {
    const prev = document.documentElement.lang;
    document.documentElement.lang = gu ? 'gu' : 'en';
    return () => {
      document.documentElement.lang = prev;
    };
  }, [gu]);
  const toggleLang = () => {
    setLang(gu ? 'en' : 'gu');
    setTimeout(() => notify('toastLang'), 0);
  };

  // ---- scrolling and active tab ----
  const jump = (id) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  useEffect(() => {
    const els = TABS.map((x) => document.getElementById(x.id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (seen[0]) setActiveTab(seen[0].target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.1, 0.4, 0.8] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ---- maps links: everything follows the starting point ----
  const stopUrl = (q) => singleStopUrl(q, start);
  const dayUrl = (n) => routeUrl(DAY_STOPS[n], start);
  const completeUrl = useMemo(() => completeRouteUrl(start), [start]);
  const stayUrl = useMemo(() => staySearchUrl(start), [start]);

  // ---- budget ----
  const result = useMemo(() => calcBudget(budget), [budget]);

  // ---- actions ----
  const planText = () => {
    const nm = (s) => (gu ? s.nameGu : s.name);
    const day = (n, label) => `${label}\n` + (DAY_STOPS[n] || []).map((s) => `${s.stopNumber}. ${nm(s)} (${gu ? s.openingHoursGu || s.openingHours : s.openingHours})`).join('\n');
    return [
      CITY_META.brandHeader,
      `${gu ? 'શરૂઆત' : 'Starting point'}: ${start}`,
      '',
      day(1, t('day1Title')),
      '',
      day(2, t('day2Title')),
      '',
      day(3, t('day3Title')),
      '',
      ...(DAY_STOPS[4] ? [day(4, t('day4Title')), ''] : []),
      `${t('resTotal')}: ${inr(result.total)} (${inr(result.perPerson)} ${t('perPerson')}) · ${result.people}, ${budget.days} ${t('day')}`,
    ].join('\n');
  };
  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      notify('toastCopied');
    } catch {
      notify('toastCopyFail');
    }
  };
  const sharePlan = () => {
    const msg = `*${t('heroTitle')} – ${t('brand')}*\n${t('day1Title')}\n${t('day2Title')}\n${t('day3Title')}\n${t('resTotal')} (${budget.days}): ${inr(result.total)}`;
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    notify('toastShare');
  };
  const print = (mode) => {
    setPrintMode(mode);
    notify('toastPdf');
    setTimeout(() => window.print(), 250);
  };
  const resetPlan = () => {
    setStart(DEFAULT_START);
    setBudget(DEFAULT_BUDGET);
    notify('toastReset');
  };
  const openFood = (filter) => {
    setFoodFilter(filter || 'all');
    setShowFood(true);
  };
  const toggleEssential = (id) => setOpenEssential((cur) => (cur === id ? null : id));
  const safetyJump = () => {
    setOpenEssential('safety');
    notify('toastSafety');
    setTimeout(() => document.getElementById('essentials')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const dayProps = { lang, t, savedIds, onToggleSave: toggleSave, getStopUrl: stopUrl, onOpenFood: openFood, onRoute: () => notify('toastRoute') };

  return (
    <CityProvider value={city}>
    <div className={`explorer-root ${inter.variable} ${gujarati.variable}`} data-print={printMode}>
      <div
        className="min-h-screen flex flex-col bg-cream text-slate-800"
        style={{
          fontFamily: gu
            ? 'var(--font-city-gu, "Noto Sans Gujarati"), var(--font-city-inter, Inter), system-ui, "Segoe UI", Arial, sans-serif'
            : 'var(--font-city-inter, Inter), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Noto Sans Gujarati", sans-serif',
          lineHeight: gu ? 1.7 : undefined,
        }}
        lang={gu ? 'gu' : 'en'}
      >
        <CityHeader homeHref="/" t={t} tripCount={tripCount} onToggleLang={toggleLang} onOpenFood={openFood} stayUrl={stayUrl} onStay={() => notify('toastStay')} />
        <div className="max-w-[1240px] mx-auto px-4 pt-3 text-sm text-left print:hidden">
          <a href={gu ? '/gu/cities' : '/cities'} className="text-navy font-semibold hover:text-gold transition">← {gu ? 'શહેર પ્રમાણે એક્સપ્લોર' : 'Explore by City'}</a>
        </div>
        <CityHero t={t} copied={copied} onAddAll={addAll} onCopy={copyPlan} onShare={sharePlan} />
        <QuickTabs t={t} activeTab={activeTab} onTab={jump} />

        <main className="max-w-[1240px] w-full mx-auto px-4 py-8 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-10 min-w-0">
              <div className="bg-white border border-navy/10 rounded-2xl p-4 shadow-sm print:hidden">
                <label htmlFor="start-point" className="block text-xs font-bold text-navy-deep uppercase tracking-wider mb-1">
                  {t('startTitle')}
                </label>
                <input
                  id="start-point"
                  type="text"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  placeholder={t('startPlaceholder')}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-navy/25 rounded-xl focus:outline-none focus:border-navy-deep focus:ring-2 focus:ring-gold"
                />
                <p className="text-xs text-slate-600 mt-1.5">{t('startHelp')}</p>
              </div>
              <p className="hidden print:block text-sm">{t('startTitle').split('(')[0]}: <strong>{start}</strong></p>

              <DaySection
                {...dayProps}
                id="day-1"
                kicker={t('day1Kicker')}
                areas={t('day1Areas')}
                title={t('day1Title')}
                desc={t('day1Desc')}
                routeUrl={dayUrl(1)}
                routeLabel={t('day1Route')}
                stops={DAY_STOPS[1]}
              />
              <DaySection
                {...dayProps}
                id="day-2"
                kicker={t('day2Kicker')}
                areas={t('day2Areas')}
                title={t('day2Title')}
                desc={t('day2Desc')}
                routeUrl={dayUrl(2)}
                routeLabel={t('day2Route')}
                stops={DAY_STOPS[2]}
                notice={I18N.aquariumTitle ? { title: t('aquariumTitle'), badge: t('aquariumBadge'), text: t('aquariumText') } : undefined}
              />
              <DaySection
                {...dayProps}
                id="day-3"
                kicker={t('day3Kicker')}
                title={t('day3Title')}
                desc={t('day3Desc')}
                routeUrl={dayUrl(3)}
                routeLabel={t('day3Route')}
                stops={DAY_STOPS[3]}
              />
              {DAY_STOPS[4] ? (
                <DaySection
                  {...dayProps}
                  id="day-4"
                  kicker={t('day4Kicker')}
                  title={t('day4Title')}
                  desc={t('day4Desc')}
                  routeUrl={dayUrl(4)}
                  routeLabel={t('day4Route')}
                  stops={DAY_STOPS[4]}
                />
              ) : null}
              {OPTIONAL_ATTRACTIONS.length ? (
                <DaySection
                  {...dayProps}
                  id="optional-attractions"
                  kicker={t('optionalKicker')}
                  title={t('optionalTitle')}
                  desc={t('optionalDesc')}
                  stops={OPTIONAL_ATTRACTIONS}
                />
              ) : null}
              <FoodAndMarkets lang={lang} t={t} onOpenFood={openFood} getStopUrl={stopUrl} />
              <BudgetEstimator b={budget} setB={setBudget} r={result} t={t} onPrintWithBudget={() => print('budget')} />
              {SOURCES.length ? (
                <section id="sources" className="bg-white border border-navy/10 rounded-2xl p-4 sm:p-5 shadow-sm print:hidden" aria-labelledby="sources-title">
                  <h2 id="sources-title" className="text-lg font-bold text-navy-deep">{t('sourcesTitle')}</h2>
                  <p className="text-sm text-slate-600 mt-1">{t('sourcesIntro')}</p>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {SOURCES.map((s) => (
                      <li key={s.href}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-navy underline underline-offset-2 hover:text-navy-deep">{gu ? s.gu : s.en}</a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            <div className="lg:col-span-4 min-w-0">
              <TripSidebar
                lang={lang}
                t={t}
                savedCount={savedIds.length}
                copied={copied}
                completeRoute={completeUrl}
                stayUrl={stayUrl}
                openEssential={openEssential}
                onToggleEssential={toggleEssential}
                onRoute={() => notify('toastRoute')}
                onPrintItinerary={() => print('itinerary')}
                onReset={resetPlan}
                onAddAll={addAll}
                onCopy={copyPlan}
                onShare={sharePlan}
                onStay={() => notify('toastStay')}
                onSafety={safetyJump}
              />
            </div>
          </div>
        </main>

      </div>

      {showFood ? <FoodFinderModal lang={lang} t={t} filter={foodFilter} setFilter={setFoodFilter} onClose={() => setShowFood(false)} /> : null}
      <Toasts toasts={toasts} t={t} />
    </div>
    </CityProvider>
  );
}
