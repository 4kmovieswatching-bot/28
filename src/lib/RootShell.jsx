import { Poppins, Noto_Sans_Gujarati } from 'next/font/google';
import Providers from '../components/Providers';
import ShellAfterLoad from '../components/ShellAfterLoad';
import { TopBar, Header, Footer } from '../components/layout';
import '../app/globals.css';
import { SITE_URL } from './seo';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-poppins', display: 'swap' });
const gujarati = Noto_Sans_Gujarati({ subsets: ['gujarati'], variable: '--font-gujarati', display: 'swap' });

export const siteMetadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  ...(SITE_URL ? { alternates: { canonical: './' } } : {}),
  title: {
    default: 'Gujarat Travel Assistant – Explore Gujarat',
    template: '%s | Gujarat Travel Assistant',
  },
  description: 'Plan trips across Gujarat – destinations, trip plans, budget calculator, food and travel facilities.',
  openGraph: {
    title: 'Gujarat Travel Assistant',
    description: 'Travel information with sources, destinations and trip plans across Gujarat.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Gujarat Travel Assistant',
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630, alt: 'Gujarat Travel Assistant' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gujarat Travel Assistant',
    description: 'Travel information with sources, destinations and trip plans across Gujarat.',
    images: ['/images/og-default.jpg'],
  },
};

export const siteViewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0b2350',
};

// Two root layouts (English and Gujarati) share this shell so <html lang> is correct in the server HTML.
export default function RootShell({ lang, children, afterLoad = false }) {
  const shell = (
    <>
      <TopBar />
      <Header />
      <main id="app">{children}</main>
      <Footer />
    </>
  );
  return (
    <html lang={lang} suppressHydrationWarning className={`${poppins.variable} ${gujarati.variable}`}>
      <body>
        <Providers>
          {afterLoad ? <ShellAfterLoad>{shell}</ShellAfterLoad> : shell}
        </Providers>
      </body>
    </html>
  );
}
