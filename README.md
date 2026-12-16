# Autohotel Balmoral — propuesta de rediseño

Propuesta visual (inicio, habitaciones, ficha de habitación y contacto) para
https://autohotelbalmoralgt.com, basada en el brand book de la marca (azul marino + plata,
logo "B" caligráfico, Futura / Champagne & Limousines / Edwardian).

## Páginas
| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: hero con slideshow, barra de reserva, habitaciones en paneles, experiencia, sabores, paquetes, galería |
| `habitaciones.html` | Listado de las 6 habitaciones + tarifas |
| `habitacion.html?r=<slug>` | Plantilla única de habitación (`jacuzzi`, `pole-dance`, `cama-redonda`, `techo-panoramico`, `sillon-tantrico`, `mini-suites`) |
| `contacto.html` | Datos, formulario, mapa y preguntas frecuentes |

## Estructura
- `src/` — fuentes de las páginas y parciales (`_nav`, `_footer`, `_head`, `_icons`).
- `tools/build.py` — ensambla `src/` en las páginas de la raíz: `python3 tools/build.py`
- `js/rooms.js` — datos de habitaciones, tarifas y paquetes (fuente única).
- `js/main.js`, `css/styles.css` — interacciones y estilos (sin dependencias).
- `assets/img` — fotos extraídas del sitio actual (WebP, versión completa y `-sm`).
- `assets/logo` — logo extraído del brand book.

## Publicar con GitHub Pages
Settings → Pages → *Deploy from a branch* → rama y carpeta `/ (root)`. Todas las rutas son relativas,
así que funciona en `usuario.github.io/repo/`.

## Notas
- `noindex` activado para no duplicar contenido del sitio oficial en buscadores.
- Textos, precios (Q300 / Q350 / fee Q100) y datos de contacto vienen del sitio actual.
- Las reservas abren WhatsApp con el mensaje prellenado (propuesta; no hay backend).
- Las fotos son propiedad del cliente; para producción conviene pedir los originales.

## Propuesta 2 — "La llave" (`/v2/`)
Segunda dirección de diseño, totalmente distinta: fondo claro, color plano, tipografía grande (Syne + Jost)
y cada habitación como una tarjeta-llave que inunda la página con su color. Comparte las fotos (`assets/img`)
y los datos (`js/rooms.js`) con la propuesta 1. Páginas: `v2/index.html`, `v2/habitaciones.html`,
`v2/habitacion.html?r=<slug>`, `v2/contacto.html`.

## Propuesta 3 — "Noche" (`/v3/`)
Dirección cinematográfica: negro cálido, plata, fotografía a pantalla completa, Bodoni Moda + Jost.
Las habitaciones son escenas que se apilan al hacer scroll y cada una aporta su luz de color.
