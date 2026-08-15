import Image from "next/image";
import lm from "../../src/assets/img/lm.png";
import { IconLinkedIn } from "../../src/components/Icons";

const translations = {
  es: {
    title: "Sobre nosotros",
    text: "Somos un grupo de desarrolladores apacionados por la programación, la web performance y la experiencia del usuario.",
    text2:
      'Desde la patagonia argentina trabajamos para <strong className="text-black font-semibold">mejorar la experiencia de las personas cuando navegan</strong>, aportamos para hacer <strong className="text-black font-semibold">una web más rápida, estable y accesible</strong> y a la vez <strong className="text-black font-semibold">ayudamamos a empresas de todo tipo y de todo el mundo a brindar productos digitales de máxima calidad</strong> y alcanzar y superar sus objetivos comerciales.',
    subtitle: "Publicaciones",
  },
  en: {
    title: "About Us",
    text: "We are a group of developers passionate about programming, web performance, and user experience.",
    text2:
      "From Patagonia, Argentina, we work to enhance people’s browsing experience, contributing to make the web <strong>faster, more stable, and accessible,</strong> while <strong>helping businesses of all kinds and from all over the world deliver top-quality digital products</strong> and achieve and exceed their commercial goals.",
    subtitle: "Posts",
  },
};

export default function Nosotros({ language }) {
  const t = translations[language] ?? translations.es;

  return (
    <>
      <a id="nosotros" />
      <div className="py-8 sm:py-16 bg-gray-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl lg:text-center" data-reveal="up">
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">{t.text}</p>
            <p
              className="mt-6 text-lg leading-8 text-gray-600"
              dangerouslySetInnerHTML={{ __html: t.text2 }}
            />
          </div>
          <h3 className="mt-8 sm:mt-16 mb-4 sm:mb-8 text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
            {t.subtitle}
          </h3>
          <div className="lg:text-left flex gap-2 sm:gap-6 sm:items-center bg-white rounded-md drop-shadow-md sm:px-6 py-4" data-reveal="up">
            <div className="min-w-36 flex flex-col items-center sm:pr-6 sm:mr-6 border-r">
              <Image
                src={lm}
                className="rounded-full border-4 border-white drop-shadow-lg object-cover h-20 w-20"
                loading="lazy"
                alt="Luciano Mollar"
              />
              <p className="mt-2 text-sm text-gray-600">Luciano Mollar</p>
              <div className="flex justify-start mt-2">
                <a
                  className="mr-1 __smallIconModifier opacity-50 hover:opacity-100"
                  href="https://www.linkedin.com/in/luciano-mollar/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <IconLinkedIn />
                </a>
                {/*x <a className="mr-1 __smallIconModifier opacity-50 hover:opacity-100" href="mailto:mollar.luciano@gmail.com">
                  <IconMail />
                </a>*/}
              </div>
            </div>
            <ul className="sm:grid sm:grid-cols-3 sm:gap-4 items-center">
              <li className="mb-4">
                <h4 className="text-lg text-black font-semibold">Conductor</h4>
                <a
                  className="text-sm text-sky-600 hover:text-sky-400"
                  href="https://www.conductor.com/academy/page-speed-resources/#9-agrofy-76-reduction-in-the-abandonment-rate"
                  target="_blank"
                  rel="noreferrer"
                >
                  76% reduction in the abandonment rate
                </a>
              </li>
              <li className="mb-4">
                <h4 className="text-lg text-black font-semibold">
                  Google web.dev
                </h4>
                <a
                  className="text-sm text-sky-600 hover:text-sky-400"
                  href="https://web.dev/case-studies/agrofy"
                  target="_blank"
                  rel="noreferrer"
                >
                  A 70% improvement in LCP correlated to a 76% reduction in load
                  abandonment
                </a>
              </li>
              <li className="mb-0">
                <h4 className="text-lg text-black font-semibold">Medium</h4>
                <div className="mt-1 space-y-3">
                  <a
                    className="block text-sm text-sky-600 hover:text-sky-400"
                    href="https://mollar-luciano.medium.com/la-cooperaci%C3%B3n-de-la-m%C3%A1quina-por-qu%C3%A9-los-llms-son-excelentes-copilotos-para-trabajar-en-web-105478a37e28"
                    target="_blank"
                    rel="noreferrer"
                  >
                    La cooperación de la máquina: Por qué los LLMs son excelentes copilotos para trabajar en web performance
                  </a>
                  <a
                    className="block text-sm text-sky-600 hover:text-sky-400"
                    href="https://mollar-luciano.medium.com/el-sesgo-de-la-m%C3%A1quina-por-qu%C3%A9-los-llms-no-entienden-el-rendimiento-web-centrado-en-el-usuario-0184b889dab8"
                    target="_blank"
                    rel="noreferrer"
                  >
                    El sesgo de la máquina: Por qué los LLMs no entienden el rendimiento web centrado en el usuario
                  </a>
                  <a
                    className="block text-sm text-sky-600 hover:text-sky-400"
                    href="https://mollar-luciano.medium.com/how-agrofy-optimised-core-web-vitals-and-improved-business-metrics-2f73311bca"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Optimised Core Web Vitals and Improved Business Metrics
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
