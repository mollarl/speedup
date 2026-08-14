import Image from "next/image";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import ScrollAnimations from "../components/client/ScrollAnimations";
import lcpImage from "../../src/assets/img/lcp.png";
import inpImage from "../../src/assets/img/inp.png";
import clsImage from "../../src/assets/img/cls.png";
import { getRequestLanguage } from "../lib/language";

export const metadata = {
  title: "Core Web Vitals | Speedup your web",
  description:
    "Qué son LCP, INP y CLS, cómo se miden y por qué son importantes para la experiencia de usuario.",
};

const sourceUrl = "https://web.dev/articles/vitals";

const translations = {
  es: {
    eyebrow: "Guía esencial de rendimiento web",
    title: "Core Web Vitals: las métricas que reflejan la experiencia real",
    intro:
      "Las Métricas web esenciales ayudan a entender cómo perciben las personas la velocidad, la respuesta y la estabilidad de un sitio. Concentran el análisis en tres señales que se pueden medir sobre experiencias reales.",
    badge: "Las 3 métricas deben aprobar",
    continueLabel: "Ver las métricas Core Web Vitals",
    metrics: [
      {
        short: "LCP",
        name: "Largest Contentful Paint",
        label: "Carga",
        target: "≤ 2,5 s",
        image: lcpImage,
        alt: "Escala de evaluación de Largest Contentful Paint",
        text: "Mide cuánto tarda en mostrarse el elemento de contenido más grande visible en pantalla. Un LCP rápido ayuda a que la página se sienta útil desde el primer momento.",
      },
      {
        short: "INP",
        name: "Interaction to Next Paint",
        label: "Interactividad",
        target: "≤ 200 ms",
        image: inpImage,
        alt: "Escala de evaluación de Interaction to Next Paint",
        text: "Evalúa la capacidad de respuesta durante toda la visita: desde una interacción hasta el siguiente cambio visual. Un INP bajo hace que controles y formularios se sientan ágiles.",
      },
      {
        short: "CLS",
        name: "Cumulative Layout Shift",
        label: "Estabilidad visual",
        target: "≤ 0,1",
        image: clsImage,
        alt: "Escala de evaluación de Cumulative Layout Shift",
        text: "Cuantifica los movimientos inesperados del contenido. Un CLS bajo evita saltos que pueden provocar lecturas incómodas o clics en el elemento equivocado.",
      },
    ],
    thresholdTitle:
      "¿Cuándo se considera que una página ofrece una buena experiencia?",
    percentileLabel: "de las experiencias reales",
    thresholdText:
      "No alcanza con una prueba rápida o un promedio favorable. La recomendación es cumplir los tres objetivos en el percentil 75 de las visitas, analizando por separado dispositivos móviles y computadoras. Esto significa que, como mínimo, tres de cada cuatro experiencias deben estar dentro del rango “bueno”.",
    fieldTitle: "Datos de campo y de laboratorio",
    fieldText:
      "Los datos de campo provienen de usuarios reales y capturan diferencias de dispositivo, red y comportamiento. Herramientas como PageSpeed Insights, Chrome UX Report y Search Console los utilizan para mostrar el rendimiento experimentado en producción.",
    labTitle: "Medir antes de publicar",
    labText:
      "Las pruebas de laboratorio permiten detectar regresiones durante el desarrollo. Lighthouse puede evaluar LCP y CLS; para la interactividad usa TBT como señal aproximada, porque sin una persona interactuando no puede medir INP directamente.",
    improveTitle: "Medir es el comienzo, mejorar es el objetivo",
    improveText:
      "El diagnóstico debe combinar ambas perspectivas: laboratorio para encontrar problemas de forma temprana y campo para validar el impacto real. A partir de allí se priorizan cambios en imágenes, carga de recursos, JavaScript, fuentes y reserva de espacio visual.",
    cta: "Analizar mi sitio",
    sourceLabel: "Fuente y lectura recomendada",
    sourceText:
      "Contenido elaborado y resumido a partir de la guía oficial “Web Vitals” de web.dev, publicada por Google. La definición de las métricas y sus umbrales puede evolucionar; consultá la fuente para ver la versión más reciente.",
    sourceLink: "Leer la guía oficial en web.dev",
  },
  en: {
    eyebrow: "Essential web performance guide",
    title: "Core Web Vitals: metrics that reflect real user experience",
    intro:
      "Core Web Vitals help explain how people experience a site’s speed, responsiveness, and stability. They focus performance analysis on three signals that can be measured across real visits.",
    badge: "All 3 metrics must pass",
    continueLabel: "Explore the Core Web Vitals metrics",
    metrics: [
      {
        short: "LCP",
        name: "Largest Contentful Paint",
        label: "Loading",
        target: "≤ 2.5 s",
        image: lcpImage,
        alt: "Largest Contentful Paint rating scale",
        text: "Measures how long it takes for the largest visible content element to appear. A fast LCP helps the page feel useful from the start.",
      },
      {
        short: "INP",
        name: "Interaction to Next Paint",
        label: "Interactivity",
        target: "≤ 200 ms",
        image: inpImage,
        alt: "Interaction to Next Paint rating scale",
        text: "Evaluates responsiveness throughout a visit, from an interaction to the next visual update. A low INP makes controls and forms feel immediate.",
      },
      {
        short: "CLS",
        name: "Cumulative Layout Shift",
        label: "Visual stability",
        target: "≤ 0.1",
        image: clsImage,
        alt: "Cumulative Layout Shift rating scale",
        text: "Quantifies unexpected content movement. A low CLS prevents disruptive jumps that can cause uncomfortable reading or accidental clicks.",
      },
    ],
    thresholdTitle: "When does a page provide a good experience?",
    percentileLabel: "of real user experiences",
    thresholdText:
      "A quick test or a favorable average is not enough. The recommendation is to meet all three targets at the 75th percentile of visits, evaluated separately for mobile and desktop. At least three out of four experiences should be in the “good” range.",
    fieldTitle: "Field and laboratory data",
    fieldText:
      "Field data comes from real users and captures differences in devices, networks, and behavior. PageSpeed Insights, the Chrome UX Report, and Search Console use this data to describe production performance.",
    labTitle: "Measure before release",
    labText:
      "Laboratory tests help detect regressions during development. Lighthouse can evaluate LCP and CLS; for interactivity it uses TBT as a proxy because INP requires a real person to interact with the page.",
    improveTitle: "Measurement is the beginning; improvement is the goal",
    improveText:
      "A useful diagnosis combines both perspectives: lab tests to find issues early and field data to validate real impact. Improvements can then be prioritized across images, resource loading, JavaScript, fonts, and visual space reservation.",
    cta: "Analyze my site",
    sourceLabel: "Source and recommended reading",
    sourceText:
      "This page was written and summarized from Google’s official “Web Vitals” guide on web.dev. Metric definitions and thresholds may evolve; consult the source for the latest version.",
    sourceLink: "Read the official guide on web.dev",
  },
};

