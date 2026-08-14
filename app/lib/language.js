import { cookies, headers } from 'next/headers';

const SUPPORTED_LANGUAGES = new Set(['es', 'en']);

function normalizeLanguage(raw) {
  if (!raw || typeof raw !== 'string') {
    return 'es';
  }

  const short = raw.toLowerCase().split('-')[0];
  return SUPPORTED_LANGUAGES.has(short) ? short : 'es';
}

export function detectLanguageFromHeader(acceptLanguageHeader) {
  if (!acceptLanguageHeader) {
    return 'es';
  }

  const first = acceptLanguageHeader.split(',')[0]?.trim();
  return normalizeLanguage(first);
}

export async function getRequestLanguage() {
  const cookieStore = await cookies();
  const cookieLanguage = cookieStore.get('userLanguage')?.value;

  if (cookieLanguage) {
    return normalizeLanguage(cookieLanguage);
  }

  const headersStore = await headers();
  const acceptLanguage = headersStore.get('accept-language');
  return detectLanguageFromHeader(acceptLanguage);
}

export function toLanguage(value) {
  return normalizeLanguage(value);
}
