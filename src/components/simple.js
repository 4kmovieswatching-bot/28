'use client';

// Informational pages. Contact and AI actions remain explicitly gated until configured.
import { useEffect, useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { paths } from '../lib/paths';
import { cats } from '../data/home';
import { Banner } from './ui';
import { extraArticles } from '../data/blog-articles';
import { WhatsAppButton, SocialLinks } from './extra-pages';

const articles = [
  {
    cat: 'planning',
    title: { gu: 'પ્રવાસ પહેલાંની તૈયારીની યાદી', en: 'A practical pre-trip checklist' },
    intro: { gu: 'પ્રવાસની તારીખ, મુસાફરો, બજેટ અને જરૂરી દસ્તાવેજો અગાઉથી ગોઠવો.', en: 'Organise your dates, travellers, budget and essential documents before you leave.' },
    points: {
      gu: ['પ્રવાસની તારીખ અને દરેક સ્થળની હાલની સ્થિતિ તપાસો.', 'રહેઠાણ અને પરિવહન માટે સીધી પુષ્ટિ મેળવો.', 'હવામાન પ્રમાણે કપડાં, દવા અને જરૂરી સામાન રાખો.', 'મહત્વના દસ્તાવેજોની ડિજિટલ નકલ સુરક્ષિત રાખો.'],
      en: ['Check your travel dates and current conditions at each destination.', 'Confirm accommodation and transport directly with providers.', 'Pack clothing, medication and essentials for the forecast.', 'Keep secure digital copies of important documents.'],
    },
  },
  {
    cat: 'safety',
    title: { gu: 'જવાબદાર અને સુરક્ષિત પ્રવાસ', en: 'Travel responsibly and safely' },
    intro: { gu: 'સ્થાનિક નિયમોનું પાલન કરો અને પ્રકૃતિ તથા સ્થાનિક સમુદાયનું સન્માન કરો.', en: 'Follow local rules and respect nature and the communities you visit.' },
    points: {
      gu: ['કચરો યોગ્ય જગ્યાએ જ નાખો અને પ્લાસ્ટિક ઓછું વાપરો.', 'વન્યજીવોને ખવડાવશો નહીં કે તેમની નજીક જશો નહીં.', 'સ્થાનિક સૂચનાઓ અને અધિકારીઓની સલાહનું પાલન કરો.', 'એકલા અજાણ્યા અથવા પ્રતિબંધિત વિસ્તારોમાં ન જશો.'],
      en: ['Dispose of waste properly and reduce single-use plastic.', 'Never feed wildlife or approach animals.', 'Follow local notices and instructions from authorities.', 'Avoid entering unfamiliar or restricted areas alone.'],
    },
  },
  {
    cat: 'weather',
    title: { gu: 'હવામાન પ્રમાણે પ્રવાસનું આયોજન', en: 'Plan around the weather' },
    intro: { gu: 'હવામાન અને રસ્તાની સ્થિતિ બદલાઈ શકે છે; નીકળતા પહેલાં ફરી તપાસો.', en: 'Weather and road conditions can change; check them again before setting out.' },
    points: {
      gu: ['પ્રવાસ પહેલાં સત્તાવાર હવામાન ચેતવણીઓ જુઓ.', 'ભારે વરસાદ કે ખરાબ રસ્તાની સ્થિતિમાં મુસાફરી મુલતવી રાખો.', 'પાણી, ચાર્જ કરેલો ફોન અને જરૂરી સંપર્કો સાથે રાખો.', 'સ્થળ પરના સુરક્ષા સૂચનોને પ્રાથમિકતા આપો.'],
      en: ['Check official weather alerts before travelling.', 'Postpone travel during severe rain or unsafe road conditions.', 'Carry water, a charged phone and essential contacts.', 'Prioritise safety instructions issued at the destination.'],
    },
  },
];

const foodArticles = [
  {
    cat: 'food',
    title: { gu: 'સ્થાનિક ખોરાક શોધવા માટે', en: 'Finding local food' },
    intro: { gu: 'ફૂડ ફાઇન્ડરથી શહેર પ્રમાણે ખાવાની જગ્યાઓ Google Maps પર શોધો.', en: 'Use the Food Finder to search places to eat by city on Google Maps.' },
    points: {
      gu: ['શહેર અને પ્રકાર પસંદ કરીને Maps પર શોધ ખોલો.', 'સમય, ભાવ અને ખુલ્લા-બંધ દિવસ સ્થળ પર કે Maps પર ચકાસો.', 'શાકાહારી કે ખાસ આહારની જરૂર હોય તો અગાઉથી પૂછી લો.'],
      en: ['Pick a city and a type to open the search on Maps.', 'Confirm timings, prices and closed days on Maps or on site.', 'Ask in advance if you need vegetarian or special-diet food.'],
    },
  },
  {
    cat: 'food',
    title: { gu: 'તહેવારો અને મેળા', en: 'Festivals and fairs' },
    intro: { gu: 'તહેવારની તારીખો દર વર્ષે બદલાય છે; સત્તાવાર સ્ત્રોતથી ચકાસો.', en: 'Festival dates change every year; confirm with official sources.' },
    points: {
      gu: ['તહેવારો અને મેળા પેજ પર તારીખો સ્ત્રોત સાથે જુઓ.', 'ભીડના સમયે રહેઠાણ અને પરિવહન વહેલાં બુક કરો.', 'ભીડમાં બાળકો અને વડીલોને સાથે રાખો.'],
      en: ['See dates with sources on the Festivals and fairs page.', 'Book stays and transport early for crowded periods.', 'Keep children and elders close in crowds.'],
    },
  },
  {
    cat: 'food',
    title: { gu: 'સ્થાનિક બજાર અને હસ્તકલા', en: 'Local markets and crafts' },
    intro: { gu: 'ખરીદી કરતા પહેલાં ભાવ અને ગુણવત્તા જાતે ચકાસો.', en: 'Check prices and quality yourself before you buy.' },
    points: {
      gu: ['કારીગર પાસેથી કે જાણીતી દુકાનેથી ખરીદવાનો પ્રયત્ન કરો.', 'ખરીદી પહેલાં ભાવ સરખાવો અને બિલ માંગો.', 'સ્થાનિક કારીગરોનું સન્માન કરો અને પૂછીને જ ફોટો પાડો.'],
      en: ['Prefer buying from artisans or well-known shops.', 'Compare prices and ask for a bill before buying.', 'Respect local artisans and ask before taking photos.'],
    },
  },
];

const allArticles = [...articles, ...extraArticles, ...foodArticles];

const blogCats = [
  { id: 'planning', label: { gu: 'પ્રવાસ આયોજન', en: 'Trip planning' }, links: [['plans', { gu: 'ટ્રિપ પ્લાન જુઓ', en: 'See trip plans' }], ['budget', { gu: 'બજેટ કેલ્ક્યુલેટર', en: 'Budget calculator' }]] },
  { id: 'safety', label: { gu: 'સલામતી અને જવાબદાર પ્રવાસ', en: 'Safety and responsible travel' }, links: [['safety', { gu: 'પ્રવાસ સલામતી', en: 'Travel safety' }]] },
  { id: 'weather', label: { gu: 'હવામાન અને ઋતુ', en: 'Weather and seasons' }, links: [['destinations', { gu: 'સ્થળો જુઓ', en: 'Browse destinations' }]] },
  { id: 'food', label: { gu: 'ખોરાક, સંસ્કૃતિ અને તહેવારો', en: 'Food, culture and festivals' }, links: [['food', { gu: 'ફૂડ ફાઇન્ડર', en: 'Food finder' }], ['festivals', { gu: 'તહેવારો અને મેળા', en: 'Festivals and fairs' }]] },
];

export function BlogPage() {
  const { t, tx, txs } = useLang();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 320);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const needle = q.trim().toLowerCase();
  const match = (a) =>
    !needle || (tx(a.title) + ' ' + tx(a.intro) + ' ' + txs(a.points).join(' ')).toLowerCase().includes(needle);
  const sections = blogCats
    .filter((c) => cat === 'all' || c.id === cat)
    .map((c) => ({ ...c, list: allArticles.filter((x) => x.cat === c.id && match(x)) }))
    .filter((c) => c.list.length > 0);
  const count = (id) => allArticles.filter((x) => x.cat === id).length;
  return (
    <>
      <Banner title={t('blog')} subtitle={t('blogPageSub')} />
      <div className="wrap stack bl-wrap" style={{ padding: '30px 16px' }}>
        <p className="muted">{tx({ gu: 'ગુજરાત પ્રવાસ માટે સામાન્ય આયોજન અને જવાબદાર પ્રવાસ અંગેની માર્ગદર્શિકા. સ્થળ-વિશેષ વિગતો માટે સંબંધિત સત્તાવાર સ્ત્રોત તપાસો.', en: 'General guidance for planning a Gujarat trip and travelling responsibly. Check relevant official sources for destination-specific details.' })}</p>
        <div className="bl-bar">
          <input
            type="search"
            className="bl-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={tx({ gu: 'માર્ગદર્શિકા શોધો…', en: 'Search travel guides…' })}
            aria-label={tx({ gu: 'માર્ગદર્શિકા શોધો', en: 'Search travel guides' })}
          />
          <div className="bl-pills" role="group">
            <button type="button" className={'bl-pill' + (cat === 'all' ? ' on' : '')} onClick={() => setCat('all')}>
              {tx({ gu: 'બધું', en: 'All' })} ({allArticles.length})
            </button>
            {blogCats.map((c) => (
              <button type="button" key={c.id} className={'bl-pill' + (cat === c.id ? ' on' : '')} onClick={() => setCat(c.id)}>
                {tx(c.label)} ({count(c.id)})
              </button>
            ))}
          </div>
        </div>
        {sections.length === 0 ? (
          <p className="note">{tx({ gu: 'આ શોધ સાથે મેળ ખાતી માર્ગદર્શિકા મળી નથી.', en: 'No guide matches this search.' })}</p>
        ) : null}
        {sections.map((c) => (
          <section key={c.id} className={'stack bl-sec bl-' + c.id} aria-labelledby={'blog-' + c.id}>
            <h2 id={'blog-' + c.id}>{tx(c.label)}</h2>
            <div className="bl-grid">
              {c.list.map((article) => (
                <article className="bl-card" key={article.title.en}>
                  <h3>{tx(article.title)}</h3>
                  <p>{tx(article.intro)}</p>
                  <ul>{txs(article.points).map((point) => <li key={point}>{point}</li>)}</ul>
                </article>
              ))}
            </div>
            <p>
              {c.links.map(([k, label]) => (
                <span key={k}><Link className="btn out" href={paths[k]}>{tx(label)}</Link>{' '}</span>
              ))}
            </p>
          </section>
        ))}
        {showTop ? (
          <button type="button" className="tf-top" aria-label={tx({ gu: 'ઉપર જાઓ', en: 'Back to top' })} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
        ) : null}
      </div>
    </>
  );
}

