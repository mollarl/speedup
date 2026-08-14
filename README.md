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

Variables publicas:

- `NEXT_PUBLIC_GA_ID` (opcional)
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` (opcional)

## Arquitectura

- `app/page.jsx`: composicion de la pagina
- `app/components/Nav.jsx`: Server Component
- `app/components/PorQue.jsx`: Server Component
- `app/components/Servicios.jsx`: Server Component
- `app/components/client/Header.jsx`: Client Component
- `app/components/client/Contact.jsx`: Client Component
- `app/api/pagespeed/route.js`: proxy server para PSI
- `app/api/contact/route.js`: envio de contacto via Brevo
- `middleware.js`: setea cookie `userLanguage` si no existe
