const translations = {
  es: {
    eyebrow: 'UNA MIRADA INTEGRAL',
    title: 'El crecimiento no debería frenarse por tareas manuales.',
    text: 'Cuando cada herramienta vive por separado, el equipo termina haciendo de puente. Nosotros conectamos experiencia, tecnología y operación para que el negocio avance con una misma dirección.',
    features: [
      ['Más foco', 'Tu equipo recupera tiempo para resolver lo que realmente necesita criterio humano.'],
      ['Más claridad', 'Los procesos dejan de depender de conversaciones perdidas y planillas que nadie actualiza.'],
      ['Más confianza', 'Una base digital rápida, estable y medible hace que cada interacción se sienta mejor.'],
    ],
    visualEyebrow: 'TABLERO DE OPORTUNIDADES',
    visualTitle: 'Del ruido a la señal',
    visualText: 'Encontramos el próximo movimiento con una lectura de todo el sistema.',
    connected: 'Sistema conectado',
    diagnosis: 'Speedup / diagnóstico',
    found: '3 señales activas',
    note: 'La oportunidad aparece cuando las piezas empiezan a hablarse.',
    signals: [['01', 'Tareas repetitivas', 'listas para automatizar', 'amber'], ['02', 'Puntos de fuga', 'en experiencia y conversión', 'violet'], ['03', 'Datos dispersos', 'para volver accionables', 'teal']],
  },
  en: {
    eyebrow: 'AN INTEGRATED VIEW',
    title: 'Growth should not be slowed down by manual work.',
    text: 'When every tool lives apart, your team becomes the bridge. We connect experience, technology and operations so the business can move in one direction.',
    features: [
      ['More focus', 'Your team gets time back to solve the things that truly need human judgment.'],
      ['More clarity', 'Processes stop depending on lost conversations and spreadsheets nobody updates.'],
      ['More confidence', 'A fast, stable and measurable digital foundation improves every interaction.'],
    ],
    visualEyebrow: 'OPPORTUNITY BOARD',
    visualTitle: 'From noise to signal',
    visualText: 'We find the next move by reading the whole system.',
    connected: 'System connected',
    diagnosis: 'Speedup / diagnosis',
    found: '3 active signals',
    note: 'Opportunities become clearer when your tools and processes connect.',
    signals: [['01', 'Repetitive tasks', 'ready to automate', 'amber'], ['02', 'Drop-off points', 'in experience and conversion', 'violet'], ['03', 'Scattered data', 'ready to become actionable', 'teal']],
  },
};

export default function PorQue({ language }) {
  const t = translations[language] ?? translations.es;

  return (
    <section id="porquetransformar" className="why-section" aria-labelledby="why-title">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div data-reveal="up">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="why-title" className="section-title mt-4">{t.title}</h2>
            <p className="section-lead mt-6">{t.text}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3" data-reveal="slide-left">
            {t.features.map(([title, description]) => (
              <article key={title} className="why-feature">
                <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="opportunity-board mt-20 overflow-hidden rounded-[2rem]" data-reveal="up">
          <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
            <div className="bg-[#111c36] p-8 sm:p-10 lg:p-12">
              <p className="eyebrow eyebrow--light">{t.visualEyebrow}</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">{t.visualTitle}</h3>
              <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">{t.visualText}</p>
              <div className="mt-10 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> {t.connected}</div>
            </div>
            <div className="opportunity-board__body p-6 sm:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2"><span className="text-sm font-semibold text-slate-900">{t.diagnosis}</span><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{t.found}</span></div>
              <div className="space-y-3">
                {t.signals.map(([number, title, description, tone]) => <div key={number} className={`signal-row signal-row--${tone}`}><span className="signal-row__number" aria-hidden="true">{number}</span><div className="min-w-0 flex-1"><strong>{title}</strong><p>{description}</p></div><span className="signal-row__arrow" aria-hidden="true">↗</span></div>)}
              </div>
              <div className="mt-7 flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-600"><span className="text-lg text-amber-500" aria-hidden="true">✦</span><span>{t.note}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
