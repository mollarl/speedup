import './globals.css';
import { getRequestLanguage } from './lib/language';

export const metadata = {
  title: 'Speedup your web',
  description: 'Web performance optimization services',
};

export default async function RootLayout({ children }) {
  const language = await getRequestLanguage();

  return (
    <html lang={language}>
      <body>{children}</body>
    </html>
  );
}
