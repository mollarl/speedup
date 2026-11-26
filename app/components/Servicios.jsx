import ServiceContactButton from './client/ServiceContactButton';

export const serviceTranslations = {
  es: {
    eyebrow: 'SOLUCIONES PARA HACER AVANZAR TU OPERACIÓN',
    title: 'Una compañía. Un solo copiloto digital.',
    intro: 'Diseñamos y construimos el sistema que tu negocio necesita: desde una web que convierte hasta procesos que se ejecutan solos.',
    featuredEyebrow: 'SERVICIO DESTACADO',
    featuredTitle: 'Automatización de procesos con IA',
    featuredText: 'Convertimos tareas repetitivas en flujos inteligentes que entienden el contexto, se conectan con tus herramientas y dejan a tu equipo enfocarse en lo importante.',
    featuredItems: ['Agentes de respuesta rápida', 'Stock y operaciones sincronizadas', 'Procesos técnicos con trazabilidad'],
    featuredCta: 'Diseñar mi automatización',
    featuredMessage: 'Hola, quiero consultar por el servicio de automatización de procesos con IA.',
    from: 'De la entrada a la acción',
    input: 'Entrada',
    intelligence: 'Inteligencia',
    output: 'Resultado',
    inputText: 'Formulario, mail o WhatsApp',
    intelligenceText: 'Clasifica, decide y conecta',
    outputText: 'Respuesta, stock o tarea',
    flowStatus: 'Conectado',
    flowNote: 'Un flujo adaptado a las herramientas y tareas de tu equipo.',
    servicesHeading: 'Servicios digitales',
    servicesTitle: 'Desarrollo, rendimiento y visibilidad',
    servicesIntro: 'Podemos entrar por el desafío que hoy más te duele y conectar el resto de las piezas cuando haga falta.',
    cards: [
      { name: 'Desarrollo web', eyebrow: 'Presencia digital', description: 'Sitios, landing pages y productos web claros, escalables y preparados para convertir.', message: 'Hola, quiero consultar por el servicio de desarrollo web.', type: 'code', id: 'desarrollo-web' },
      { name: 'Rendimiento web', eyebrow: 'Velocidad + experiencia', description: 'Medimos, diagnosticamos y optimizamos Core Web Vitals para que tu producto se sienta rápido y confiable.', message: 'Hola, quiero consultar por el servicio de optimización de performance.', type: 'pulse', id: 'rendimiento-web' },
      { name: 'Quality assurance', eyebrow: 'Calidad continua', description: 'Encontramos fallas antes de que lleguen a tus clientes y armamos una base de calidad para crecer con confianza.', message: 'Hola, quiero consultar por el servicio de quality assurance.', type: 'shield', id: 'qa' },
      { name: 'SEO y GEO', eyebrow: 'Visibilidad', description: 'Mejoramos el contenido, la estructura y el rastreo para que buscadores y sistemas de IA puedan encontrar e interpretar tu sitio.', message: 'Hola, quiero consultar por el servicio de SEO y GEO.', type: 'search', id: 'seo-geo' },
      { name: 'UX + Research', eyebrow: 'Decisiones con evidencia', description: 'Observamos cómo usan tu producto para priorizar mejoras que tengan sentido para las personas y el negocio.', message: 'Hola, quiero consultar por el servicio de UX Research.', type: 'research', id: 'ux-research' },
      { name: 'Operaciones inteligentes', eyebrow: 'Orden que escala', description: 'Conectamos stock, alertas, procesos técnicos y equipos para reducir fricción en el día a día.', message: 'Hola, quiero consultar por el servicio de operaciones inteligentes.', type: 'boxes', id: 'operaciones-inteligentes' },
    ],
    methodEyebrow: 'CÓMO LO HACEMOS',
    methodTitle: 'Pensamos primero. Automatizamos después.',
    methodText: 'Cada solución nace de entender el proceso completo: qué entra, qué decisiones ocurren y qué resultado necesita el negocio.',
    steps: [
      ['01', 'Entender', 'Mapeamos tu proceso y detectamos dónde se pierde tiempo, información o foco.'],
      ['02', 'Diseñar', 'Elegimos la combinación justa de producto, automatización e inteligencia.'],
      ['03', 'Construir', 'Implementamos por etapas, con integraciones claras y feedback real de tu equipo.'],
      ['04', 'Mejorar', 'Medimos, aprendemos y dejamos el sistema listo para el próximo nivel.'],
    ],
  },
  en: {
    eyebrow: 'SOLUTIONS TO MOVE YOUR OPERATION FORWARD',
    title: 'One company. One digital copilot.',
    intro: 'We design and build the system your business needs: from a website that converts to processes that run on their own.',
    featuredEyebrow: 'FEATURED SERVICE',
    featuredTitle: 'AI process automation',
    featuredText: 'We turn repetitive tasks into intelligent flows that understand context, connect to your tools and let your team focus on what matters.',
    featuredItems: ['Fast-response agents', 'Synchronized stock and operations', 'Traceable technical processes'],
    featuredCta: 'Design my automation',
    featuredMessage: 'Hello, I would like to inquire about AI process automation.',
    from: 'From input to action',
    input: 'Input',
    intelligence: 'Intelligence',
    output: 'Outcome',
    inputText: 'Form, email or WhatsApp',
    intelligenceText: 'Classifies, decides and connects',
    outputText: 'Reply, stock or task',
    flowStatus: 'Connected',
    flowNote: 'A workflow tailored to your team’s tools and tasks.',
    servicesHeading: 'Digital services',
    servicesTitle: 'Development, performance and visibility',
    servicesIntro: 'We can start with the challenge that hurts most today and connect the rest when the time is right.',
    cards: [
      { name: 'Web development', eyebrow: 'Digital presence', description: 'Websites, landing pages and products that are clear, scalable and ready to convert.', message: 'Hello, I would like to inquire about web development.', type: 'code', id: 'desarrollo-web' },
      { name: 'Web performance', eyebrow: 'Speed + experience', description: 'We measure, diagnose and optimize Core Web Vitals so your product feels fast and reliable.', message: 'Hello, I would like to inquire about performance optimization.', type: 'pulse', id: 'rendimiento-web' },
      { name: 'Quality assurance', eyebrow: 'Continuous quality', description: 'We find issues before they reach customers and build a quality foundation for confident growth.', message: 'Hello, I would like to inquire about quality assurance.', type: 'shield', id: 'qa' },
      { name: 'SEO and GEO', eyebrow: 'Visibility', description: 'We improve content, site structure, and crawlability to help search engines and AI systems find and understand your site.', message: 'Hello, I would like to inquire about SEO and GEO.', type: 'search', id: 'seo-geo' },
      { name: 'UX + Research', eyebrow: 'Evidence-led decisions', description: 'We observe how people use your product so you can prioritize improvements for users and business.', message: 'Hello, I would like to inquire about UX Research.', type: 'research', id: 'ux-research' },
      { name: 'Smart operations', eyebrow: 'Order that scales', description: 'We connect stock, alerts, technical processes and teams to reduce daily friction.', message: 'Hello, I would like to inquire about smart operations.', type: 'boxes', id: 'operaciones-inteligentes' },
    ],
    methodEyebrow: 'HOW WE WORK',
    methodTitle: 'Think first. Automate second.',
    methodText: 'Every solution starts by understanding the whole process: what comes in, what decisions happen and what outcome the business needs.',
    steps: [
      ['01', 'Understand', 'We map your process and find where time, information or focus is lost.'],
      ['02', 'Design', 'We choose the right combination of product, automation and intelligence.'],
      ['03', 'Build', 'We implement in stages with clear integrations and real team feedback.'],
      ['04', 'Improve', 'We measure, learn and leave the system ready for the next level.'],
    ],
  },
};

