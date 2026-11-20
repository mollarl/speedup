import Image from 'next/image';
import iso from '../../src/assets/speeduoISO.png';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <a href="#inicio" className="inline-flex items-center gap-3"><Image alt="Speedup" src={iso} className="h-10 w-auto opacity-90" loading="lazy" /><span className="text-sm font-semibold tracking-[0.16em] text-white">SPEEDUP</span></a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">El copiloto digital para empresas que quieren avanzar con tecnología, criterio y velocidad.</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-400"><a href="#servicios" className="hover:text-amber-400">Servicios</a><a href="#performance" className="hover:text-amber-400">Performance Lab</a><a href="#nosotros" className="hover:text-amber-400">Nosotros</a><a href="/core-web-vitals" className="hover:text-amber-400">Core Web Vitals</a></div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-600 sm:flex-row"><span>© {new Date().getFullYear()} Speedup. Todos los derechos reservados.</span><span>Patagonia · Argentina · remoto</span></div>
      </div>
    </footer>
  );
}
