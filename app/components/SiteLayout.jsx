import '../globals.css';
import { absoluteUrl } from '../lib/site';

export default function SiteLayout({ children, language }) {
  return (
    <html lang={language}>
      <head>
        <link rel="describedby" href={absoluteUrl('/llms.txt')} />
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          {language === 'en' ? 'Skip to main content' : 'Saltar al contenido principal'}
        </a>
        {children}
      </body>
    </html>
  );
}
