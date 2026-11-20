import './globals.css';
import { getRequestLanguage } from './lib/language';

export const metadata = {
  title: 'Speedup — El copiloto digital para tu empresa',
  description: 'Desarrollo web, automatización con IA, performance, QA, SEO y soluciones digitales integrales para hacer avanzar tu negocio.',
};

export default async function RootLayout({ children }) {
  const language = await getRequestLanguage();

  return (
    <html lang={language}>
      <body>{children}</body>
    </html>
  );
}
