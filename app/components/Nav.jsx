'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import logo from '../../src/assets/img/speedupSM.png';
import { pagePaths } from '../lib/site';

const sectionIds = ['performance', 'servicios', 'automatizacion', 'como-trabajamos', 'nosotros', 'contact'];

const translations = {
  es: {
    services: 'Qué hacemos',
    automation: 'Automatización IA',
    method: 'Cómo trabajamos',
    about: 'Nosotros',
    contact: 'Hablemos',
    menu: 'Menú principal',
    home: 'Speedup, inicio',
  },
  en: {
    services: 'What we do',
    automation: 'AI automation',
    method: 'How we work',
    about: 'About us',
    contact: 'Let’s talk',
    menu: 'Main menu',
    home: 'Speedup, home',
  },
};

export default function Nav({ language, paths }) {
  const [activeId, setActiveId] = useState(null);
  const t = translations[language];
  const home = pagePaths.home[language];
  const isHome = paths[language] === home;
  const alternateLanguage = language === 'es' ? 'en' : 'es';

  const navigation = [
    { name: t.services, id: 'servicios' },
    { name: t.automation, id: 'automatizacion' },
    { name: t.method, id: 'como-trabajamos' },
    { name: t.about, id: 'nosotros' },
    { name: t.contact, id: 'contact' },
  ];

  useEffect(() => {
    if (!isHome) return undefined;

    let frameId;
    const updateActiveSection = () => {
      frameId = undefined;
      let currentId = null;

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 136) currentId = id;
      });

      setActiveId(currentId);
    };

    const handleScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', updateActiveSection);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', updateActiveSection);
    };
  }, [isHome]);

  const handleNavigation = (event, id) => {
    if (isHome) setActiveId(id);
    event.currentTarget.closest('details')?.removeAttribute('open');
  };

  const linkClasses = (id, mobile = false) => {
    const size = mobile ? 'block px-3 py-2.5 text-base' : 'px-3 py-2 text-sm';
    const state = activeId === id
      ? 'bg-amber-400 text-slate-950 shadow-sm'
      : 'text-slate-300 hover:bg-white/10 hover:text-white';

    return `${size} rounded-full font-medium transition-colors ${state}`;
  };

  return (
    <nav aria-label={t.menu} className="site-nav fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center justify-between">
          <div className="flex items-center gap-3">
            <a href={home} aria-label={t.home}>
              <Image alt="" src={logo} className="h-9 w-auto" priority />
            </a>
            <span lang="en" className="hidden border-l border-white/15 pl-3 text-xs font-medium tracking-[0.18em] text-slate-300 xl:block">DIGITAL COPILOT</span>
          </div>

          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`${isHome ? '' : home}#${item.id}`}
                className={linkClasses(item.id)}
                aria-current={activeId === item.id ? 'location' : undefined}
                onClick={(event) => handleNavigation(event, item.id)}
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={paths[alternateLanguage]}
              hrefLang={alternateLanguage}
              lang={alternateLanguage}
              className="rounded-full px-2.5 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
            >
              {alternateLanguage === 'en' ? 'English' : 'Español'}
            </a>
            <details
              className="relative lg:hidden"
              onKeyDown={(event) => {
                const menu = event.currentTarget;
                if (event.key === 'Escape' && menu.open) {
                  menu.open = false;
                  menu.querySelector('summary')?.focus();
                }
              }}
            >
              <summary className="list-none cursor-pointer rounded-full border border-white/15 bg-white/5 p-2.5 text-slate-200 hover:bg-white/10">
                <span className="sr-only">{t.menu}</span>
                <span aria-hidden="true" className="text-lg leading-none">☰</span>
              </summary>
              <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-white/10 bg-slate-900 p-2 shadow-2xl">
                {navigation.map((item) => (
                  <a
                    key={item.id}
                    href={`${isHome ? '' : home}#${item.id}`}
                    className={linkClasses(item.id, true)}
                    aria-current={activeId === item.id ? 'location' : undefined}
                    onClick={(event) => handleNavigation(event, item.id)}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </details>
          </div>
        </div>
      </div>
    </nav>
  );
}
