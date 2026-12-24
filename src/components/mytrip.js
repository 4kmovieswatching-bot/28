'use client';

// "My trip": choose destinations, set date and travellers, see the route.
import { useEffect, useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { useTrip } from '../lib/trip';
import { tp, tripRouteUrl } from '../lib/format';
import { destPath, paths } from '../lib/paths';
import { destinations, getDestination } from '../data/destinations';
import { rich } from '../data/rich';
import { Badge, Banner, Section } from './ui';
import { CITY_SLUGS, loadCityData } from '../lib/cityRegistry';

export default function MyTripPage() {
  const { t, tx, date, lang } = useLang();
  const { trip, info, origin, has, toggle, setInfo, setOrigin, saveTrip, cityStops, cityCount, cityRemove, cityClear, cityPrune } = useTrip();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  // Today's date is set in the browser, so it is not frozen at build time.
  const [today, setToday] = useState('');
  useEffect(() => {
    const n = new Date();
    setToday(`${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`);
  }, []);
  const sel = trip.map(getDestination).filter(Boolean);

  // City-guide stops saved on the City Explorer pages (Surat, Bhuj, ...). They are grouped by city.
  // City data is loaded only for the cities that have saved stops.
  const [cityData, setCityData] = useState({});
  const citySlugs = CITY_SLUGS.filter((c) => (cityStops[c] || []).length);
  const slugKey = citySlugs.join(',');
  useEffect(() => {
    let off = false;
    citySlugs.forEach((c) => {
      if (cityData[c] !== undefined) return;
      loadCityData(c)
        .then((mod) => !off && setCityData((d) => ({ ...d, [c]: mod && mod.ALL_STOPS ? mod : false })))
        .catch(() => !off && setCityData((d) => ({ ...d, [c]: false })));
    });
    return () => {
      off = true;
    };
  }, [slugKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const groups = citySlugs.map((c) => {
    const mod = cityData[c];
    if (!mod) return { slug: c, ids: cityStops[c], loading: mod === undefined, failed: mod === false, stops: [] };
    const byId = new Map(mod.ALL_STOPS.map((x) => [x.id, x]));
    return { slug: c, ids: cityStops[c], meta: mod.CITY_META, stops: cityStops[c].map((id) => byId.get(id)).filter(Boolean), byId };
  });
  // A saved id that no longer exists in that city's data is dropped, so the counts stay true.
  useEffect(() => {
    groups.forEach((g) => {
      if (g.byId && g.stops.length !== g.ids.length) cityPrune(g.slug, new Set(g.byId.keys()));
    });
  }); // eslint-disable-line react-hooks/exhaustive-deps
  const hasAny = sel.length > 0 || cityCount > 0;
  const route = tripRouteUrl(sel.map((d) => d.mapsQuery), origin);

  const summary = () =>
    'Gujarat Travel Assistant – ' + t('myTrip') + '\n' +
    t('tDate') + ': ' + (info.date ? date(info.date) : '—') + '\n' +
    t('tTrav') + ': ' + (info.trav || '—') + '\n' +
    t('tDest') + ': ' + (sel.map((d) => tx(d.name)).join(' → ') || '—') +
    groups.filter((g) => g.stops.length).map((g) => '\n' + (lang === 'gu' ? g.meta.nameGu : g.meta.nameEn) + ': ' + g.stops.map((x) => (lang === 'gu' ? x.nameGu : x.name)).join(', ')).join('') +
    (route ? '\n' + route : '');

  const save = () => {
    const ok = saveTrip();
    setSaveStatus(ok ? 'saved' : 'failed');
  };

  const share = async () => {
    const text = summary();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Gujarat Travel Assistant', text });
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') return;
      }
    }
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary());
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  return (
    <>
      <Banner title={t('myTrip')} subtitle={t('myTripSub')} />
      <div className="wrap" style={{ padding: '26px 16px' }}>
        <div className="two">
          <div className="stack">
            <Section title={t('tripDetails')}>
              <div className="form">
                <label>
                  {t('tDate')}
                  <input type="date" min={today || undefined} value={info.date} onBlur={(e) => { if (today && e.target.value && e.target.value < today) setInfo({ ...info, date: '' }); }} onChange={(e) => setInfo({ ...info, date: e.target.value })} />
                </label>
                <label>
                  {t('tTrav')}
                  <select value={info.trav} onChange={(e) => setInfo({ ...info, trav: e.target.value })}>
                    <option value="">—</option>
                    {Array.from({ length: 15 }, (_, k) => k + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {t('tOrigin')}
                  <input type="text" placeholder={t('originPh')} value={origin} onChange={(e) => setOrigin(e.target.value)} />
                </label>
              </div>
            </Section>

            <Section title={t('tSelected') + ' (' + sel.length + ')'}>
              {sel.length ? (
                sel.map((d) => (
                  <div className="sel" key={d.slug}>
                    <Link href={destPath(d.slug)}>
                      <b>{tp(tx(d.name))}</b>
                    </Link>
                    <button type="button" className="btn sm ghost" onClick={() => toggle(d.slug, false)}>
                      ✕ {t('removeTrip')}
                    </button>
                  </div>
                ))
              ) : (
                <p className="muted">{t('tripEmpty')}</p>
              )}
            </Section>

            {citySlugs.length ? (
              <Section title={tx({ en: 'City guide stops', gu: 'સિટી ગાઇડના સ્થળો' }) + ' (' + cityCount + ')'}>
                {groups.map((g) => {
                  const name = g.meta ? (lang === 'gu' ? g.meta.nameGu : g.meta.nameEn) : g.slug;
                  return (
                    <div key={g.slug} style={{ marginBottom: 14 }}>
                      <div className="sel">
                        <Link href={'/' + g.slug}>
                          <b>{name} ({g.ids.length})</b>
                        </Link>
                        <button type="button" className="btn sm ghost" style={{ whiteSpace: "nowrap", flexShrink: 0 }} onClick={() => cityClear(g.slug)}>
                          ✕ {tx({ en: 'Remove all', gu: 'બધું દૂર કરો' })}
                        </button>
                      </div>
                      {g.loading ? <p className="muted">…</p> : null}
                      {g.failed ? <p className="muted">{tx({ en: 'These stops could not be loaded. Reload the page.', gu: 'આ સ્થળો લોડ થઈ શક્યા નથી. પેજ ફરી ખોલો.' })}</p> : null}
                      {g.stops.map((x) => (
                        <div className="sel" key={x.id}>
                          <span>
                            {lang === 'gu' ? x.nameGu : x.name}
                            <span className="muted"> · {x.isOptional ? tx({ en: 'Optional', gu: 'વૈકલ્પિક' }) : tx({ en: 'Day', gu: 'દિવસ' }) + ' ' + x.day}</span>
                          </span>
                          <button type="button" className="btn sm ghost" style={{ whiteSpace: "nowrap", flexShrink: 0 }} aria-label={t('removeTrip') + ': ' + (lang === 'gu' ? x.nameGu : x.name)} onClick={() => cityRemove(g.slug, x.id)}>
                            ✕ {t('removeTrip')}
                          </button>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </Section>
            ) : null}

            <Section title={t('tAdd')}>
              <ul className="pick">
                {destinations.map((d) => (
                  <li key={d.slug}>
                    <button type="button" className={'btn sm ' + (has(d.slug) ? 'on' : 'alt')} style={{ width: '100%', textAlign: 'left' }} onClick={() => toggle(d.slug)}>
                      {has(d.slug) ? '✓ ' : '➕ '}
                      {tp(tx(d.name))}
                    </button>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          <aside className="stack">
            <Section title={t('tSummary')}>
              {sel.some((d) => rich[d.slug]) ? (
                <>
                  <ul className="items">
                    {sel
                      .filter((d) => rich[d.slug])
                      .map((d) => (
                        <li key={d.slug}>
                          <div className="nbrow">
                            <span>
                              {tp(tx(d.name))}: {tp(tx(rich[d.slug].duration.text))}
                            </span>
                            <Badge status="estimate" />
                          </div>
                        </li>
                      ))}
                  </ul>
                  <p className="muted" style={{ marginTop: 8 }}>
                    {t('durNote')}
                  </p>
                </>
              ) : (
                <p className="muted">{t('tripEmpty')}</p>
              )}
              {sel.length > 10 ? (
                <p className="muted" style={{ marginTop: 8 }}>
                  {tx({ gu: 'Google Maps એક સાથે લગભગ 10 સ્થળો સુધી જ રૂટ બતાવી શકે છે. વધુ સ્થળો હોય તો ટ્રિપ બે ભાગમાં વહેંચો.', en: 'Google Maps can show a route for about 10 places at a time. If you have more, split the trip into two parts.' })}
                </p>
              ) : null}
              <div className="actions" style={{ marginTop: 12 }}>
                {hasAny ? (
                  <>
                    <button type="button" className="btn alt" onClick={save}>
                      {t('saveTrip')}
                    </button>
                    {sel.length ? (
                      <a className="btn" target="_blank" rel="noopener noreferrer" href={route}>
                        {t('openRoute')}
                      </a>
                    ) : null}
                    <button type="button" className="btn alt" onClick={copy}>
                      {copied ? '✓ ' + t('copied') : t('copySummary')}
                    </button>
                    <button type="button" className="btn alt" onClick={share}>
                      {t('shareTrip')}
                    </button>
                    <a className="btn alt" target="_blank" rel="noopener noreferrer" href={'https://wa.me/?text=' + encodeURIComponent(summary())}>
                      {t('shareWA')}
                    </a>
                  </>
                ) : null}
              </div>
              <p style={{ margin: '10px 0 0' }}>
                <Link href={paths.budget}>
                  <b>{t('budgetLink')} →</b>
                </Link>
              </p>
              {saveStatus === 'saved' ? <p className="note" role="status">{t('tripSaved')}</p> : null}
              {saveStatus === 'failed' ? <p className="note" role="alert">{t('tripSaveFailed')}</p> : null}
              {copyFailed ? <p className="note" role="status">{t('copyFailed')}</p> : null}
              {sel.length > 4 ? <p className="note">{tx({ en: 'Google Maps may not show every stop, especially in a mobile browser. Please check the route.', gu: 'Google Maps બધા સ્ટોપ ન પણ બતાવે, ખાસ કરીને મોબાઇલ બ્રાઉઝરમાં. રૂટ તપાસી લો.' })}</p> : null}
              <p className="note">{t('tripNote2')}</p>
            </Section>
          </aside>
        </div>
      </div>
    </>
  );
}