export default async function CoreWebVitalsPage() {
  const language = await getRequestLanguage();
  const t = translations[language] ?? translations.es;

  return (
    <>
      <ScrollAnimations />
      <Nav language={language} />
      <main className="bg-white pt-16 text-gray-900">
        <section className="relative isolate z-10 bg-gray-900 px-6 py-20 sm:py-28 lg:px-8">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_20%,rgba(251,191,36,0.2),transparent_32%)]" />
          <div className="mx-auto max-w-4xl text-center" data-reveal="up">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
              {t.eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {t.title}
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-gray-300">
              {t.intro}
            </p>
            <div className="mt-8 inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300">
              {t.badge}
            </div>
          </div>
          <a
            href="#metricas"
            className="scroll-cue"
            aria-label={t.continueLabel}
          >
            <span className="scroll-cue__arrow" aria-hidden="true" />
          </a>
        </section>

        <section id="metricas" className="px-6 py-16 sm:py-24 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
            {t.metrics.map((metric, index) => (
              <article
                key={metric.short}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                data-reveal="up"
                data-reveal-delay={index + 1}
              >
                <div className="border-b border-gray-100 bg-gray-50 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-amber-600">
                        {metric.label}
                      </p>
                      <h2 className="mt-1 text-2xl font-bold">
                        {metric.short}
                      </h2>
                      <p className="text-sm text-gray-500">{metric.name}</p>
                    </div>
                    <span className="rounded-xl bg-green-100 px-3 py-2 text-lg font-bold text-green-700">
                      {metric.target}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="leading-7 text-gray-600">{metric.text}</p>
                  <Image
                    src={metric.image}
                    alt={metric.alt}
                    className="mt-8 h-auto w-full"
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    sizes="(min-width: 1024px) 384px, (min-width: 640px) 70vw, 100vw"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-gray-100 px-6 py-16 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div
              className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]"
              data-reveal="up"
            >
              <div className="flex aspect-square max-w-sm items-center justify-center rounded-full border-[24px] border-green-100 bg-white shadow-sm">
                <div className="text-center">
                  <p className="text-6xl font-bold text-green-600">75%</p>
                  <p className="mt-2 max-w-44 text-sm font-medium text-gray-500">
                    {t.percentileLabel}
                  </p>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {t.thresholdTitle}
                </h2>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  {t.thresholdText}
                </p>
              </div>
            </div>

            <div className="mt-20 grid gap-8 md:grid-cols-2">
              <article
                className="rounded-2xl bg-white p-8 shadow-sm"
                data-reveal="up"
                data-reveal-delay="1"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">
                  RUM
                </p>
                <h3 className="mt-2 text-2xl font-bold">{t.fieldTitle}</h3>
                <p className="mt-4 leading-7 text-gray-600">{t.fieldText}</p>
              </article>
              <article
                className="rounded-2xl bg-white p-8 shadow-sm"
                data-reveal="up"
                data-reveal-delay="2"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">
                  LAB
                </p>
                <h3 className="mt-2 text-2xl font-bold">{t.labTitle}</h3>
                <p className="mt-4 leading-7 text-gray-600">{t.labText}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 sm:py-24 lg:px-8">
          <div
            className="mx-auto max-w-4xl rounded-3xl bg-gray-900 px-8 py-12 text-center sm:px-14"
            data-reveal="up"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {t.improveTitle}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-300">
              {t.improveText}
            </p>
            <a
              href="/#contact"
              className="mt-8 inline-flex rounded-md bg-amber-400 px-6 py-3 text-sm font-semibold uppercase text-gray-900 transition-colors hover:bg-amber-300"
            >
              {t.cta}
            </a>
          </div>
        </section>

        <aside className="border-t border-gray-200 bg-gray-50 px-6 py-12 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
              {t.sourceLabel}
            </p>
            <p className="mt-3 max-w-3xl leading-7 text-gray-600">
              {t.sourceText}
            </p>
            <a
              href={sourceUrl}
              target="_blank"
              rel="nofollow"
              className="mt-4 inline-flex font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-500"
            >
              {t.sourceLink} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}
