export const siteUrl = 'https://speedupyourweb.com';

export const pagePaths = {
  home: { es: '/', en: '/en' },
  vitals: { es: '/core-web-vitals', en: '/en/core-web-vitals' },
};

export function absoluteUrl(path) {
  return new URL(path, siteUrl).href;
}
