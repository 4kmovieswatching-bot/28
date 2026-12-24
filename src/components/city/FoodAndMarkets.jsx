'use client';

import { Utensils, MapPin, ShoppingBag } from 'lucide-react';
import { useCity } from './CityContext';
import SafeImage from './SafeImage';

// Food cards (open the Food Finder) and textile / diamond market cards (open Google Maps).
export default function FoodAndMarkets({ lang, t, onOpenFood, getStopUrl }) {
  const { FOOD_ITEMS, MARKETS } = useCity();
  const gu = lang === 'gu';
  return (
    <section id="food-shopping" className="scroll-mt-36 space-y-6" aria-labelledby="food-shopping-title">
      <div className="bg-navy-deep text-white rounded-2xl p-4 sm:p-5 border-l-4 border-gold flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-xs font-bold uppercase tracking-wider text-gold">{t('foodKicker')}</span>
          <h2 id="food-shopping-title" className="text-xl sm:text-2xl font-bold mt-0.5">
            {t('foodTitle')}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onOpenFood('all')}
          className="inline-flex items-center gap-1.5 bg-gold hover:bg-gold-hover text-navy-deep font-bold text-xs px-3.5 py-2 rounded-lg transition print:hidden"
        >
          <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
          {t('openFinder')}
        </button>
      </div>
      <p className="text-sm text-slate-700 px-1">{t('foodDesc')}</p>

      <div>
        <h3 className="text-lg font-bold text-navy-deep mb-3">{t('foodSpecialties')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {FOOD_ITEMS.map((food) => (
            <article key={food.id} className="bg-white border border-navy/10 rounded-2xl overflow-hidden shadow-sm flex flex-col print:break-inside-avoid">
              <div className="bg-navy-light h-36 print:hidden">
                <SafeImage src={food.image} alt={food.name} className="block w-full h-36 object-cover print:hidden" fallback={<div className="w-full h-24 bg-navy-light text-gold flex items-center justify-center print:hidden" role="img" aria-label={food.name}><Utensils className="w-8 h-8" aria-hidden="true" /></div>} />
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-gold/25 text-navy px-2 py-0.5 rounded">{gu ? food.tagGu || food.tag : food.tag}</span>
                  <h4 className="font-bold text-navy-deep text-base mt-1">{gu ? food.nameGu : food.name}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{gu ? food.descriptionGu : food.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenFood(food.id)}
                  className="mt-3 w-full text-center text-xs font-semibold text-navy-deep bg-cream hover:bg-gold/25 border border-navy/10 py-1.5 rounded-lg transition print:hidden"
                >
                  {t('findInFinder')}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-navy-deep mb-3 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-navy" aria-hidden="true" />
          {t('textileTitle')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MARKETS.map((shop) => (
            <article key={shop.id} className="bg-white border border-navy/10 rounded-2xl overflow-hidden shadow-sm flex flex-col print:break-inside-avoid">
              <div className="bg-navy-light h-36 print:hidden">
                <SafeImage src={shop.image} alt={shop.name} className="block w-full h-36 object-cover print:hidden" fallback={<div className="w-full h-24 bg-navy-light text-gold flex items-center justify-center print:hidden" role="img" aria-label={shop.name}><ShoppingBag className="w-8 h-8" aria-hidden="true" /></div>} />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-navy-deep text-base">{gu ? shop.nameGu : shop.name}</h4>
                  <p className="text-xs text-slate-700 mt-1">{gu ? shop.specialtyGu : shop.specialty}</p>
                  {shop.notice ? (
                    <div className="mt-2 p-2 rounded-lg bg-red-50 border border-red-200 text-[11px] text-red-900" role="note">
                      {gu ? shop.noticeGu : shop.notice}
                    </div>
                  ) : null}
                </div>
                <a
                  href={getStopUrl(shop.mapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center justify-center gap-1.5 bg-navy-deep hover:bg-navy-light text-white text-xs font-semibold py-2 px-3 rounded-lg transition print:hidden"
                >
                  <MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  {t('navigateMarket')}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
