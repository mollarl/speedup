import CoreWebVitalsPage, { vitalsMetadata } from '../../components/CoreWebVitalsPage';

export const metadata = vitalsMetadata('en');

export default function Page() {
  return <CoreWebVitalsPage language="en" />;
}
