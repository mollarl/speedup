import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_APP_PASSWORD;

  if (!smtpUser || !smtpPassword) {
    return NextResponse.json(
      { error: 'Missing SMTP configuration' },
      { status: 500 },
    );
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
