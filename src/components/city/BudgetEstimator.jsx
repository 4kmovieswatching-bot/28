'use client';

import { Calculator, Minus, Plus, Download } from 'lucide-react';
import { inr } from '../../lib/cityHelpers';
import { useCity } from './CityContext';

const MODE_KEY = { auto: 'modeAuto', brts: 'modeBrts', cab: 'modeCab', car: 'modeCar' };

function Stepper({ label, value, min, max, onChange }) {
  return (
    <div>
      <span className="block text-xs font-bold text-navy-deep mb-1">{label}</span>
      <div className="flex items-center border border-navy/20 rounded-xl overflow-hidden bg-white" role="group" aria-label={label}>
        <button type="button" aria-label={'− ' + label} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className="px-3 py-2 text-navy-deep hover:bg-gold/25 disabled:opacity-40">
          <Minus className="w-4 h-4" aria-hidden="true" />
        </button>
        <span className="flex-1 text-center font-bold text-navy-deep tabular-nums" aria-live="polite">{value}</span>
        <button type="button" aria-label={'+ ' + label} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} className="px-3 py-2 text-navy-deep hover:bg-gold/25 disabled:opacity-40">
          <Plus className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}


// Controlled form: all values live in the page so Copy / Share / PDF can use the same totals.
export default function BudgetEstimator({ b, setB, r, t, onPrintWithBudget }) {
  const { TRANSPORT_MODES, TICKET_ITEMS } = useCity();
  const set = (k) => (v) => setB({ ...b, [k]: v });
  const text = (k) => (e) => setB({ ...b, [k]: e.target.value });
  const num = 'w-28 px-2 py-1.5 border border-navy/25 rounded-lg text-right font-semibold bg-white';
  return (
    <section id="budget-estimator" className="scroll-mt-36 space-y-4" aria-labelledby="budget-title" data-print-budget>
      <div className="bg-navy-deep text-white rounded-2xl p-4 sm:p-5 border-l-4 border-gold">
        <span className="text-xs font-bold uppercase tracking-wider text-gold">{t('budgetKicker')}</span>
        <h2 id="budget-title" className="text-xl sm:text-2xl font-bold mt-0.5 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-gold" aria-hidden="true" />
          {t('budgetTitle')}
        </h2>
        <p className="text-sm text-white/80 mt-1">{t('budgetSub')}</p>
      </div>

      <div className="bg-white border border-navy/10 rounded-2xl p-4 sm:p-5 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <Stepper label={t('adults')} value={b.adults} min={1} max={30} onChange={set('adults')} />
          <Stepper label={t('children')} value={b.children} min={0} max={20} onChange={set('children')} />
          <Stepper label={t('seniors')} value={b.seniors || 0} min={0} max={20} onChange={set('seniors')} />
          <label className="block">
            <span className="block text-xs font-bold text-navy-deep mb-1">{t('numDays')}</span>
            <select value={b.days} onChange={(e) => setB({ ...b, days: Number(e.target.value) })} className="w-full px-3 py-2.5 border border-navy/20 rounded-xl text-sm font-semibold bg-white">
              <option value={2}>{t('days2')}</option>
              <option value={3}>{t('days3')}</option>
            </select>
          </label>
          <label className="block">
            <span className="block text-xs font-bold text-navy-deep mb-1">{t('transportMode')}</span>
            <select value={b.mode} onChange={text('mode')} className="w-full px-3 py-2.5 border border-navy/20 rounded-xl text-sm font-semibold bg-white">
              {TRANSPORT_MODES.map((m) => (
                <option key={m.id} value={m.id}>{t(m.key)}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-cream border border-navy/10 rounded-2xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-navy-deep">{t('ticketsTitle')}</h3>
              <span className="text-[11px] bg-emerald-100 text-emerald-900 font-bold px-2 py-0.5 rounded">{t('ticketsBadge')}</span>
            </div>
            <p className="text-xs text-slate-600">{t('ticketsHelp')}</p>
            {TICKET_ITEMS.map((x) => (
              <label key={x.id} className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer bg-white border border-navy/10 rounded-xl p-2.5">
                <input
                  type="checkbox"
                  checked={!!b.tickets[x.id]}
                  onChange={(e) => setB({ ...b, tickets: { ...b.tickets, [x.id]: e.target.checked } })}
                  className="mt-0.5 w-4 h-4 shrink-0 accent-navy-deep"
                />
                <span className="flex-1 min-w-0">
                  <strong className="block text-navy-deep">{t(x.nameKey)}</strong>
                  <span>{t(x.rateKey)}</span>
                </span>
                <span className="font-bold text-navy-deep tabular-nums">{inr(r[x.id])}</span>
              </label>
            ))}
            <p className="text-[11px] text-slate-600">{t('ageNote')}</p>
          </div>

          <div className="bg-white border border-navy/15 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-navy-deep">{t('estTitle')}</h3>
              <span className="text-[11px] bg-gold/30 text-navy-deep font-bold px-2 py-0.5 rounded">{t('estBadge')}</span>
            </div>
            <p className="text-xs text-slate-600">{t('estHelp')}</p>
            {[
              { k: 'meal', label: t('estFood'), help: t('estFoodHelp'), step: 50 },
              { k: 'transport', label: t('estTransport'), help: t('estTransportMode') + ' ' + t(MODE_KEY[b.mode]) + ' ' + t('estEditable'), step: 50 },
              { k: 'shopping', label: t('estShopping'), help: t('estShoppingHelp'), step: 100 },
            ].map((f) => (
              <div key={f.k} className="flex items-center justify-between gap-3 text-xs">
                <label htmlFor={'est-' + f.k} className="text-slate-700 min-w-0">
                  <span className="block font-semibold text-navy-deep">{f.label}</span>
                  <span className="block text-slate-500">{f.help}</span>
                </label>
                <input id={'est-' + f.k} type="number" inputMode="numeric" min={0} step={f.step} value={b[f.k]} onChange={text(f.k)} className={num} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-live="polite">
          {[
            ['resTickets', r.tickets],
            ['resFood', r.food],
            ['resTransport', r.transport],
            ['resShopping', r.shopping],
          ].map(([k, v]) => (
            <div key={k} className="p-3 rounded-xl bg-cream border border-navy/10">
              <span className="text-[11px] text-slate-600 block">{t(k)}</span>
              <span className="text-base font-bold text-navy-deep tabular-nums">{inr(v)}</span>
            </div>
          ))}
        </div>

        <div className="bg-navy-deep text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4" aria-live="polite">
          <div>
            <span className="text-xs text-gold uppercase font-semibold tracking-wider">{t('resTotal')}</span>
            <div className="text-2xl sm:text-3xl font-extrabold tabular-nums">
              {inr(r.total)}{' '}
              <span className="text-base font-semibold text-gold">({inr(r.perPerson)} {t('perPerson')})</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onPrintWithBudget}
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-navy-deep font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg transition print:hidden"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            {t('pdfWithBudget')}
          </button>
        </div>
      </div>
    </section>
  );
}
