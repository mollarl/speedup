import { NextResponse } from 'next/server';

export async function POST(request) {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'Missing BREVO_API_KEY' }, { status: 500 });
  }

  const body = await request.json().catch(() => ({}));
  const firstName = body.firstName?.trim();
  const lastName = body.lastName?.trim();
  const company = body.company?.trim() ?? '';
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!firstName || !email || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'mollar.luciano@gmail.com';
  const toName = process.env.CONTACT_TO_NAME || 'Luciano Mollar';
  const senderEmail = process.env.CONTACT_SENDER_EMAIL || toEmail;

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      sender: { name: firstName, email: senderEmail },
      to: [{ email: toEmail, name: toName }],
      subject: `Mensaje de ${firstName} ${lastName || ''}`.trim(),
      textContent: `
Nombre: ${firstName} ${lastName || ''}
Compañía: ${company}
Email: ${email}
Mensaje: ${message}
`,
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorBody = await response.text();
    return NextResponse.json({ error: `Brevo error: ${errorBody}` }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
