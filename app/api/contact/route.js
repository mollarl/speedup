import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const RECAPTCHA_VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';
const RECAPTCHA_ACTION = 'contact';
const RECAPTCHA_TIMEOUT_MS = 7_000;

function getRecaptchaSettings() {
  const configuredScore = Number(process.env.RECAPTCHA_MIN_SCORE ?? 0.5);
  const minimumScore = Number.isFinite(configuredScore) ? configuredScore : 0.5;
  const allowedHostnames = new Set(
    (process.env.RECAPTCHA_ALLOWED_HOSTNAMES ?? 'speedupyourweb.com,www.speedupyourweb.com,localhost')
      .split(',')
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean),
  );

  return { minimumScore, allowedHostnames };
}

export async function POST(request) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_APP_PASSWORD;
  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;

  if (!smtpUser || !smtpPassword) {
    return NextResponse.json(
      { error: 'Missing SMTP configuration' },
      { status: 500 },
    );
  }

  if (!recaptchaSecret) {
    return NextResponse.json(
      { error: 'Missing reCAPTCHA configuration' },
      { status: 500 },
    );
  }

  const body = await request.json().catch(() => ({}));
  const firstName = body.firstName?.trim();
  const lastName = body.lastName?.trim();
  const company = body.company?.trim() ?? '';
  const email = body.email?.trim();
  const message = body.message?.trim();
  const recaptchaToken = body.recaptchaToken;

  if (!firstName || !email || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  if (!recaptchaToken || typeof recaptchaToken !== 'string') {
    return NextResponse.json({ error: 'Missing reCAPTCHA token' }, { status: 400 });
  }

  let recaptchaResult;

  try {
    const verificationBody = new URLSearchParams({
      secret: recaptchaSecret,
      response: recaptchaToken,
    });
    const verificationResponse = await fetch(RECAPTCHA_VERIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: verificationBody,
      cache: 'no-store',
      signal: AbortSignal.timeout(RECAPTCHA_TIMEOUT_MS),
    });

    if (!verificationResponse.ok) {
      throw new Error(`reCAPTCHA verification returned ${verificationResponse.status}`);
    }

    recaptchaResult = await verificationResponse.json();
  } catch (error) {
    console.error('reCAPTCHA verification failed', error);
    return NextResponse.json(
      { error: 'Unable to verify reCAPTCHA' },
      { status: 502 },
    );
  }

  const { minimumScore, allowedHostnames } = getRecaptchaSettings();
  const hostname = recaptchaResult.hostname?.toLowerCase();
  const isHuman =
    recaptchaResult.success === true &&
    recaptchaResult.action === RECAPTCHA_ACTION &&
    typeof recaptchaResult.score === 'number' &&
    recaptchaResult.score >= minimumScore &&
    allowedHostnames.has(hostname);

  if (!isHuman) {
    console.warn('reCAPTCHA rejected contact request', {
      success: recaptchaResult.success,
      action: recaptchaResult.action,
      score: recaptchaResult.score,
      hostname: recaptchaResult.hostname,
      errorCodes: recaptchaResult['error-codes'],
    });
    return NextResponse.json(
      { error: 'reCAPTCHA verification rejected' },
      { status: 403 },
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || smtpUser;
  const toName = process.env.CONTACT_TO_NAME || 'Luciano Mollar';
  const senderName = process.env.CONTACT_SENDER_NAME || 'Speedup Web';

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPassword,
    },
  });

  try {
    await transporter.sendMail({
      from: { name: senderName, address: smtpUser },
      to: { name: toName, address: toEmail },
      replyTo: {
        name: `${firstName} ${lastName || ''}`.trim(),
        address: email,
      },
      subject: `Mensaje de ${firstName} ${lastName || ''}`.trim(),
      text: `
Nombre: ${firstName} ${lastName || ''}
Compañía: ${company}
Email: ${email}
Mensaje: ${message}
`,
    });
  } catch (error) {
    console.error('SMTP send failed', error);
    return NextResponse.json({ error: 'Unable to send email' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
