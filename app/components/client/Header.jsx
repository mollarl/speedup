"use client";

import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useEffect, useRef, useState } from "react";
import { IconIdea } from "../../../src/components/Icons";
import { pagePaths } from "../../lib/site";
import { useInteractive } from "./interactive-context";

const translations = {
  es: {
    eyebrow: "COPILOTO DIGITAL PARA TU EMPRESA",
    title: "Desarrollo web y automatización con IA.",
    title2: "La tecnología puede hacer mucho más.",
    text: "Speedup conecta estrategia, desarrollo y automatización para que tu empresa avance con menos fricción y más foco en lo que importa.",
    primary: "Explorar automatización",
    secondary: "Medir mi sitio",
    proof: ["Desarrollo web", "Automatización IA", "Performance", "SEO + GEO"],
    flowTitle: "Flujo inteligente",
    live: "EN VIVO",
    flowInput: "Pedido recibido",
    flowInputMeta: "WhatsApp · tienda",
    flowAi: "Agente IA",
    flowAiMeta: "interpreta y decide",
    flowOutput: "Acción ejecutada",
    flowOutputMeta: "stock · CRM · equipo",
    flowFooter: "Procesos que siguen avanzando, incluso cuando vos no estás.",
    flowActions: ["clasifica", "resuelve"],
    highlights: ["Estrategia + ejecución", "Soluciones que se integran", "Cerca de tu equipo"],
    checkTitle: "¿Tu web está acompañando el crecimiento?",
    checkText:
      "Analizá una URL pública con PageSpeed Insights y revisá las oportunidades de mejora que detecta Lighthouse.",
    guide: "Qué son las Core Web Vitals",
    question: "Pegá la URL de tu sitio",
    placeholder: "https://www.tuempresa.com",
    btn: "Analizar",
    error: "No pudimos completar el análisis. Revisá la URL y volvé a intentarlo.",
    dyn: {
      mail_msg: "Hola, realicé una prueba de rendimiento sobre",
      mail_msg2: "con estos resultados",
      mail_msg3:
        "Quisiera que me contacten para revisar las oportunidades de optimización.",
      status_title: "Tu web demora en cargar unos",
      status_slow:
        "es algo lento, pero hay mucho que podemos hacer para acelerarlo.",
      status_avg:
        "la experiencia todavía puede ser más fluida, y hay varias oportunidades para mejorarla.",
      status_fast:
        "es una buena velocidad de carga. Podemos enfocarnos en las otras métricas y recomendaciones.",
      status_superfast: "¡vuela!",
      btn_details: "Ver diagnóstico",
      btn_calc: "Analizar otra URL",
      btn_opti: "Quiero optimizarla",
    },
    modal: {
      label: "Auditoría de rendimiento",
      close: "Cerrar auditoría",
      ready: "El diagnóstico está listo.",
      subtitle: "Prueba realizada sobre el sitio:",
      title: "Tu web demora en cargar unos",
      section_title: "Puntaje general",
      section_title2: "Así fue cargándose tu sitio",
      section_title3: "Oportunidades encontradas",
      noOpportunities: "No encontramos oportunidades críticas en esta lectura.",
      screenshot: "Captura de la carga del sitio",
    },
    loader: {
      text: "Estamos analizando tu sitio",
      text2: "Mientras esperamos, una idea para llevarte:",
      text3:
        "Podés cerrar esta ventana y seguir navegando mientras termina el análisis.",
    },
    facts: [
      {
        fact: "Cada segundo de espera es una oportunidad para mejorar la experiencia de tus clientes.",
      },
      {
        fact: "La velocidad, la accesibilidad y la estabilidad trabajan juntas para construir confianza.",
      },
      {
        fact: "Una web saludable es una base más sólida para SEO, campañas y automatizaciones.",
      },
      {
        fact: "La mejor optimización empieza por entender qué está frenando a las personas.",
      },
    ],
  },
  en: {
    eyebrow: "YOUR DIGITAL COPILOT",
    title: "Web development and AI automation.",
    title2: "Technology can do much more.",
    text: "Speedup connects strategy, development and automation so your company can move with less friction and more focus on what matters.",
    primary: "Explore automation",
    secondary: "Measure my site",
    proof: ["Web development", "AI automation", "Performance", "SEO + GEO"],
    flowTitle: "Intelligent flow",
    live: "LIVE",
    flowInput: "Order received",
    flowInputMeta: "WhatsApp · store",
    flowAi: "AI agent",
    flowAiMeta: "interprets and decides",
    flowOutput: "Action executed",
    flowOutputMeta: "stock · CRM · team",
    flowFooter: "Processes that keep moving, even when you are away.",
    flowActions: ["classifies", "resolves"],
    highlights: ["Strategy + execution", "Solutions that integrate", "Close to your team"],
    checkTitle: "Is your website keeping up with growth?",
    checkText:
      "Analyze a public URL with PageSpeed Insights and see what Lighthouse identifies as opportunities to improve.",
    guide: "What are Core Web Vitals?",
    question: "Paste your website URL",
    placeholder: "https://www.yourcompany.com",
    btn: "Analyze",
    error: "We couldn’t complete the analysis. Check the URL and try again.",
    dyn: {
      mail_msg: "Hello, I ran a performance test on",
      mail_msg2: "with these results",
      mail_msg3:
        "I would like to be contacted to review optimization opportunities.",
      status_title: "Your website takes about",
      status_slow: "to load, but there is a lot we can do to speed it up.",
      status_avg:
        "to load, and there are several opportunities to make it smoother.",
      status_fast:
        "to load. It is a good speed; we can focus on other metrics and recommendations.",
      status_superfast: "It flies!",
      btn_details: "View diagnosis",
      btn_calc: "Analyze another URL",
      btn_opti: "I want to optimize it",
    },
    modal: {
      label: "Performance audit",
      close: "Close audit",
      ready: "Your results are ready.",
      subtitle: "Test performed on the site:",
      title: "Your website takes about",
      section_title: "Overall score",
      section_title2: "Here is how your site loaded",
      section_title3: "Opportunities found",
      noOpportunities: "This analysis found no critical opportunities for improvement.",
      screenshot: "Screenshot of the site loading",
    },
    loader: {
      text: "We are analyzing your site",
      text2: "While we wait, here is an idea to take with you:",
      text3:
        "You can close this window and keep browsing while the analysis runs.",
    },
    facts: [
      {
        fact: "Every second of waiting is an opportunity to improve your customers’ experience.",
      },
      {
        fact: "Speed, accessibility and stability work together to build trust.",
      },
      {
        fact: "A healthy website is a stronger base for SEO, campaigns and automations.",
      },
      {
        fact: "The best optimization starts by understanding what is slowing people down.",
      },
    ],
  },
};

