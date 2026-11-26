import CoreWebVitalsPage, { vitalsMetadata } from '../../components/CoreWebVitalsPage';

export const metadata = vitalsMetadata('es');

export default function Page() {
  return <CoreWebVitalsPage language="es" />;
}
