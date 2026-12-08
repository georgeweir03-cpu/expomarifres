# DESIGN.md – EXPOMARIFRES S.A. (v5)

Dirección: sobria, comercial y B2B. Portada en dos columnas (foto de camarón a sangre completa + panel de contenido), con el camarón como protagonista desde el primer momento; el resto es calmado y se diferencia por composición, no por decoración.

## Orden narrativo
Portada (foto + panel) → Para compradores (dificultades) → Nosotros (propuesta de valor) → Aliado comercial → Certificaciones → cinta de mercados → Productos (selector con foto, orden: planta → congelado → otros) → Empresa → Preguntas frecuentes → Contacto.

## Color (`:root` en `styles.css`)
Los del logo: naranja #E07B39, amarillo #F5D94A, azules #0B242E / #17414F / #1C5F74; fondos #FCFAF6 y #F4ECDD. Texto sobre naranja siempre en #0B242E (el blanco no cumple 4.5:1). El logo va sobre fondo blanco.

Las tres secciones oscuras consecutivas (Compradores, Aliado comercial, Visión) usan un azul distinto cada una (`.sec-dark` #0B242E → `.sec-teal` #17414F → `.sec-azure` #1C5F74), para que el recorrido no se sienta repetitivo y se note la variedad de azules del logo. Cada etiqueta (`.eyebrow`) lleva un pequeño guion antes del texto, a modo de marca editorial reutilizable en toda la página.

## Tipografía
Bricolage Grotesque 700/800 (títulos) e Instrument Sans (texto). Sin etiquetas en mayúsculas ni palabras sueltas resaltadas.

## Forma
Radio de 2 px en fotos y campos; botones en píldora. Estructura con líneas finas. Sin sombras decorativas.

## Movimiento (GSAP; todo se desactiva con "reducir movimiento")
| Lugar | Efecto |
|---|---|
| Portada | Cortina que sube, foto que se asienta (zoom), titular palabra por palabra, botones y ficha de datos en cascada; al hacer scroll, la foto se desplaza más lento (paralaje sutil dentro de su columna) |
| Certificaciones | Cada sello aparece en cascada al entrar en pantalla; en reposo los logos están en escala de grises y toman color al pasar el cursor |
| Cinta | Bucle continuo que se acelera con la velocidad del scroll |
| Productos | Líneas que se trazan; al elegir una línea la foto entra con barrido lateral |
| Compradores | Cada dificultad se enciende al cruzar el centro de la pantalla; una línea amarilla marca el avance |
| Empresa | Foto que se descubre de izquierda a derecha; contador de años; ficha con líneas que se trazan |
| Secciones | Las secciones oscura y naranja se abren a todo el ancho al entrar |

Regla: un efecto distinto por función; la aparición simple (`.rv`) solo se usa en la introducción de Productos.

## Contenido
Solo datos verificados. Los destinos y las opciones de producto del formulario son los de `src/data.js`. "Para compradores" presenta necesidades y aspectos clave del comprador, no promesas de la empresa. No se publican clientes ni cifras. Las certificaciones mostradas (`Certifications.jsx`, logos en `public/img/certs/`) son las entregadas por la empresa; no se agregan sellos nuevos ni se modifican sus logotipos. Todos los textos (ES/EN) siguen un tono formal de tercera persona ("usted"), pensado para compradores internacionales.

## Formulario de contacto
`Contact.jsx` pide: nombre, empresa, correo, país, producto de interés (`PRODUCT_OPTIONS` en `data.js`) y volumen/detalles. El correo y WhatsApp de destino se configuran por variables de entorno (`VITE_CONTACT_EMAIL`, revisar `Contact.jsx`), no hay que tocar el código para cambiarlos.
