# Speedup (Next.js)

Migracion a Next.js App Router con SSR para secciones de contenido y componentes cliente para interacciones.

## Requisitos

- Node.js 24.x LTS

## Scripts

- `npm run dev`: iniciar en desarrollo
- `npm run build`: build de produccion (sin lint)
- `npm run start`: servir build

## Variables de entorno

Variables server (no exponer al cliente):

- `PSI_API_KEY`: API key de Google PageSpeed Insights
- `SMTP_USER`: cuenta de Gmail usada para enviar el formulario
- `SMTP_APP_PASSWORD`: contraseña de aplicación de Google
- `CONTACT_TO_EMAIL` (opcional)
- `CONTACT_TO_NAME` (opcional)
- `CONTACT_SENDER_NAME` (opcional)
- `RECAPTCHA_SECRET_KEY`: clave privada de reCAPTCHA v3
- `RECAPTCHA_MIN_SCORE` (opcional, por defecto `0.5`)
- `RECAPTCHA_ALLOWED_HOSTNAMES` (opcional, lista separada por comas)

Variables publicas:

- `NEXT_PUBLIC_GA_ID` (opcional)
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`: clave pública de reCAPTCHA v3

## Arquitectura

- `app/(es)/` y `app/en/`: rutas públicas por idioma
- `app/components/HomePage.jsx`: composición de la portada
- `app/components/Nav.jsx`: navegación y selector de idioma
- `app/components/PorQue.jsx`: Server Component
- `app/components/Servicios.jsx`: Server Component
- `app/components/client/Header.jsx`: Client Component
- `app/components/client/Contact.jsx`: Client Component
- `app/api/pagespeed/route.js`: proxy server para PSI
- `app/api/contact/route.js`: envio de contacto via Brevo
- `app/sitemap.js` y `app/robots.js`: rutas de rastreo de Next.js
- `public/llms.txt`: índice de servicios y recursos para modelos de lenguaje
