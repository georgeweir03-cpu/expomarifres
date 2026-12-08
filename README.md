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
Variables de entorno (Vercel → Settings → Environment Variables, o archivo `.env`):
```
VITE_CONTACT_EMAIL=ventas@tudominio.com
VITE_CONTACT_WHATSAPP=+593999999999
```
Sin correo, el formulario avisa que el envío no está configurado y no se muestran datos de contacto vacíos.

## Fotos
- Portada: `hero-main.webp` (escritorio), `hero-tablet.webp` (tablet) y `hero-wide.webp` (recorte horizontal para móvil). Se cambian por archivos con el mismo nombre; si el encuadre cambia mucho, ajustar también `object-position` en `.hero-fig img` (`src/styles.css`).
- Productos (`Products.jsx`): `plant-work.webp` (trabajo en planta), `frozen-shrimp.webp` (camarón congelado), `other-seafood.webp` (otros productos pesqueros).
- Nuestra Historia (`About.jsx`): `team.webp`. Nosotros (`Value.jsx`): `frozen-export.webp`.
- Para compradores (`Risks.jsx`): `risks-shrimp.webp`. Aliado comercial (`Guide.jsx`): `compromiso.webp`.
- Certificaciones (`Certifications.jsx`): logos reales en `public/img/certs/` (fda, haccp, gmp, ce, dipoa, inp-ecuador, magap). No modificar estos archivos: son sellos oficiales de la empresa.

## Pendiente cuando se conozca el dominio
`og:image` con URL absoluta, `canonical` y `sitemap.xml`.
