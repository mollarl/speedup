'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import logo from '../../src/assets/img/speedupSM.png';

const sectionIds = ['servicios', 'performance', 'porquetransformar', 'nosotros', 'contact'];

const translations = {
  es: {
    services: 'Qué hacemos',
    automation: 'Automatización IA',
    method: 'Cómo trabajamos',
    about: 'Nosotros',
    contact: 'Hablemos',
    open: 'Abrir menú principal',
  },
  en: {
    services: 'What we do',
    automation: 'AI automation',
    method: 'How we work',
    about: 'About us',
    contact: 'Let’s talk',
    open: 'Open main menu',
  },
};

export default function Nav({ language }) {
  const [activeId, setActiveId] = useState(null);
  const t = translations[language] ?? translations.es;

  const navigation = [
    { name: t.services, href: '/#servicios', id: 'servicios' },
    { name: t.automation, href: '/#servicios', id: 'servicios' },
    { name: t.method, href: '/#porquetransformar', id: 'porquetransformar' },
    { name: t.about, href: '/#nosotros', id: 'nosotros' },
    { name: t.contact, href: '/#contact', id: 'contact' },
  ];

  useEffect(() => {
    if (window.location.pathname !== '/') {
      setActiveId(null);
      return undefined;
    }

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
  }, []);

  const handleNavigation = (event, id) => {
    if (window.location.pathname === '/') setActiveId(id);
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
    <nav className="site-nav fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center justify-between">
          <a href="/" className="flex items-center gap-3" aria-label="Speedup, inicio">
            <Image alt="Speedup" src={logo} className="h-9 w-auto" priority />
            <span className="hidden border-l border-white/15 pl-3 text-xs font-medium tracking-[0.18em] text-slate-400 sm:block">
              DIGITAL COPILOT
            </span>
          </a>

          <div className="hidden items-center gap-1 sm:flex">
            {navigation.map((item, index) => (
              <a
                key={`${item.name}-${index}`}
                href={item.href}
                className={linkClasses(item.id)}
                aria-current={activeId === item.id ? 'location' : undefined}
                onClick={(event) => handleNavigation(event, item.id)}
              >
                {item.name}
              </a>
            ))}
          </div>

          <details className="relative sm:hidden">
            <summary className="list-none cursor-pointer rounded-full border border-white/15 bg-white/5 p-2.5 text-slate-200 hover:bg-white/10">
              <span className="sr-only">{t.open}</span>
              <span aria-hidden="true" className="text-lg leading-none">☰</span>
            </summary>
            <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-white/10 bg-slate-900/95 p-2 shadow-2xl backdrop-blur-xl">
              {navigation.map((item, index) => (
                <a
                  key={`${item.name}-${index}`}
                  href={item.href}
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
    </nav>
  );
}
