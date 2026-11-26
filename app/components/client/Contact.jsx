'use client';

import { useEffect, useRef, useState } from 'react';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { useInteractive } from './interactive-context';

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const RECAPTCHA_ACTION = 'contact';

const translations = {
  es: {
    eyebrow: '¿TENÉS UN DESAFÍO?',
    title: 'Hablemos de lo que tu negocio necesita.',
    text: 'Contanos qué querés mejorar, automatizar o construir. Te respondemos con una primera mirada y un próximo paso claro.',
    name: 'Nombre', surname: 'Apellido', comp: 'Compañía', email: 'Email', msg: 'Mensaje', btn: 'Enviar consulta', return: 'Tu consulta fue enviada exitosamente', error: 'Error al enviar el formulario',
    note: 'Si ya tenés un sitio, incluí su URL y contanos qué querés mejorar.',
    sending: 'Enviando consulta…',
    topics: ['IA aplicada', 'Desarrollo web', 'Rendimiento web'],
  },
  en: {
    eyebrow: 'HAVE A CHALLENGE?',
    title: 'Let’s talk about what your business needs.',
    text: 'Tell us what you want to improve, automate or build. We will reply with a first perspective and a clear next step.',
    name: 'First name', surname: 'Last name', comp: 'Company', email: 'Email', msg: 'Message', btn: 'Send inquiry', return: 'Your inquiry was successfully sent', error: 'Error sending the form',
    note: 'If you already have a website, include its URL and tell us what you want to improve.',
    sending: 'Sending inquiry…',
    topics: ['Applied AI', 'Web development', 'Web performance'],
  },
};

function ContactForm({ defaultMessage, language }) {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [emailReturn, setEmailReturn] = useState({ text: null, status: null });
  const [isCaptchaVisible, setCaptchaVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messageValue, setMessageValue] = useState('');
  const formRef = useRef(null);
  const t = translations[language] ?? translations.es;

  useEffect(() => setMessageValue(defaultMessage || ''), [defaultMessage]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setEmailReturn({ text: null, status: null });
    setLoading(true);

    try {
      if (!executeRecaptcha) throw new Error('reCAPTCHA is not available');
      const recaptchaToken = await executeRecaptcha(RECAPTCHA_ACTION);
      const formData = {
        firstName: fields.get('first-name'),
        lastName: fields.get('last-name'),
        company: fields.get('company'),
        email: fields.get('email'),
        message: messageValue,
        recaptchaToken,
      };

      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      if (!response.ok) throw new Error('Contact request failed');

      setEmailReturn({ text: t.return, status: 'success' });
      form.reset();
      setMessageValue('');
    } catch {
      setEmailReturn({ text: t.error, status: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => setCaptchaVisible(entry.isIntersecting)), { threshold: 0.1 });
    const form = formRef.current;
    if (form) observer.observe(form);
    return () => { if (form) observer.unobserve(form); };
  }, []);

  const inputClass = 'mt-2.5 block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 sm:text-sm';

  return (
    <>
      {isCaptchaVisible ? <style>{'.grecaptcha-badge{visibility:visible!important;}'}</style> : null}
      <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="contact-section">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-24">
            <div data-reveal="up">
              <p className="eyebrow">{t.eyebrow}</p>
              <h2 id="contact-title" className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">{t.title}</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">{t.text}</p>
              <div className="contact-note mt-10"><span aria-hidden="true">✦</span><p>{t.note}</p></div>
              <ul className="mt-12 flex flex-wrap gap-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                {t.topics.map((topic) => <li key={topic} className="rounded-full border border-slate-200 bg-white px-3 py-2">{topic}</li>)}
              </ul>
            </div>

            <form onSubmit={handleSubmit} ref={formRef} className="contact-form" data-reveal="slide-left">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div><label htmlFor="first-name">{t.name}</label><input id="first-name" name="first-name" type="text" autoComplete="given-name" required className={inputClass} /></div>
                <div><label htmlFor="last-name">{t.surname}</label><input id="last-name" name="last-name" type="text" autoComplete="family-name" className={inputClass} /></div>
                <div className="sm:col-span-2"><label htmlFor="company">{t.comp}</label><input id="company" name="company" type="text" autoComplete="organization" className={inputClass} /></div>
                <div className="sm:col-span-2"><label htmlFor="email">{t.email}</label><input id="email" name="email" type="email" autoComplete="email" required className={inputClass} /></div>
                <div className="sm:col-span-2"><label htmlFor="message">{t.msg}</label><textarea id="message" name="message" rows={5} value={messageValue} onChange={(event) => setMessageValue(event.target.value)} className={inputClass} /></div>
              </div>
              <div className="mt-7"><button type="submit" disabled={loading} className={`btn-primary w-full justify-center ${loading ? 'opacity-50' : ''}`}>{t.btn}</button></div>
              <div role="status" className="text-sm font-semibold">
                {loading ? <p className="mt-4">{t.sending}</p> : emailReturn.text ? <p className={`mt-4 return-text-${emailReturn.status}`}>{emailReturn.text}</p> : null}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default function Contact() {
  const { defaultMessage, language } = useInteractive();
  if (!SITE_KEY) return <ContactForm defaultMessage={defaultMessage} language={language} />;
  return <GoogleReCaptchaProvider reCaptchaKey={SITE_KEY}><ContactForm defaultMessage={defaultMessage} language={language} /></GoogleReCaptchaProvider>;
}
