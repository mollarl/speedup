import Footer from './Footer';
import JsonLd from './JsonLd';
import Nav from './Nav';
import Nosotros from './Nosotros';
import PorQue from './PorQue';
import Servicios, { serviceTranslations } from './Servicios';
import Contact from './client/Contact';
import Header from './client/Header';
import { InteractiveProvider } from './client/interactive-context';
import Analytics from './client/Analytics';
import ScrollAnimations from './client/ScrollAnimations';
import { organization, pageMetadata, website } from '../lib/seo';
import { absoluteUrl, pagePaths } from '../lib/site';

const copy = {
  es: {
    title: 'Desarrollo web, automatización con IA y SEO | Speedup',
    description: 'Speedup desarrolla sitios y productos web, automatiza procesos con IA y mejora Core Web Vitals, SEO y GEO. Trabajamos en remoto desde la Patagonia argentina.',
    location: 'Patagonia argentina',
  },
  en: {
    title: 'Web Development, AI Automation and SEO | Speedup',
    description: 'Speedup builds websites and web products, automates workflows with AI, and improves Core Web Vitals, SEO and GEO. We work remotely from Patagonia, Argentina.',
    location: 'Patagonia, Argentina',
  },
};

export function homeMetadata(language) {
  return pageMetadata(pagePaths.home, language, copy[language]);
}

export default function HomePage({ language }) {
  const homePath = pagePaths.home[language];
  const services = serviceTranslations[language];
  const catalog = [
    { id: 'automatizacion', name: services.featuredTitle, description: services.featuredText },
    ...services.cards,
  ];

  return (
    <InteractiveProvider initialLanguage={language}>
      <Analytics />
      <ScrollAnimations />
      <JsonLd graph={[
        {
          ...organization,
          description: copy[language].description,
          location: { '@type': 'Place', name: copy[language].location },
          founder: { '@type': 'Person', name: 'Luciano Mollar' },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: services.servicesHeading,
            url: absoluteUrl(`${homePath}#servicios`),
            itemListElement: catalog.map(({ id, name, description }) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name,
                description,
                url: absoluteUrl(`${homePath}#${id}`),
                provider: { '@id': organization['@id'] },
              },
            })),
          },
        },
        website,
      ]} />
      <Nav language={language} paths={pagePaths.home} />
      <main id="contenido" tabIndex={-1}>
        <Header />
        <Servicios language={language} />
        <PorQue language={language} />
        <Nosotros language={language} />
        <Contact />
      </main>
      <Footer language={language} />
    </InteractiveProvider>
  );
}
