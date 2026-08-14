'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import logo from '../../src/assets/img/speedupSM.png';

const sectionIds = ['porqueoptimizar', 'servicios', 'soluciones', 'nosotros', 'contact'];

const translations = {
  es: {
    wy: 'Por qué optimizar',
    sv: 'Servicios',
    os: 'Otras soluciones',
    us: 'Nosotros',
    cu: 'Contactanos',
    open: 'Abrir menu principal',
  },
  en: {
    wy: 'Why Optimize?',
    sv: 'Services',
    os: 'Other Solutions',
    us: 'About Us',
    cu: 'Contact Us',
    open: 'Open main menu',
  },
};

export default function Nav({ language }) {
  const [activeId, setActiveId] = useState(null);
  const t = translations[language] ?? translations.es;

  const navigation = [
    { name: t.wy, href: '/#porqueoptimizar', id: 'porqueoptimizar' },
    { name: t.sv, href: '/#servicios', id: 'servicios' },
    { name: t.os, href: '/#soluciones', id: 'soluciones' },
    { name: t.us, href: '/#nosotros', id: 'nosotros' },
    { name: t.cu, href: '/#contact', id: 'contact' },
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
        if (section && section.getBoundingClientRect().top <= 112) {
          currentId = id;
        }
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
    const size = mobile ? 'block px-3 py-2 text-base' : 'px-3 py-2 text-sm';
    const state = activeId === id
      ? 'bg-amber-400 text-gray-900 shadow-sm'
      : 'text-gray-300 hover:bg-gray-700 hover:text-white';

    return `${size} rounded-md font-medium transition-colors ${state}`;
  };

  return (
    <nav className="bg-gray-800 fixed w-full z-30">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <a href="/" className="flex items-center">
            <Image alt="SpeedUp your web" src={logo} className="h-8 w-auto" priority />
          </a>

          <div className="hidden sm:block">
            <div className="flex space-x-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={linkClasses(item.id)}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  onClick={(event) => handleNavigation(event, item.id)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <details className="sm:hidden relative">
            <summary className="list-none cursor-pointer rounded-md p-2 text-gray-300 hover:bg-gray-700 hover:text-white">
              <span className="sr-only">{t.open}</span>
              <span aria-hidden="true">☰</span>
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-md bg-gray-800 p-2 shadow-lg">
              {navigation.map((item) => (
                <a
                  key={item.name}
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
