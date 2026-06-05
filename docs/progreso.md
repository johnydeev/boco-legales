# Progreso — Boco Legales

> Historial de features, cambios y decisiones del proyecto.
> Formato: lo más reciente arriba. Cada entrada lleva fecha y tipo (`feat`, `fix`, `docs`, `chore`).

---

## 2026-06-04 — Remediación de vulnerabilidades npm

**Tipo:** `fix`
**Estado:** ✅ `npm audit` → 0 vulnerabilidades, build limpio

### Resumen
Se resolvieron las 3 vulnerabilidades reportadas por `npm audit` (2 moderate, 1 high)
**sin** usar `npm audit fix --force` (que proponía downgradear Next.js a la 9.3.3, rompiendo el proyecto).

### Cambios
- **nodemailer** `^6.9.16` → `^8.0.10` (dependencia directa). Corrige el `high`:
  inyección SMTP, DoS en addressparser y envío a dominio no intencionado.
  La API usada (`createTransport` + `sendMail`) es idéntica entre v6 y v8 → sin cambios de código.
- **@types/nodemailer** `^6.4.17` → `^8.0.0` para alinear los tipos con la major de nodemailer
  y evitar fricción en futuras actualizaciones. Verificado con `tsc --noEmit` (exit 0).
- **postcss** → se agregó campo `overrides: { "postcss": "^8.5.10" }` en `package.json`
  para forzar la versión parcheada en todo el árbol, incluida la copia embebida en Next.js
  (`next/node_modules/postcss`). Resuelve el moderate (XSS en stringify de CSS, build-time).
  Resultado: postcss `8.5.15` deduplicado en todo el árbol.

### Verificación
- `npm audit` → **found 0 vulnerabilities**.
- `npm run build` → compila sin errores ni warnings.
- Tipos de TypeScript OK con nodemailer 8 (el build corre `tsc`).

---

## 2026-06-04 — Scaffold inicial completo

**Tipo:** `feat`
**Estado:** ✅ Funcionando (build limpio, dev server OK)

### Resumen
Creación desde cero de la landing page one-page del estudio jurídico **Boco Legales**, lista para deploy en Vercel.

### Stack definido
- **Next.js 15.5** (App Router) + **TypeScript**
- **Tailwind CSS v3.4** (config con `tailwind.config.ts` + `postcss.config.mjs`)
- **Framer Motion** (animaciones al scroll)
- **Nodemailer** (envío de mails vía API route propia)
- Fuentes: **Playfair Display** (títulos) + **Inter** (cuerpo), vía `next/font`

> Decisión: se eligió Tailwind **v3** (no v4) para respetar la estructura de archivos pedida
> (`tailwind.config.ts` con colores custom + `postcss.config.mjs` clásico).

### Paleta de marca
Definida en `tailwind.config.ts`:
- `navy` `#0C1E3C` (+ `navy.light #1a2d4d`, `navy.dark #060f1e`)
- `gold` `#C9A84C` (+ `gold.soft #dcc079`)
- `offwhite` `#F5F5F5`

### Features implementadas

| Componente | Detalle |
|---|---|
| **Navbar** | Fija, fondo navy, logo dorado. Sombra al hacer scroll. Menú hamburguesa funcional en mobile. Smooth scroll a IDs. |
| **Hero** | Full-height, gradiente navy→negro, textura radial dorada. Animación de entrada inmediata (Framer Motion). CTA dorado → `#contacto`. Indicador de scroll animado. |
| **Services** | `id="servicios"`, 3 cards con íconos SVG inline, borde dorado en hover, animación **stagger** (0.15s entre cards). |
| **About** | `id="nosotros"`, fondo navy, 2 columnas. Chips dorados (Estrategia · Compromiso · Resultados). Placeholder de foto del equipo. |
| **Contact** | `id="contacto"`, fondo offwhite. Formulario con estados (loading/éxito/error) + validación. Mapa embed (iframe) + datos de contacto con íconos. |
| **Footer** | Fondo navy-dark, logo, nav centrada, línea dorada, copyright 2026. |
| **WhatsAppButton** | Fixed bottom-right, círculo verde `#25D366`, ícono SVG, tooltip "¡Consultanos!" al hover, anillo de pulso (animación CSS). |
| **AnimatedSection** | Wrapper reutilizable con `useInView` (once, threshold 0.15): opacity 0→1, y 30→0, 0.6s. |

### API Route — `app/api/contact/route.ts`
- `runtime = "nodejs"` (Nodemailer no corre en Edge).
- Recibe POST: `nombre, apellido, email, telefono, asunto, mensaje`.
- Transporte Gmail con `GMAIL_USER` / `GMAIL_APP_PASSWORD`.
- Envía el mail a `GMAIL_USER`; **reply-to** = email del visitante.
- Asunto: `[Boco Legales] Consulta: {asunto}`.
- Cuerpo HTML formateado (+ versión texto plano).
- Escape de HTML en los inputs para evitar inyección.
- Validación de campos requeridos + formato de email.
- Respuestas: `{ success: true }` (200) / `{ success: false, error }` (400/500).

### Verificación realizada
- ✅ `npm run build` → compila sin errores ni warnings.
- ✅ Homepage `HTTP 200`, `lang="es"`, todas las secciones renderizan.
- ✅ API: body vacío → `400` "Todos los campos son obligatorios".
- ✅ API: body completo sin credenciales → `500` "El servicio de correo no está configurado correctamente" (esperado hasta cargar `.env.local`).
- ✅ Validación estética aprobada por el cliente.

> ⚠️ Nota de entorno: el puerto **3000** está ocupado por otro proyecto del portafolio;
> el dev server de Boco Legales arranca en **3002** automáticamente.

### Pendientes (lado cliente)
- [ ] Crear `.env.local` con credenciales reales de Gmail.
- [ ] Reemplazar placeholders marcados con `// TODO:` (logo, imágenes, áreas, mapa, datos de contacto).
- [ ] Deploy en Vercel + cargar env vars en Project Settings.

### Deuda técnica conocida
- 3 vulnerabilidades de npm (2 moderate, 1 high) en dependencias transitivas. No afectan el build. Pendiente de revisar.

---

## Plantilla para nuevas entradas

```markdown
## YYYY-MM-DD — Título corto

**Tipo:** feat | fix | docs | chore
**Estado:** ✅ / 🚧 / ❌

### Resumen
Qué se hizo y por qué.

### Cambios
- Archivo/componente afectado → qué cambió.

### Verificación
- Cómo se probó.
```
