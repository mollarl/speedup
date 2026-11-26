import Image from 'next/image';
import iso from '../../src/assets/speeduoISO.png';
import { pagePaths } from '../lib/site';

const copy = {
  es: {
    description: 'El copiloto digital para empresas que quieren avanzar con tecnología, criterio y velocidad.',
    label: 'Enlaces del pie de página',
    services: 'Servicios',
    about: 'Nosotros',
    rights: 'Todos los derechos reservados.',
    location: 'Patagonia · Argentina · remoto',
  },
  en: {
    description: 'The digital copilot for companies that want to move forward with technology, judgment and speed.',
    label: 'Footer links',
    services: 'Services',
    about: 'About us',
    rights: 'All rights reserved.',
    location: 'Patagonia · Argentina · remote',
  },
};

export default function Footer({ language }) {
  const t = copy[language];
  const home = pagePaths.home[language];

  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <a href={home} className="inline-flex items-center gap-3">
              <Image alt="" src={iso} className="h-10 w-auto opacity-90" loading="lazy" />
              <span className="text-sm font-semibold tracking-[0.16em] text-white">SPEEDUP</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">{t.description}</p>
          </div>
          <nav aria-label={t.label} className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-400">
            <a href={`${home}#servicios`} className="hover:text-amber-400">{t.services}</a>
            <a href={`${home}#performance`} className="hover:text-amber-400" lang="en">Performance Lab</a>
            <a href={`${home}#nosotros`} className="hover:text-amber-400">{t.about}</a>
            <a href={pagePaths.vitals[language]} className="hover:text-amber-400" lang="en">Core Web Vitals</a>
          </nav>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row"><span>© {new Date().getFullYear()} Speedup. {t.rights}</span><span>{t.location}</span></div>
      </div>
    </footer>
  );
}
