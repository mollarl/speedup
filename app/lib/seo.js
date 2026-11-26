import logo from '../../src/assets/img/speedupXL.png';
import { absoluteUrl, siteUrl } from './site';

export const siteMetadata = {
  metadataBase: new URL(siteUrl),
};

export function pageMetadata(paths, language, { title, description, type = 'website' }) {
  const image = {
    url: logo.src,
    width: logo.width,
    height: logo.height,
    alt: 'Speedup',
  };

  return {
    title,
    description,
    alternates: {
      canonical: paths[language],
      languages: { ...paths, 'x-default': paths.es },
    },
    openGraph: {
      type,
      siteName: 'Speedup',
      url: paths[language],
      title,
      description,
      locale: language === 'en' ? 'en_US' : 'es_AR',
      alternateLocale: language === 'en' ? 'es_AR' : 'en_US',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export const organization = {
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: 'Speedup',
  url: absoluteUrl('/'),
  logo: absoluteUrl(logo.src),
};

export const website = {
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  name: 'Speedup',
  url: absoluteUrl('/'),
  inLanguage: ['es', 'en'],
  publisher: { '@id': organization['@id'] },
};
