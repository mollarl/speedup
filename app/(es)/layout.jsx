import SiteLayout from '../components/SiteLayout';
import { siteMetadata } from '../lib/seo';

export const metadata = siteMetadata;

export default function SpanishLayout({ children }) {
  return <SiteLayout language="es">{children}</SiteLayout>;
}