export function ContactPage() {
  const { t, tx } = useLang();
  const [sent, setSent] = useState(false);
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  function submit(e) {
    e.preventDefault();
    if (!email) return;
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject') || 'Gujarat Travel Assistant enquiry'));
    const body = encodeURIComponent(String(data.get('message') || ''));
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }
  return (
    <>
      <Banner title={t('contactTitle')} subtitle={t('contactSub')} />
      <div className="wrap" style={{ padding: '30px 16px', maxWidth: 760 }}>
        <div className="card stack" style={{ marginBottom: 18 }}>
          <h2 style={{ margin: 0 }}>{tx({ gu: 'તમે શું મોકલી શકો', en: 'What you can send us' })}</h2>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>{tx({ gu: 'કોઈ માહિતીમાં સુધારો (સ્ત્રોત સાથે હોય તો વધુ સારું).', en: 'A correction to any information (with a source, if you have one).' })}</li>
            <li>{tx({ gu: 'નવા સ્થળ કે પ્રવાસ આયોજન માટે સૂચન.', en: 'A suggestion for a new place or trip plan.' })}</li>
            <li>{tx({ gu: 'સાઇટ વિશે પ્રશ્ન કે સમસ્યા.', en: 'A question or a problem with the site.' })}</li>
          </ul>
        </div>
        {email ? (
          <form className="card stack" onSubmit={submit}>
            <label>{tx({ gu: 'વિષય', en: 'Subject' })}<input name="subject" required maxLength={120} /></label>
            <label>{tx({ gu: 'તમારો સંદેશ', en: 'Your message' })}<textarea name="message" required maxLength={5000} rows={6} /></label>
            <button className="btn" type="submit">{tx({ gu: 'ઈમેલ એપમાં મોકલો', en: 'Continue in email app' })}</button>
            <p className="note">{tx({ gu: 'અથવા સીધો ઈમેલ કરો:', en: 'Or email us directly:' })} <a href={`mailto:${email}`}>{email}</a></p>
            {sent ? <p className="note" role="status">{tx({ gu: 'તમારી ઈમેલ એપ ખોલવાનો પ્રયાસ કર્યો છે. મોકલવા માટે ત્યાંથી પુષ્ટિ કરો.', en: 'Your email app should open. Confirm sending there to complete the message.' })}</p> : null}
          </form>
        ) : (
          <div className="card">
            <p>{tx({ gu: 'સંપર્ક સુવિધા હજી ચાલુ થઈ નથી. ચાલુ થશે ત્યારે આ પેજ પર ફોર્મ અને ઈમેલ સરનામું દેખાશે.', en: 'The contact option is not switched on yet. When it is, the form and email address will appear on this page.' })}</p>
            <p className="note">{tx({ gu: 'ત્યાં સુધી સાઇટ પર કોઈ ફોન નંબર કે ઈમેલ બતાવવામાં આવતો નથી.', en: 'Until then, no phone number or email address is shown on the site.' })}</p>
          </div>
        )}
        <p><WhatsAppButton /></p>
        <SocialLinks />
      </div>
    </>
  );
}

