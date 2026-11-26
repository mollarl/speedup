import { NextResponse } from 'next/server';

export const maxDuration = 60;

const PSI_API_URL = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const PSI_TIMEOUT_MS = 55_000;

function normalizeUrl(input) {
  if (!input || typeof input !== 'string') {
    return null;
  }

  const trimmed = input.trim();

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return null;
    }

    return parsed.toString();
  } catch {
    return null;
  }
}

export async function POST(request) {
  const apiKey = process.env.PSI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'Missing PSI_API_KEY' }, { status: 500 });
  }

  const body = await request.json().catch(() => ({}));
  const normalizedUrl = normalizeUrl(body.url);

  if (!normalizedUrl) {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  const host = normalizedUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const strategy = host === 'www.speedupyourweb.com' ? 'desktop' : 'mobile';

  const params = new URLSearchParams({
    url: normalizedUrl,
    strategy,
    locale: body.language === 'en' ? 'en' : 'es',
    key: apiKey,
  });

  let response;

  try {
    response = await fetch(`${PSI_API_URL}?${params.toString()}`, {
      method: 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(PSI_TIMEOUT_MS),
    });
  } catch (error) {
    if (error?.name === 'TimeoutError') {
      return NextResponse.json(
        { error: 'PageSpeed request timed out' },
        { status: 504 },
      );
    }

    return NextResponse.json(
      { error: 'Unable to reach PageSpeed' },
      { status: 502 },
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    return NextResponse.json(
      {
        error: data?.error?.message ?? 'PageSpeed request failed',
      },
      { status: response.status },
    );
  }

  return NextResponse.json({ lighthouseResult: data.lighthouseResult ?? null });
}
