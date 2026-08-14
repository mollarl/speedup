import { NextResponse } from 'next/server';
import { detectLanguageFromHeader } from './app/lib/language';

export function middleware(request) {
  const response = NextResponse.next();

  if (!request.cookies.get('userLanguage')) {
    const acceptLanguage = request.headers.get('accept-language');
    const language = detectLanguageFromHeader(acceptLanguage);

    response.cookies.set('userLanguage', language, {
      path: '/',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365,
    });
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|api).*)'],
};