export function AssistantPage() {
  const { tx } = useLang();
  const c = cats.find((x) => x.id === 'assistant');
  return (
    <>
      <Banner title={tx(c?.label || { gu: 'AI સહાયક', en: 'AI Assistant' })} />
      <div className="wrap" style={{ padding: '30px 16px', maxWidth: 760 }}>
        <div className="card stack">
          <h2>{tx({ gu: 'AI પ્રવાસ સહાયક', en: 'AI travel assistant' })}</h2>
          <p><strong>{tx({ gu: 'સ્થિતિ: હજી ચાલુ નથી', en: 'Status: not activated yet' })}</strong></p>
          <p>{tx({ gu: 'આ ઇન્ટરફેસ તૈયાર છે, પરંતુ જવાબ આપતી AI સેવા હજી જોડાયેલી નથી. તેથી અહીં પ્રશ્ન પૂછી શકાતો નથી અને કોઈ જવાબ બતાવવામાં આવતો નથી.', en: 'This interface is prepared, but an AI service has not been connected yet. You cannot ask questions here for now, and no answers are shown.' })}</p>
          <label>{tx({ gu: 'તમારો પ્રવાસ સંબંધિત પ્રશ્ન', en: 'Your travel question' })}
            <textarea rows={4} disabled placeholder={tx({ gu: 'AI સેવા ગોઠવાયા પછી અહીં પ્રશ્ન લખી શકશો.', en: 'Questions will be available here after the AI service is configured.' })} />
          </label>
          <button className="btn" type="button" disabled aria-disabled="true">{tx({ gu: 'હાલ ઉપલબ્ધ નથી', en: 'Not available yet' })}</button>
          <h3>{tx({ gu: 'ત્યાં સુધી આ પેજ ઉપયોગી થશે', en: 'Until then, these pages can help' })}</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li><Link href={paths.destinations}>{tx({ gu: 'સ્થળો', en: 'Destinations' })}</Link></li>
            <li><Link href={paths.plans}>{tx({ gu: 'ટ્રિપ પ્લાન', en: 'Trip plans' })}</Link></li>
            <li><Link href={paths.food}>{tx({ gu: 'ફૂડ ફાઇન્ડર', en: 'Food Finder' })}</Link></li>
            <li><Link href={paths.safety}>{tx({ gu: 'પ્રવાસ સલામતી', en: 'Travel safety' })}</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
}

export function NotFoundView() {
  const { t, tx } = useLang();
  return (
    <>
      <Banner title={t('notFoundTitle')} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        <p style={{ margin: '0 0 16px' }}>
          {tx({ en: 'We could not find that page. It may have moved, or the link may have a typing mistake.', gu: 'આ પેજ મળ્યું નથી. તે ખસેડાયું હોઈ શકે અથવા લિંકમાં ટાઇપની ભૂલ હોઈ શકે.' })}
        </p>
        <div className="actions">
          <Link className="btn" href={paths.home}>{t('goHome')}</Link>
          <Link className="btn alt" href={paths.destinations}>{t('nDest')}</Link>
          <Link className="btn alt" href={paths.trip}>{t('myTrip')}</Link>
        </div>
      </div>
    </>
  );
}
