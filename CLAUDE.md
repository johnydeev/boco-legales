# CLAUDE.md — Boco Legales

Contexto para Claude Code al trabajar en este proyecto. Mantener **conciso**;
el detalle e historial va en `docs/progreso.md`.

## Qué es

Landing page one-page para el estudio jurídico **Boco Legales**. Lista para deploy en Vercel.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS **v3** (`tailwind.config.ts` + `postcss.config.mjs` clásico — NO migrar a v4 sin avisar)
- Framer Motion (animaciones al scroll)
- Nodemailer (envío de mails en `app/api/contact/route.ts`, runtime `nodejs`)
- Fuentes: Playfair Display (títulos) + Inter (cuerpo) vía `next/font`

## Comandos

```bash
npm run dev      # dev server (usa 3002 si el 3000 está ocupado por otro proyecto del portafolio)
npm run build    # build de producción (debe pasar sin errores ni warnings)
npm run lint     # ESLint
```

## Arquitectura

- `app/layout.tsx` — fuentes + metadata SEO.
- `app/page.tsx` — ensambla las secciones en orden.
- `app/globals.css` — Tailwind + utilidades (`gold-underline`, scroll suave).
- `app/api/contact/route.ts` — endpoint del formulario (Nodemailer/Gmail).
- `components/` — un archivo por sección (Navbar, Hero, Services, About, Contact, Footer).
  - `components/AnimatedSection.tsx` — wrapper de animación reutilizable (useInView, once, 0.15).
  - `components/ui/WhatsAppButton.tsx` — botón flotante.

## Paleta de marca (en `tailwind.config.ts`)

`navy #0C1E3C` · `gold #C9A84C` · `offwhite #F5F5F5`
Usar las clases semánticas (`bg-navy`, `text-gold`, `bg-offwhite`), no hardcodear hex en componentes nuevos.

## Variables de entorno

`.env.local` (ver `.env.local.example`):
- `GMAIL_USER` — correo que envía/recibe consultas.
- `GMAIL_APP_PASSWORD` — contraseña de aplicación de Gmail (no la normal).

## Convenciones del proyecto

- Todo contenido provisorio lleva comentario `// TODO:` (logo, imágenes, áreas, mapa, datos de contacto).
- Español rioplatense en los textos de UI.
- **Al cerrar una feature o hacer un cambio relevante, registrar la entrada en `docs/progreso.md`** (lo más reciente arriba).

## Estado actual

✅ Scaffold completo y funcionando. Pendiente lado cliente: credenciales Gmail, reemplazo de placeholders, deploy.
Ver detalle en `docs/progreso.md`.
