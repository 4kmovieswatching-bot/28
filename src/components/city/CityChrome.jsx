'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Bookmark, Compass, PlusCircle, Copy, Check, Share2, Menu, X, ChevronDown } from 'lucide-react';
import Link from '../L';
import { useLang } from '../../lib/i18n';
import { paths } from '../../lib/paths';
import { tp } from '../../lib/format';
import { buildNavItems } from '../layout';
import { IMG } from '../../lib/images';
import { useCity } from './CityContext';
import { SuratArt, AhmedabadArt, VadodaraArt, JamnagarArt, BhavnagarArt, GandhinagarArt, SomnathArt, JunagadhArt, AnandArt, DwarkaArt, BhujArt, GandhidhamArt } from './arts';

const ARTS = { surat: SuratArt, ahmedabad: AhmedabadArt, vadodara: VadodaraArt, jamnagar: JamnagarArt, bhavnagar: BhavnagarArt, gandhinagar: GandhinagarArt, somnath: SomnathArt, junagadh: JunagadhArt, anand: AnandArt, dwarka: DwarkaArt, bhuj: BhujArt, gandhidham: GandhidhamArt };

// Sticky dark navy header: brand, this city's section links, My Trip (with the shared count), EN / ગુજરાતી toggle,
// and a menu button that opens the same main menu as the site header (so it also works on a phone).
export function CityHeader({ homeHref = '/', t, tripCount, onToggleLang, onOpenFood, stayUrl, onStay }) {
  const { t: st, tx } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState('');
  const wrapRef = useRef(null);
  const items = buildNavItems(st, tx);
  const link = 'hover:text-gold transition';
  const row = 'block px-3 py-2.5 rounded-lg text-sm font-medium text-white/90 hover:bg-white/10 hover:text-gold transition';

  useEffect(() => {
    setOpen(false);
    setGroup('');
  }, [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onDown = (e) => wrapRef.current && !wrapRef.current.contains(e.target) && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [open]);
  const close = () => setOpen(false);

  return (
    <header ref={wrapRef} className="bg-navy-deep text-white sticky top-0 z-40 shadow-md border-b border-gold/30 print:hidden">
      <div className="max-w-[1240px] mx-auto px-4 h-16 flex items-center justify-between gap-2">
        <Link href={homeHref} className="flex items-center gap-2.5 min-w-0">
          {/* The site's own logo on a white tile, so its navy lettering stays readable on the dark header. */}
          <span className="bg-white rounded-lg px-1.5 sm:px-2 py-1 shadow flex items-center shrink-0">
            <img src={IMG.logo} alt="Gujarat Travel Assistant" width="144" height="36" className="block h-6 min-[400px]:h-8 sm:h-9 w-auto" />
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90" aria-label={t('heroTitle')}>
          <a href="#day-1" className={link}>{t('navDestinations')}</a>
          <button type="button" onClick={() => onOpenFood('all')} className={link}>{t('navFood')}</button>
          <a href={stayUrl} onClick={onStay} target="_blank" rel="noopener noreferrer" className={link}>{t('navStay')}</a>
          <a href="#budget-estimator" className={link}>{t('navBudget')}</a>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link href={paths.trip} aria-label={`${t('myTrip')} (${tripCount})`} className="inline-flex items-center gap-1.5 bg-navy-light hover:bg-navy border border-gold/40 text-xs font-semibold px-2 sm:px-3 py-1.5 rounded-lg transition">
            <Bookmark className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            <span className="hidden sm:inline">{t('myTrip')}</span>
            <span aria-live="polite" className="min-w-[1ch] text-center">{tripCount}</span>
          </Link>
          <button type="button" onClick={onToggleLang} className="bg-gold hover:bg-gold-hover text-navy-deep font-bold text-xs px-2.5 sm:px-3 py-1.5 rounded-lg transition" aria-label="English / ગુજરાતી">
            {t('langBtn')}
          </button>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="city-menu" aria-label={st('menuLbl')} className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/25 hover:bg-white/10 transition">
            {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="city-menu" className="absolute left-0 right-0 top-16 bg-navy-deep border-b border-gold/30 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="max-w-[1240px] mx-auto px-4 py-3 grid gap-3 md:grid-cols-2">
            <div className="md:hidden">
              <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-gold">{t('heroTitle')}</p>
              <a href="#day-1" onClick={close} className={row}>{t('navDestinations')}</a>
              <button type="button" onClick={() => { close(); onOpenFood('all'); }} className={row + ' w-full text-left'}>{t('navFood')}</button>
              <a href={stayUrl} onClick={() => { close(); onStay(); }} target="_blank" rel="noopener noreferrer" className={row}>{t('navStay')}</a>
              <a href="#budget-estimator" onClick={close} className={row}>{t('navBudget')}</a>
            </div>
            <nav aria-label={st('menuLbl')} className="md:col-span-2">
              <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-gold">Gujarat Travel Assistant</p>
              <div className="grid gap-x-4 md:grid-cols-2">
                {items.map((n) =>
                  n.kids ? (
                    <div key={n.id}>
                      <button type="button" onClick={() => setGroup((g) => (g === n.id ? '' : n.id))} aria-expanded={group === n.id} className={row + ' w-full flex items-center justify-between'}>
                        <span>{tp(n.label)}</span>
                        <ChevronDown className={'w-4 h-4 transition ' + (group === n.id ? 'rotate-180' : '')} aria-hidden="true" />
                      </button>
                      {group === n.id ? (
                        <ul className="ml-3 pl-3 border-l border-white/15 mb-1">
                          {n.kids.map((k) => (
                            <li key={k.href}>
                              <Link href={k.href} onClick={close} className={row}>{tp(k.label)}</Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : (
                    <Link key={n.id} href={n.href} onClick={close} className={row}>{tp(n.label)}</Link>
                  )
                )}
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}

// Gold line-art card: fort, clock tower, sun and river in one outline drawing.
// Hero banner with the headline, the three main actions and the line-art card.
export function CityHero({ t, copied, onAddAll, onCopy, onShare }) {
  const { CITY_META } = useCity();
  const Art = ARTS[CITY_META.art] || SuratArt;
  return (
    <section id="top" className="relative bg-[#06142E] text-white overflow-hidden print:bg-white print:text-black">
      <div className="max-w-[1240px] mx-auto px-4 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#FFC928]/15 border border-[#FFC928]/50 text-[#FFC928] text-xs font-semibold px-3 py-1 rounded-full">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            {t('heroEyebrow')}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">{t('heroTitle')}</h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">{t('heroDesc')}</p>
          <p className="text-[#FFC928] italic text-sm sm:text-base">{t('heroQuote')}</p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-full">{t('heroChip')}</span>
            <span className="bg-red-500/20 border border-red-300/40 text-red-100 px-3 py-1.5 rounded-full">{t('heroNote')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1 print:hidden">
            <button type="button" onClick={onAddAll} className="inline-flex items-center gap-1.5 bg-[#FFC928] hover:bg-[#F2B912] text-[#06142E] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg shadow transition">
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              {t('addAll')}
            </button>
            <button type="button" onClick={onCopy} className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/25 font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition">
              {copied ? <Check className="w-4 h-4 text-emerald-300" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              {copied ? t('copied') : t('copy')}
            </button>
            <button type="button" onClick={onShare} className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition">
              <Share2 className="w-4 h-4" aria-hidden="true" />
              {t('share')}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 print:hidden">
          <div className="bg-[#0D2147] border border-[#FFC928]/30 rounded-2xl p-4 shadow-lg">
            <div className="rounded-xl bg-[#06142E] border border-[#FFC928]/20 p-3">
              {CITY_META.heroImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={CITY_META.heroImage} alt={CITY_META.heroImageAlt || ''} width="1200" height="686" className="block w-full h-auto rounded-lg" loading="eager" />
              ) : (
                <Art />
              )}
            </div>
            <div className="mt-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[#FFC928] text-xs font-bold tracking-wider">{t('heroCardTitle')}</p>
                <p className="text-white/70 text-xs mt-0.5">{t('heroCoords')}</p>
              </div>
              <p className="text-white/70 text-xs shrink-0">{t('heroCardPlace')}</p>
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[#FFC928] border-t border-white/10 pt-2">{t('heroCardBadge')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Sticky five-tab bar. The active tab follows the section that is on screen.
export function QuickTabs({ t, activeTab, onTab }) {
  const { TABS } = useCity();
  return (
    <div className="bg-white border-b border-navy/10 sticky top-16 z-30 shadow-sm print:hidden">
      <nav className="max-w-[1240px] mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto" aria-label="Sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTab(tab.id)}
            aria-current={activeTab === tab.id ? 'true' : undefined}
            className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeTab === tab.id ? 'bg-navy-deep text-gold shadow-sm' : 'bg-cream text-navy-deep hover:bg-gold/25 border border-navy/10'
            }`}
          >
            {t(tab.key)}
          </button>
        ))}
      </nav>
    </div>
  );
}
