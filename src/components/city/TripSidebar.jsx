'use client';

import { Navigation, Download, RotateCcw, PlusCircle, Copy, Check, Share2, Hotel, ShieldAlert, ChevronDown, Bus, Car, Train, Smartphone, Footprints, Info } from 'lucide-react';
import { useCity } from './CityContext';

const ICONS = { bus: Bus, car: Car, train: Train, smartphone: Smartphone, footprints: Footprints };
const btn = 'w-full flex items-center justify-center gap-2 font-bold text-xs sm:text-sm py-2.5 px-4 rounded-lg transition';

// Right column: actions, quick tools, getting around, and the A-to-Z accordion.
export default function TripSidebar({ lang, t, savedCount, copied, completeRoute, stayUrl, openEssential, onToggleEssential, onRoute, onPrintItinerary, onReset, onAddAll, onCopy, onShare, onStay, onSafety }) {
  const { GETTING_AROUND, ESSENTIALS } = useCity();
  const gu = lang === 'gu';
  return (
    <aside className="space-y-5 lg:sticky lg:top-32 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto lg:pr-1 print:static print:max-h-none" aria-label={t('actionsTitle')}>
      <div className="bg-navy-deep text-white rounded-2xl p-4 shadow-md space-y-2.5 border-t-4 border-gold print:hidden">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gold">{t('actionsTitle')}</h3>
          <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">{t('ready')}</span>
        </div>
        <a href={completeRoute} onClick={onRoute} target="_blank" rel="noopener noreferrer" className={btn + ' bg-gold hover:bg-gold-hover text-navy-deep shadow'}>
          <Navigation className="w-4 h-4" aria-hidden="true" />
          {t('openRoute')}
        </a>
        <p className="text-[11px] text-white/70 -mt-1">{t('routeNote')}</p>
        <button type="button" onClick={onPrintItinerary} className={btn + ' bg-white hover:bg-cream text-navy-deep'}>
          <Download className="w-4 h-4 text-navy" aria-hidden="true" />
          {t('pdfItin')}
        </button>
        <button type="button" onClick={onReset} className={btn + ' bg-navy-light hover:bg-navy text-white/90 border border-white/15 !font-semibold'}>
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          {t('reset')}
        </button>
      </div>

      <div className="bg-white border border-navy/10 rounded-2xl p-4 shadow-sm space-y-2.5 print:hidden">
        <h3 className="text-xs font-bold uppercase tracking-wider text-navy">{t('toolsTitle')}</h3>
        <button type="button" onClick={onAddAll} className={btn + ' bg-navy-deep hover:bg-navy-light text-white justify-between'}>
          <span className="inline-flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-gold" aria-hidden="true" />
            {t('addAll')}
          </span>
          <span className="text-[11px] bg-gold text-navy-deep px-2 py-0.5 rounded-full font-extrabold" aria-live="polite">
            {savedCount} {t('savedWord')}
          </span>
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={onCopy} className={btn + ' bg-cream hover:bg-gold/25 text-navy-deep border border-navy/10 !font-semibold'}>
            {copied ? <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
            {copied ? t('copied') : t('copy')}
          </button>
          <button type="button" onClick={onShare} className={btn + ' bg-emerald-600 hover:bg-emerald-500 text-white !font-semibold'}>
            <Share2 className="w-4 h-4" aria-hidden="true" />
            {t('share')}
          </button>
          <a href={stayUrl} onClick={onStay} target="_blank" rel="noopener noreferrer" className={btn + ' bg-cream hover:bg-gold/25 text-navy-deep border border-navy/10 !font-semibold'}>
            <Hotel className="w-4 h-4" aria-hidden="true" />
            {t('stay')}
          </a>
          <button type="button" onClick={onSafety} className={btn + ' bg-cream hover:bg-gold/25 text-navy-deep border border-navy/10 !font-semibold'}>
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            {t('safety')}
          </button>
        </div>
      </div>

      <div className="bg-white border border-navy/10 rounded-2xl p-4 shadow-sm space-y-3 print:break-inside-avoid">
        <h3 className="text-base font-bold text-navy-deep border-b border-navy/10 pb-2 flex items-center gap-2">
          <Bus className="w-4 h-4 text-navy" aria-hidden="true" />
          {t('gettingTitle')}
        </h3>
        <ul className="space-y-3">
          {GETTING_AROUND.map((c) => {
            const Icon = ICONS[c.icon] || Bus;
            return (
              <li key={c.id} className="flex items-start gap-2.5">
                <span className="mt-0.5 w-7 h-7 shrink-0 rounded-lg bg-gold/25 text-navy flex items-center justify-center">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 text-xs text-slate-700">
                  <div className="font-bold text-navy-deep flex flex-wrap items-center gap-2">
                    {gu ? c.title.gu : c.title.en}
                    {c.badge ? <span className="text-[10px] bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded">{t('verifyStatus')}</span> : null}
                  </div>
                  <p className="mt-0.5">{gu ? c.body.gu : c.body.en}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div id="essentials" className="bg-white border border-navy/10 rounded-2xl p-4 shadow-sm space-y-2 scroll-mt-36 print:break-inside-avoid">
        <h3 className="text-base font-bold text-navy-deep border-b border-navy/10 pb-2 flex items-center gap-2">
          <Info className="w-4 h-4 text-navy" aria-hidden="true" />
          {t('essentialsTitle')}
        </h3>
        {ESSENTIALS.map((e) => {
          const open = openEssential === e.id;
          const alert = e.tone === 'alert';
          return (
            <div key={e.id} className={`rounded-xl border ${alert ? 'bg-red-50 border-red-200' : 'bg-cream border-navy/10'}`}>
              <button
                type="button"
                id={'ess-btn-' + e.id}
                aria-expanded={open}
                aria-controls={'ess-panel-' + e.id}
                onClick={() => onToggleEssential(e.id)}
                className="w-full flex items-center justify-between gap-2 text-left px-3 py-2.5 text-sm font-bold text-navy-deep"
              >
                <span>{gu ? e.title.gu : e.title.en}</span>
                <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <div id={'ess-panel-' + e.id} role="region" aria-labelledby={'ess-btn-' + e.id} className={`px-3 pb-3 text-xs text-slate-700 ${open ? 'block' : 'hidden print:block'}`}>
                {gu ? e.body.gu : e.body.en}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
