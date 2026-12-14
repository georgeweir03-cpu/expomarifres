# EXPOMARIFRES S.A. – Sitio web (v5)

Sitio bilingüe (ES/EN) en React 18 + Vite 5 + GSAP 3 (ScrollTrigger). Sin otras dependencias.

## Estructura
```
index.html              SEO, fuentes, precarga de la foto de portada
src/main.jsx            Punto de entrada
src/App.jsx             Composición, titulares y transiciones entre secciones
src/motion.js           Importa GSAP y registra ScrollTrigger UNA vez
src/data.js             Destinos de la cinta (editar aquí) y años desde 2008
src/lang.jsx, ui.jsx    Idioma ES/EN y utilidades
src/components/         Header, Hero, Risks, Value, Guide, Certifications, Marquee,
                        Products, Vision, Process, About, FAQ, Contact
src/styles.css          Todos los estilos
public/img/             Logo, favicon y fotos (WebP)
vercel.json             Cabeceras de seguridad y caché
```

## Comandos
```
npm install
npm run dev        # desarrollo
npm run build      # producción (carpeta dist)
npm run preview    # probar el build
```
Vercel: Framework Preset "Vite" (o "Other" con `npm run build` y salida `dist`).

## Contacto
El bloque de correo/WhatsApp (columna izquierda de la sección Contacto) sigue usando
variables de entorno (Vercel → Settings → Environment Variables, o archivo `.env`):
```
VITE_CONTACT_EMAIL=ventas@tudominio.com
VITE_CONTACT_WHATSAPP=+593999999999
```
Sin correo/WhatsApp configurado, simplemente no se muestra esa línea.

### Formulario de HubSpot
El formulario (columna derecha) es el formulario nativo de HubSpot, embebido con
`src/components/HubspotForm.jsx`. Las contactos quedan registrados directamente en
el CRM de HubSpot; no hay envío por correo ni lógica propia de validación.

- Portal y formulario están fijos en `src/components/Contact.jsx`
  (`HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_ID`, `HUBSPOT_REGION`). Si cambian de formulario
  en HubSpot, solo hay que actualizar esos tres valores.
- El script `js.hsforms.net/forms/embed/<portalId>.js` se carga una sola vez
  (aunque el componente se remonte) y detecta automáticamente el `<div class="hs-form-frame">`.
- El aspecto visual (colores, tipografía, radios, botón) se define en `src/styles.css`
  dentro de `.hbspt-wrap`, usando las variables `--hsf-*` que HubSpot expone para
  los formularios creados con el editor nuevo. Si el formulario fue creado con el
  **editor legado** de HubSpot, estas variables no aplican: en ese caso hay que activar
  "Set as raw HTML form" en Compartir → código de inserción, y volver a pegar ese código
  en `HubspotForm.jsx` para poder estilizarlo con CSS normal.
- Mientras el script carga, se muestra un texto breve ("Cargando formulario…"/"Loading
  form…") dentro de la misma tarjeta; desaparece solo en cuanto HubSpot inserta el formulario.

## Fotos
- Portada: `hero-main.webp` (escritorio), `hero-tablet.webp` (tablet) y `hero-wide.webp` (recorte horizontal para móvil). Se cambian por archivos con el mismo nombre; si el encuadre cambia mucho, ajustar también `object-position` en `.hero-fig img` (`src/styles.css`).
- Productos (`Products.jsx`): `plant-work.webp` (trabajo en planta), `frozen-shrimp.webp` (camarón congelado), `other-seafood.webp` (otros productos pesqueros).
- Nuestra Historia (`About.jsx`): `team.webp`.
- Nosotros (`Value.jsx`): ya no usa foto; muestra el video `public/video/propuesta-comercial.mp4`
  (poster `public/img/propuesta-comercial-poster.webp`, generado del propio video). `frozen-export.webp`
  quedó sin usar, se puede borrar si no se necesita en otro lado.
- Para compradores (`Risks.jsx`): `risks-shrimp.webp`. Aliado comercial (`Guide.jsx`): `compromiso.webp`.
- Certificaciones (`Certifications.jsx`): logos reales en `public/img/certs/` (fda, haccp, gmp, ce, dipoa, inp-ecuador, magap). No modificar estos archivos: son sellos oficiales de la empresa.

## LinkedIn
El botón del header (donde antes estaba "Webinar") apunta a `LINKEDIN_URL` en
`src/components/Header.jsx`, todavía vacío. Hay que pegar ahí la URL real de la
página de LinkedIn de la empresa.

## Pendiente cuando se conozca el dominio
`og:image` con URL absoluta, `canonical` y `sitemap.xml`.
