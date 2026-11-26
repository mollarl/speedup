import { absoluteUrl, pagePaths } from './lib/site';

export default function sitemap() {
  return Object.values(pagePaths).flatMap((paths) =>
    Object.values(paths).map((path) => ({ url: absoluteUrl(path) })),
  );
}
