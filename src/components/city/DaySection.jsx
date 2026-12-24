'use client';

import { Navigation, AlertTriangle } from 'lucide-react';
import StopCard from './StopCard';

// A day header (navy bar with the route button), optional notices, and the stop cards.
export default function DaySection({ id, kicker, areas, title, desc, routeUrl, routeLabel, onRoute, stops, notice, lang, t, savedIds, onToggleSave, getStopUrl, onOpenFood }) {
  return (
    <section id={id} className="scroll-mt-36 space-y-4" aria-labelledby={id + '-title'}>
      <div className="bg-navy-deep text-white rounded-2xl p-4 sm:p-5 border-l-4 border-gold flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-xs font-bold uppercase tracking-wider text-gold">
            {kicker}
            {areas ? <span className="text-white/70 normal-case font-medium"> · {areas}</span> : null}
          </span>
          <h2 id={id + '-title'} className="text-xl sm:text-2xl font-bold mt-0.5">
            {title}
          </h2>
        </div>
        {routeUrl ? (
          <a
            href={routeUrl}
            onClick={onRoute}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-gold hover:bg-gold-hover text-navy-deep font-bold text-xs px-3.5 py-2 rounded-lg transition print:hidden"
          >
            <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
            {routeLabel}
          </a>
        ) : null}
      </div>
      {desc ? <p className="text-sm text-slate-700 px-1">{desc}</p> : null}
      {notice ? (
        <div className="bg-gold/15 border border-gold rounded-2xl p-3.5 flex items-start gap-3 text-xs sm:text-sm text-navy-deep" role="note">
          <AlertTriangle className="w-5 h-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <strong>{notice.title}</strong>
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">{notice.badge}</span>
            </div>
            <p className="mt-0.5">{notice.text}</p>
          </div>
        </div>
      ) : null}
      <div className="space-y-4">
        {stops.map((stop) => (
          <StopCard
            key={stop.id}
            stop={stop}
            lang={lang}
            t={t}
            isSaved={savedIds.includes(stop.id)}
            onToggleSave={onToggleSave}
            mapUrl={getStopUrl(stop.mapQuery)}
            onOpenFood={onOpenFood}
          />
        ))}
      </div>
    </section>
  );
}