function ServiceIcon({ type }) {
  const paths = {
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></>,
    pulse: <><path d="M3 12h4l2-6 4 12 2-6h6" /><path d="M4 20h16" /></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.4" /><path d="m16 16 5 5M8 10.8h5.6M10.8 8v5.6" /></>,
    research: <><rect x="3" y="4" width="18" height="15" rx="2" /><path d="M7 8h10M7 12h5M7 16h3" /></>,
    boxes: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="M4 7.5 12 12l8-4.5M12 12v9" /></>,
  };

  return <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

function AutomationVisual({ t }) {
  return (
    <div className="automation-visual">
      <div className="automation-visual__bar"><span /><span /><span /><p>{t.from}</p><b><span aria-hidden="true">● </span>{t.flowStatus}</b></div>
      <div className="automation-flow">
        <div className="automation-step"><span className="automation-step__index">01</span><strong>{t.input}</strong><small>{t.inputText}</small></div>
        <div className="automation-arrow" aria-hidden="true">→</div>
        <div className="automation-step automation-step--accent"><span className="automation-step__index">02</span><strong>{t.intelligence}</strong><small>{t.intelligenceText}</small></div>
        <div className="automation-arrow" aria-hidden="true">→</div>
        <div className="automation-step"><span className="automation-step__index">03</span><strong>{t.output}</strong><small>{t.outputText}</small></div>
      </div>
      <div className="automation-visual__note"><span aria-hidden="true">✦</span> {t.flowNote}</div>
    </div>
  );
}

export default function Servicios({ language }) {
  const t = serviceTranslations[language];

  return (
    <>
      <section id="servicios" className="services-section" tabIndex={-1} aria-labelledby="servicios-titulo">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="max-w-3xl" data-reveal="up">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="servicios-titulo" className="section-title mt-4">{t.title}</h2>
            <p className="section-lead mt-5">{t.intro}</p>
          </div>

          <article id="automatizacion" tabIndex={-1} className="automation-feature mt-14 overflow-hidden rounded-[2rem]" data-reveal="up">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="p-7 sm:p-10 lg:p-12">
                <p className="eyebrow eyebrow--light">{t.featuredEyebrow}</p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t.featuredTitle}</h3>
                <p className="mt-5 text-base leading-7 text-slate-300">{t.featuredText}</p>
                <ul className="mt-7 space-y-3 text-sm text-slate-200">
                  {t.featuredItems.map((item) => <li key={item} className="flex items-start gap-3"><span className="mt-1 text-amber-400" aria-hidden="true">✦</span><span>{item}</span></li>)}
                </ul>
                <ServiceContactButton className="btn-primary mt-9" label={t.featuredCta} message={t.featuredMessage} />
              </div>
              <div className="flex items-center border-t border-white/10 bg-[#111c36] p-6 sm:p-10 lg:border-l lg:border-t-0">
                <AutomationVisual t={t} />
              </div>
            </div>
          </article>

          <div className="mt-24 flex flex-col justify-between gap-6 sm:flex-row sm:items-end" data-reveal="up">
            <div className="max-w-2xl"><p className="eyebrow">{t.servicesHeading}</p><h3 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{t.servicesTitle}</h3></div>
            <p className="max-w-md text-sm leading-6 text-slate-500 sm:text-right">{t.servicesIntro}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.cards.map((card, index) => (
              <article id={card.id} className="service-card" data-reveal="up" data-reveal-delay={(index % 4) + 1} key={card.id}>
                <div className="service-icon-wrap"><ServiceIcon type={card.type} /></div>
                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">{card.eyebrow}</p>
                <h4 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">{card.name}</h4>
                <p className="mt-3 min-h-[5.5rem] text-sm leading-6 text-slate-500">{card.description}</p>
                <ServiceContactButton className="service-card__cta" label={language === 'en' ? `Ask about ${card.name}` : `Consultar por ${card.name}`} message={card.message} />
              </article>
            ))}
          </div>

          <div id="como-trabajamos" tabIndex={-1} className="process-section mt-28 rounded-[2rem] p-7 sm:p-10 lg:p-12" data-reveal="up">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div><p className="eyebrow">{t.methodEyebrow}</p><h3 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{t.methodTitle}</h3><p className="mt-5 text-base leading-7 text-slate-500">{t.methodText}</p></div>
              <ol className="grid gap-3 sm:grid-cols-2">
                {t.steps.map(([number, name, description]) => <li key={number} className="process-step"><span className="process-step__number" aria-hidden="true">{number}</span><div><h4 className="font-semibold text-slate-950">{name}</h4><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p></div></li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
