import RootShell, { siteMetadata, siteViewport } from '../../lib/RootShell';

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RootLayout({ children }) {
  return <RootShell lang="en">{children}</RootShell>;
}