function FlowIcon({ type }) {
  if (type === "spark") {
    return (
      <span className="flow-icon flow-icon--spark" aria-hidden="true">
        ✦
      </span>
    );
  }

  if (type === "input") {
    return (
      <span className="flow-icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M4 5.5h16v13H4z" />
          <path d="M8 9h8M8 13h5" />
        </svg>
      </span>
    );
  }

  return (
    <span className="flow-icon flow-icon--output" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export default function Header() {
  const [lighthouseResult, setLighthouseResult] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [diagnostics, setDiagnostics] = useState(null);
  const [error, setError] = useState(null);
  const [loaderText, setLoaderText] = useState();
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const urlInput = useRef(null);
  const detailsButton = useRef(null);
  const goToContact = useRef(false);
  const { setDefaultMessage, language } = useInteractive();
  const currentTranslations = translations[language] ?? translations.es;

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const url = formData.get("url");
    if (!url) return;
    fetchData(url);
  };

  const handleReCalc = (event) => {
    event.preventDefault();
    setMetrics(null);
    setLighthouseResult(null);
    setDiagnostics(null);
    setLoaderText(undefined);
    setError(null);
    requestAnimationFrame(() => urlInput.current?.focus());
  };

  const handleOptim = () => {
    const message = `${currentTranslations.dyn.mail_msg} ${metrics.finalUrl} ${currentTranslations.dyn.mail_msg2}:
        Score: ${metrics.score}
        LCP: ${metrics.lcpDisplay}
        CLS: ${metrics.clsDisplay}
        TBT: ${metrics.tbtDisplay}
        FCP: ${metrics.fcpDisplay}

        ${currentTranslations.dyn.mail_msg3}`;

    setDefaultMessage(message);
    goToContact.current = true;
    setModal(false);
  };

  const fetchData = async (url) => {
    setModal(true);
    setLoading(true);
    setError(null);
    setLoaderText(undefined);

    try {
      const response = await fetch("/api/pagespeed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, language }),
      });

      if (!response.ok) throw new Error("Unable to run PageSpeed analysis");

      const json = await response.json();
      if (!json.lighthouseResult) throw new Error("Missing Lighthouse result");
      setLighthouseResult(json.lighthouseResult);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!lighthouseResult) return;

    const diag = [];
    const findItems = (obj) => {
      if (obj && typeof obj === "object") {
        Object.keys(obj).forEach((key) => {
          if (typeof obj[key] === "object") findItems(obj[key]);
          if (key === "scoreDisplayMode" && obj[key] === "metricSavings")
            diag.push(obj);
        });
      }
    };
    findItems(lighthouseResult);

    const audits = lighthouseResult.audits;
    const lighthouseMetrics = {
      fcp: parseFloat(
        audits["first-contentful-paint"].numericValue / 1000,
      ).toFixed(2),
      fcpDisplay: audits["first-contentful-paint"].displayValue,
      cls: audits["cumulative-layout-shift"].numericValue,
      clsDisplay: audits["cumulative-layout-shift"].displayValue,
      tbt: parseFloat(
        audits["total-blocking-time"].numericValue / 1000,
      ).toFixed(2),
      tbtDisplay: audits["total-blocking-time"].displayValue,
      lcp: parseFloat(
        audits["largest-contentful-paint"].numericValue / 1000,
      ).toFixed(2),
      lcpDisplay: audits["largest-contentful-paint"].displayValue,
      score: parseInt(lighthouseResult.categories.performance.score * 100, 10),
      screen: audits["final-screenshot"]?.details?.data,
      screenTns: audits["screenshot-thumbnails"]?.details?.items ?? [],
      finalUrl: lighthouseResult.finalUrl
        .replace(/^https?:\/\//, "")
        .replace(/\/+$/, ""),
    };

    setMetrics(lighthouseMetrics);
    setDiagnostics(diag);
  }, [lighthouseResult]);

  useEffect(() => {
    if (modal || !goToContact.current) return undefined;
    goToContact.current = false;

    const frame = requestAnimationFrame(() => {
      window.location.hash = "contact";
      document.getElementById("contact")?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [modal]);

  useEffect(() => {
    let intervalId;

    if (modal && loading) {
      if (!loaderText) setLoaderText(currentTranslations.facts[0].fact);
      intervalId = setInterval(() => {
        const number = Math.floor(
          Math.random() * currentTranslations.facts.length,
        );
        setLoaderText(currentTranslations.facts[number].fact);
      }, 8000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [modal, loading, loaderText, currentTranslations]);

  const closeAudit = () => {
    setModal(false);
    requestAnimationFrame(() => {
      const trigger = detailsButton.current ?? urlInput.current;
      (trigger?.disabled ? document.getElementById("performance") : trigger)?.focus();
    });
  };

  const statusLCP = (value) =>
    value > 4 ? "slow" : value > 2.5 ? "avg" : "fast";
  const statusCLS = (value) =>
    value > 0.25 ? "slow" : value > 0.1 ? "avg" : "fast";
  const statusTBT = (value) =>
    value > 0.6 ? "slow" : value > 0.2 ? "avg" : "fast";
  const statusSCORE = (value) =>
    value < 50
      ? "slow"
      : value < 90
        ? "avg"
        : value === 100
          ? "superfast"
          : "fast";

  return (
    <>
      <header
        id="inicio"
        className="hero-shell relative isolate overflow-hidden"
      >
        <div aria-hidden="true" className="hero-grid-lines" />
        <div aria-hidden="true" className="hero-orb hero-orb--one" />
        <div aria-hidden="true" className="hero-orb hero-orb--two" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-20 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div className="max-w-3xl min-w-0" data-reveal="up">
              <div className="hero-kicker">
                <span className="hero-kicker__dot" />
                <span className="hero-kicker__label">{currentTranslations.eyebrow}</span>
              </div>
              <h1 className="mt-7 break-words text-5xl font-semibold tracking-[-0.055em] text-white sm:text-7xl lg:mt-4">
                {currentTranslations.title}{" "}
                <span className="hero-title-accent">
                  {currentTranslations.title2}
                </span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl lg:mt-5">
                {currentTranslations.text}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:mt-6">
                <a href="#automatizacion" className="btn-primary justify-center">
                  {currentTranslations.primary}
                </a>
                <a href="#performance" className="btn-ghost justify-center">
                  {currentTranslations.secondary}
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-5 text-sm text-slate-400 lg:mt-6 lg:pt-4">
                {currentTranslations.proof.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-visual min-w-0" data-reveal="slide-left">
              <div className="flow-canvas">
                <svg
                  className="flow-lines"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M28 25 C44 25 54 42 72 50" />
                  <path d="M72 55 C55 62 46 78 28 83" />
                </svg>
                <div className="flow-node flow-node--input">
                  <FlowIcon type="input" />
                  <div>
                    <strong>{currentTranslations.flowInput}</strong>
                    <small>{currentTranslations.flowInputMeta}</small>
                  </div>
                </div>
                <div className="flow-node flow-node--ai">
                  <FlowIcon type="spark" />
                  <div>
                    <strong>{currentTranslations.flowAi}</strong>
                    <small>{currentTranslations.flowAiMeta}</small>
                  </div>
                </div>
                <div className="flow-node flow-node--output">
                  <FlowIcon type="output" />
                  <div>
                    <strong>{currentTranslations.flowOutput}</strong>
                    <small>{currentTranslations.flowOutputMeta}</small>
                  </div>
                </div>
                <div className="flow-pill flow-pill--one">{currentTranslations.flowActions[0]}</div>
                <div className="flow-pill flow-pill--two">{currentTranslations.flowActions[1]}</div>
              </div>
              <div className="hero-visual__footer">
                <span className="hero-status-dot" />
                <span className="hero-visual__footer-copy">
                  {currentTranslations.flowFooter}
                </span>
                <span className="hero-visual__arrow" aria-hidden="true">↗</span>
              </div>
            </div>
          </div>

          <section
            id="performance"
            tabIndex={-1}
            aria-labelledby="performance-title"
            className="performance-check mt-20"
            data-reveal="up"
          >
            <div className="grid min-w-0 items-center gap-7 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="eyebrow eyebrow--dark" lang="en">PERFORMANCE LAB</p>
                <h2 id="performance-title" className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {currentTranslations.checkTitle}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                  {currentTranslations.checkText}
                </p>
                <a href={pagePaths.vitals[language]} className="mt-3 inline-block text-sm text-amber-300 underline underline-offset-4 hover:text-amber-200">
                  {currentTranslations.guide}
                </a>
              </div>
              <form className="performance-form min-w-0 w-full" onSubmit={handleSubmit}>
                {metrics ? (
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-6 text-slate-200">
                      {currentTranslations.dyn.status_title}{" "}
                      <span
                        className={`font-semibold color-${statusLCP(metrics.lcp)}`}
                      >
                        {metrics.lcp}s
                      </span>{" "}
                      {statusLCP(metrics.lcp) === "slow"
                        ? currentTranslations.dyn.status_slow
                        : statusLCP(metrics.lcp) === "avg"
                          ? currentTranslations.dyn.status_avg
                          : statusSCORE(metrics.score) === "superfast"
                            ? currentTranslations.dyn.status_superfast
                            : currentTranslations.dyn.status_fast}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        className="btn-primary btn-primary--small"
                        ref={detailsButton}
                        onClick={() => setModal(true)}
                        type="button"
                      >
                        {currentTranslations.dyn.btn_details}
                      </button>
                      <button
                        className="btn-ghost btn-ghost--small"
                        onClick={handleReCalc}
                        type="button"
                      >
                        {currentTranslations.dyn.btn_calc}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`performance-input ${loading ? "opacity-60" : ""}`}
                  >
                    <label htmlFor="url" className="sr-only">
                      {currentTranslations.question}
                    </label>
                    <input
                      id="url"
                      ref={urlInput}
                      name="url"
                      type="url"
                      required
                      placeholder={currentTranslations.placeholder}
                      disabled={loading}
                    />
                    <button type="submit" disabled={loading}>
                      {currentTranslations.btn}
                    </button>
                  </div>
                )}
                <div className="sr-only" role="status">
                  {loading ? currentTranslations.loader.text : metrics ? currentTranslations.modal.ready : ""}
                </div>
                {!modal && error ? (
                  <p role="alert" className="mt-3 text-sm text-rose-300">{currentTranslations.error}</p>
                ) : null}
              </form>
            </div>
          </section>

          <div className="mt-9 flex flex-wrap gap-3 text-xs text-slate-400 sm:gap-6 sm:text-sm">
            {currentTranslations.highlights.map((highlight) => (
              <span key={highlight} className="hero-mini-proof">
                <span className="hero-mini-proof__mark" aria-hidden="true">✦</span> {highlight}
              </span>
            ))}
          </div>
        </div>
      </header>

      {modal && (
        <Dialog open onClose={closeAudit} className="__Modal">
          <DialogPanel className="__ModalContent">
            <DialogTitle className="sr-only">{currentTranslations.modal.label}</DialogTitle>
            <button
              type="button"
              className="modal-close"
              aria-label={currentTranslations.modal.close}
              onClick={closeAudit}
              data-autofocus
            >
              &times;
            </button>
            <p role="status" className="sr-only">
              {loading ? currentTranslations.loader.text : metrics ? currentTranslations.modal.ready : ""}
            </p>
            {metrics ? (
              <>
                <div className="overflow-auto pr-1">
                  <p className="break-words pr-8 text-sm text-slate-600">
                    {currentTranslations.modal.subtitle}{" "}
                    <span className="text-amber-800">{metrics.finalUrl}</span>
                  </p>
                  <h3 className="my-5 text-lg font-semibold text-slate-900 sm:text-xl">
                    {currentTranslations.modal.title}{" "}
                    <span className={`color-${statusLCP(metrics.lcp)}`}>
                      {metrics.lcp}s
                    </span>
                  </h3>
                  <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-center sm:grid-cols-4">
                    <div className="metric-cell">
                      <dt>{currentTranslations.modal.section_title}</dt>
                      <dd
                        className={`text-4xl color-${statusSCORE(metrics.score)}`}
                      >
                        {metrics.score}
                      </dd>
                    </div>
                    <div className="metric-cell">
                      <dt lang="en">Largest Contentful Paint</dt>
                      <dd className={`color-${statusLCP(metrics.lcp)}`}>
                        {metrics.lcpDisplay}
                      </dd>
                    </div>
                    <div className="metric-cell">
                      <dt lang="en">Cumulative Layout Shift</dt>
                      <dd className={`color-${statusCLS(metrics.cls)}`}>
                        {metrics.clsDisplay}
                      </dd>
                    </div>
                    <div className="metric-cell">
                      <dt lang="en">Total Blocking Time</dt>
                      <dd className={`color-${statusTBT(metrics.tbt)}`}>
                        {metrics.tbtDisplay}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-8">
                    <h3 id="audit-filmstrip" className="mb-3 text-sm font-semibold text-slate-900 sm:text-base">
                      {currentTranslations.modal.section_title2}
                    </h3>
                    <div tabIndex={0} role="region" aria-labelledby="audit-filmstrip" className="relative flex gap-2 overflow-x-auto rounded-2xl bg-slate-100 p-4">
                      {metrics.screenTns.map((tn) => (
                        <img
                          key={tn.timestamp}
                          src={tn.data}
                          width={60}
                          height={120}
                          className="h-28 w-14 rounded border border-white object-cover shadow-sm"
                          alt={`${currentTranslations.modal.screenshot} · ${(tn.timing / 1000).toLocaleString(language)} s`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-8">
                    <h3 className="mb-3 text-sm font-semibold text-slate-900 sm:text-base">
                      {currentTranslations.modal.section_title3}
                    </h3>
                    {diagnostics.length ? (
                      diagnostics.map(
                        (item) =>
                          item.displayValue && (
                            <div
                              className="mb-3 rounded-2xl bg-slate-100 p-4"
                              key={item.id}
                            >
                              <div className="font-semibold text-slate-900">
                                {item.title}
                              </div>
                              <div className="mt-1 text-sm font-semibold text-rose-700">
                                {item.displayValue}
                              </div>
                              <div className="mt-2 text-sm leading-6 text-slate-500">
                                {item.description.replace(
                                  /\[.*?]|\(.*?\)/g,
                                  "",
                                )}
                              </div>
                            </div>
                          ),
                      )
                    ) : (
                      <p className="text-sm text-slate-500">
                        {currentTranslations.modal.noOpportunities}
                      </p>
                    )}
                  </div>
                </div>
                <button className="modal-cta" onClick={handleOptim} type="button">
                  {currentTranslations.dyn.btn_opti}
                </button>
              </>
            ) : error ? (
              <p role="alert" className="py-12 text-center font-semibold text-red-700">{currentTranslations.error}</p>
            ) : (
              <div className="__Loader py-6 sm:py-12">
                <p className="mb-7 text-2xl font-semibold text-slate-900 sm:text-3xl">
                  {currentTranslations.loader.text}
                </p>
                <div className="__LoaderProgress" aria-hidden="true" />
                <p className="mt-8 text-base text-slate-500">
                  {currentTranslations.loader.text2}
                </p>
                {loaderText ? (
                  <div className="__LoaderTexts">
                    <span aria-hidden="true"><IconIdea classes="h-7 w-7 shrink-0 fill-amber-400" /></span>
                    <p className="text-base text-slate-800">{loaderText}</p>
                  </div>
                ) : null}
                <p className="mt-12 text-xs text-slate-600 sm:text-sm">
                  {currentTranslations.loader.text3}
                </p>
              </div>
            )}
          </DialogPanel>
        </Dialog>
      )}
    </>
  );
}
