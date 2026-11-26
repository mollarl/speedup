import SiteLayout from '../components/SiteLayout';
import { siteMetadata } from '../lib/seo';

export const metadata = siteMetadata;

export default function EnglishLayout({ children }) {
  return <SiteLayout language="en">{children}</SiteLayout>;
}
