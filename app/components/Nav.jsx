import Image from 'next/image';
import logo from '../../src/assets/img/speedupSM.png';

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
  const t = translations[language] ?? translations.es;

  const navigation = [
    { name: t.wy, href: '/#porqueoptimizar', important: false },
    { name: t.sv, href: '/#servicios', important: false },
    { name: t.os, href: '/#soluciones', important: false },
    { name: t.us, href: '/#nosotros', important: false },
    { name: t.cu, href: '/#contact', important: true },
  ];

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
                  className={`rounded-md px-3 py-2 text-sm font-medium ${
                    item.important
                      ? 'text-amber-400 hover:text-amber-300'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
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
                  className={`block rounded-md px-3 py-2 text-base font-medium ${
                    item.important
                      ? 'text-amber-400 hover:text-amber-300'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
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
