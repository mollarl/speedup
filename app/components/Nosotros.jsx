import Image from 'next/image';
import lm from '../../src/assets/img/lm.png';
import jorge from '../../src/assets/img/jorge-sanki.jpg';
import { IconLinkedIn } from '../../src/components/Icons';

const translations = {
  es: {
    eyebrow: 'NOSOTROS',
    title: 'Un equipo técnico que se involucra de verdad.',
    text: 'Desde la Patagonia argentina trabajamos cerca de los equipos que construyen, venden y sostienen productos digitales.',
    text2: 'No llegamos con una receta cerrada. Escuchamos el contexto, hacemos visible lo complejo y construimos soluciones que tu equipo pueda entender, usar y mejorar.',
    pillars: [['01', 'Pensamiento de producto', 'Conectamos cada decisión técnica con una experiencia y un objetivo de negocio.'], ['02', 'Criterio técnico', 'Elegimos herramientas que resuelvan el problema, sin sumar complejidad porque sí.'], ['03', 'Trabajo compartido', 'Dejamos conocimiento, documentación y una base para seguir avanzando juntos.']],
    writing: 'Ideas y publicaciones',
    team: [
      { name: 'Luciano Mollar', role: 'Founder · web performance · productos digitales', image: lm, alt: 'Luciano Mollar', href: 'https://www.linkedin.com/in/luciano-mollar/' },
      { name: 'Jorge Sanki', role: 'Soporte de infraestructura · backend', image: jorge, alt: 'Jorge Miguel Sanki', href: 'https://www.linkedin.com/in/jsanki/' },
    ],
  },
  en: {
    eyebrow: 'ABOUT US',
    title: 'A technical team that truly gets involved.',
    text: 'From Patagonia, Argentina, we work closely with the teams that build, sell and support digital products.',
    text2: 'We do not arrive with a closed recipe. We listen to context, make complexity visible and build solutions your team can understand, use and improve.',
    pillars: [['01', 'Product thinking', 'We connect every technical decision with an experience and a business goal.'], ['02', 'Technical judgment', 'We choose tools that solve the problem without adding complexity for its own sake.'], ['03', 'Shared work', 'We leave knowledge, documentation and a foundation to keep moving together.']],
    writing: 'Ideas and writing',
    team: [
      { name: 'Luciano Mollar', role: 'Founder · web performance · digital products', image: lm, alt: 'Luciano Mollar', href: 'https://www.linkedin.com/in/luciano-mollar/' },
      { name: 'Jorge Sanki', role: 'Infrastructure support · backend', image: jorge, alt: 'Jorge Miguel Sanki', href: 'https://www.linkedin.com/in/jsanki/' },
    ],
  },
};

export default function Nosotros({ language }) {
  const t = translations[language] ?? translations.es;

  return (
    <section id="nosotros" className="about-section">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div className="about-profile" data-reveal="up">
            <div className="about-profile__top"><span className="eyebrow eyebrow--light">{t.eyebrow}</span><span className="about-profile__signal" /></div>
            <div className="about-team mt-10">
              {t.team.map((member) => (
                <article className="about-team-member" key={member.name}>
                  <Image src={member.image} className="about-team-member__avatar about-team-member__avatar--photo" loading="lazy" alt={member.alt} />
                  <p className="mt-4 text-lg font-semibold text-white">{member.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{member.role}</p>
                  <a className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300" href={member.href} target="_blank" rel="noreferrer"><IconLinkedIn /> LinkedIn</a>
                </article>
              ))}
            </div>
          </div>

          <div data-reveal="slide-left">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">{t.title}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.text}</p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">{t.text2}</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {t.pillars.map(([number, title, description]) => <div className="about-pillar" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></div>)}
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-8" data-reveal="up">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow eyebrow--light">{t.writing}</p><h3 className="mt-3 text-2xl font-semibold text-white">Compartimos lo que aprendemos construyendo.</h3></div><span className="text-sm text-slate-500">web · performance · IA</span></div>
          <div className="mt-7 grid gap-3 md:grid-cols-3">
            <a className="about-link" href="https://mollar-luciano.medium.com/la-cooperaci%C3%B3n-de-la-m%C3%A1quina-por-qu%C3%A9-los-llms-son-excelentes-copilotos-para-trabajar-en-web-105478a37e28" target="_blank" rel="noreferrer"><span>01</span><strong>La cooperación de la máquina</strong><small>LLMs como copilotos para trabajar en web performance ↗</small></a>
            <a className="about-link" href="https://web.dev/case-studies/agrofy" target="_blank" rel="noreferrer"><span>02</span><strong>Web performance en acción</strong><small>Un caso publicado en Google web.dev ↗</small></a>
            <a className="about-link" href="https://mollar-luciano.medium.com/how-agrofy-optimised-core-web-vitals-and-improved-business-metrics-2f73311bca" target="_blank" rel="noreferrer"><span>03</span><strong>Core Web Vitals y negocio</strong><small>Optimización y métricas que importan ↗</small></a>
          </div>
        </div>
      </div>
    </section>
  );
}
