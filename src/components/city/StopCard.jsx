'use client';

import SafeImage from './SafeImage';
import { MapPin, Clock, Ticket, Navigation, Bookmark, BookmarkCheck, Utensils, ExternalLink } from 'lucide-react';

// One stop of an itinerary. Pure display: all state and handlers come in as props.
export default function StopCard({ stop, lang, t, isSaved, onToggleSave, mapUrl, onOpenFood }) {
  const gu = lang === 'gu';
  const name = gu ? stop.nameGu : stop.name;
  const notes = gu ? stop.notesGu : stop.notes;
  const badgeText = stop.isOptional ? (gu ? 'વૈકલ્પિક' : 'Optional') : `${t('stopNo')}${stop.stopNumber}`;

  return (
    <article
      id={stop.id}
      className="bg-white border border-navy/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row print:break-inside-avoid print:shadow-none"
    >
      <div className="sm:w-52 md:w-56 shrink-0 relative bg-navy-light print:hidden">
        <SafeImage
          src={stop.image}
          alt={stop.name}
          className="block w-full h-48 sm:h-full object-cover"
          fallback={
            <div className="w-full h-48 sm:h-full min-h-[8rem] flex items-center justify-center text-gold" role="img" aria-label={stop.name}>
              <MapPin className="w-10 h-10" aria-hidden="true" />
            </div>
          }
        />
        <span className="absolute top-3 left-3 bg-navy-deep text-gold font-bold text-xs px-2.5 py-1 rounded-md shadow">
          {badgeText}
        </span>
      </div>

      <div className="p-4 flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-navy bg-gold/25 border border-gold/60 px-2 py-0.5 rounded">
                {gu ? stop.categoryGu || stop.category : stop.category}
              </span>
              <h3 className="text-lg font-bold text-navy-deep mt-1.5 leading-snug break-words">
                <span className="hidden print:inline">{stop.isOptional ? '• ' : `${stop.stopNumber}. `}</span>
                {name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onToggleSave(stop.id)}
              aria-pressed={isSaved}
              className={`px-2.5 py-2 rounded-lg border text-xs font-semibold shrink-0 transition print:hidden ${
                isSaved ? 'bg-navy-deep text-gold border-navy-deep' : 'bg-white text-navy border-navy/20 hover:border-navy-deep'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4 inline mr-1" aria-hidden="true" /> : <Bookmark className="w-4 h-4 inline mr-1" aria-hidden="true" />}
              {isSaved ? t('saved') : t('save')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3 text-xs sm:text-sm text-slate-700">
            <div className="flex items-start gap-1.5 min-w-0">
              <Navigation className="w-4 h-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
              <span className="break-words min-w-0">
                <strong>{t('distance')}</strong> {gu ? stop.distanceFromPrevGu || stop.distanceFromPrev : stop.distanceFromPrev}{stop.approxDuration !== stop.distanceFromPrev ? ` (${gu ? stop.approxDurationGu || stop.approxDuration : stop.approxDuration})` : ''}
              </span>
            </div>
            <div className="flex items-start gap-1.5 min-w-0">
              <Ticket className="w-4 h-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
              <span className="break-words min-w-0">
                <strong>{t('ticket')}</strong> {gu ? stop.ticketPriceGu : stop.ticketPrice}
              </span>
            </div>
            <div className="flex items-start gap-1.5 md:col-span-2 min-w-0">
              <Clock className="w-4 h-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
              <span className="break-words min-w-0">
                <strong>{t('hours')}</strong> {gu ? stop.openingHoursGu : stop.openingHours}
              </span>
            </div>
          </div>

          {notes ? (
            <p className="mt-2.5 text-xs text-slate-700 bg-cream border border-navy/10 rounded-lg px-3 py-2">{notes}</p>
          ) : null}
        </div>

        <div className="mt-4 pt-3 border-t border-navy/10 flex flex-wrap items-center justify-between gap-2 print:hidden">
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-navy-deep hover:bg-navy-light text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition"
          >
            <MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            {t('directions')}
            <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
          </a>
          {stop.isFoodStop ? (
            <button
              type="button"
              onClick={() => onOpenFood('all')}
              className="inline-flex items-center gap-1.5 bg-gold hover:bg-gold-hover text-navy-deep text-xs font-bold px-3.5 py-2 rounded-lg transition"
            >
              <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
              {t('openFoodFinder')}
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
