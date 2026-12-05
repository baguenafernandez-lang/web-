# Web de Álvaro Bàguena · Fotografía

Web estática en castellano y valenciano. No usa ningún framework: un pequeño programa
(`scripts/build.mjs`) lee los textos y la lista de fotos y genera las páginas en `docs/`,
que es la carpeta que publica GitHub Pages.

## Qué necesitas

- **Node.js 18 o superior** (https://nodejs.org). Comprueba con `node -v`.
- La primera vez, dentro de esta carpeta: `npm install` (instala `sharp`, que prepara las fotos).

## Los cuatro comandos

| Comando | Qué hace | Cuándo |
|---|---|---|
| `npm run imagenes` | Prepara las fotos desde los originales (AVIF y JPEG en varios tamaños, sin datos EXIF ni GPS), el logo sin fondo, los iconos y las imágenes para redes | Solo cuando añades o cambias fotos. Tarda unos minutos la primera vez; después solo procesa lo nuevo |
| `npm run build` | Genera la web en `docs/` | Cada vez que cambies un texto, una foto o el diseño |
| `npm run check` | Revisa enlaces rotos, títulos, idiomas, imágenes sin texto alternativo… | Antes de publicar |
| `npm run dev` | Genera la web y la abre en http://localhost:8793/web-/ | Para verla en tu ordenador. Ctrl+C para pararla |

## Dónde está cada cosa

```
config.mjs            Datos generales: dirección de la web, email, teléfono, redes, datos legales
content/textos.mjs    TODOS los textos, en castellano y valenciano
content/fotos.mjs     Lista de fotos (orden, textos alternativos), fotos de portada y logos
content/medidas.json  Medidas de cada foto (lo genera `npm run imagenes`; no lo edites)
src/css/              Diseño: tokens.css (colores, letra, espacios), componentes.css, paginas.css
src/js/site.js        Visor de fotos, formulario y animaciones
public/img/           Imágenes ya preparadas (se suben a GitHub)
originales-marca/     Logos de las entidades y el retrato ya recortado (retrato-sin-fondo.png)
docs/                 La web generada. No la edites a mano: se borra en cada `npm run build`
```

Las fotos originales **no** se suben a GitHub. Están en la carpeta indicada en `config.mjs`
(`ORIGINALES`). Si cambias de ordenador, cambia esa ruta.

## Tareas habituales

### Cambiar un texto
1. Abre `content/textos.mjs` y busca la frase.
2. Cada texto es `t("castellano", "valencià")`: cambia **las dos** versiones.
3. `npm run build` y `npm run dev` para verlo.

Los compromisos (respuesta en 24 h, entrega en 1–4 semanas, zona de trabajo, precio) están
juntos en `COMPROMISOS`, dentro de `textos.mjs`: si cambian, se cambian ahí una sola vez.

### Añadir una foto al portfolio
1. Copia la foto a su carpeta dentro de los originales (por ejemplo `bodas/`).
2. En `content/fotos.mjs`, copia una línea de la sección que toque y cambia los cuatro valores:
   archivo, nombre en la web (minúsculas y guiones, sin tildes), texto alternativo en
   castellano y en valenciano. El texto alternativo describe lo que se ve en la foto.
3. La posición de la línea es la posición en la galería.
4. `npm run imagenes`, `npm run build`, `npm run check`.

### Quitar una foto
Borra su línea en `content/fotos.mjs`. Si estaba en la portada (`PORTADA`), en una tarjeta
(`muestra`) o como ejemplo de un servicio (`ejemplos` en `textos.mjs`), cámbiala también ahí:
`npm run build` avisa si falta alguna.

### Cambiar las fotos de la portada
En `content/fotos.mjs`, `PORTADA.cinta` (las fotos que giran en la cabecera; la primera es la que se ve delante al entrar) y `PORTADA.seleccion`
(las seis de «Una selección»). Sus pies de foto están en `textos.mjs`, en `piesSeleccion`, en el mismo orden.
La frase grande que se ilumina al bajar es `frase` (lo que va entre `<em>` sale en amarillo) y las
tres cifras están en `cifras` (la primera, «+20 entidades», la confirmaste tú). Si cambias una cifra, que sea un dato real.

### Cambiar el retrato (sin fondo)
1. Pon la foto nueva donde quieras y, en un Mac con macOS 14 o posterior:
   `swift scripts/recortar-retrato.swift ruta/de/la/foto.jpg originales-marca/retrato-sin-fondo.png`
   El recorte se hace en tu ordenador; la foto no se envía a ningún servicio.
2. Abre el PNG y comprueba que el recorte está limpio (pelo, manos, bordes).
3. `npm run imagenes` y `npm run build`. Al preparar las imágenes se afina el borde
   (`scripts/afinar-borde.mjs`): quita el halo del fondo que a veces deja el recorte.

### Cambiar los servicios
En `content/textos.mjs`, `SERVICIOS`: nombre, resumen, la foto de su tarjeta en la página
Servicios (`foto`, el nombre de una foto de `fotos.mjs`) y las etiquetas de lo que incluye (`incluye`).

### Cambiar email, teléfono o redes
En `config.mjs`. Si cambias el email, FormSubmit te enviará un correo de activación la primera
vez que alguien use el formulario: hay que confirmarlo para empezar a recibir mensajes.

## El formulario

- Lo gestiona **FormSubmit** (formsubmit.co), sin servidor propio y sin claves en la web.
- Con JavaScript, la web valida los campos, muestra «Enviando…», impide el doble envío y
  solo lleva a la página de gracias cuando FormSubmit confirma que lo ha recibido. Si falla,
  lo dice y el mensaje no se pierde.
- Sin JavaScript, el formulario se envía igualmente y FormSubmit redirige a la página de gracias.
- Los nombres de los campos (`nombre`, `email`, `telefono`, `servicio`, `fecha`, `lugar`,
  `mensaje`) son los mismos que en la web anterior.
- Antispam: un campo oculto trampa (`_honey`). El captcha de FormSubmit está desactivado; si
  empieza a llegar spam, cambia `_captcha` a `true` en `scripts/build.mjs`.

## Efectos de movimiento

- El scroll es el del navegador: ningún efecto lo frena ni lo controla.
- En Portfolio, el muro con todas las fotos se puede arrastrar en cualquier dirección y no se
  acaba. Con la rueda del ratón o el trackpad también se mueve en las dos direcciones
  mientras el puntero está encima; para bajar por la página, el puntero va fuera del muro. Se mueve solo, despacio, y tiene un botón para pararlo. Con el dedo también se
  arrastra en todas direcciones; para bajar por la página se toca fuera del muro (en móvil
  ocupa unos dos tercios de la pantalla para dejar sitio). Las fotos salen de
  `content/fotos.mjs` (todas, mezcladas por categorías).
- La cinta de fotos de la cabecera de Inicio se mueve sola, se puede arrastrar y tiene un botón
  para pararla. Con teclado, la foto enfocada viene al frente.
- Los efectos ligados al scroll (la frase que se ilumina, las fotos que se asientan, los bloques
  de servicios que convergen, las tarjetas de Servicios que se apilan, la línea de «Cómo trabajo»
  que se rellena, las estrellas que giran) son CSS
  (`animation-timeline`). En navegadores que aún no lo admiten, todo se ve directamente en su
  estado final.
- Si el sistema tiene activado «Reducir movimiento», no se aplica ninguno, ni el cursor «Ver»
  ni la foto que sigue al ratón en el portfolio (estos dos solo existen con ratón).

## Qué no lleva esta web (a propósito)

- **Ni cookies, ni estadísticas, ni publicidad**, así que no necesita aviso de cookies.
  Las fuentes (Geist e IBM Plex Mono, licencia OFL) se sirven desde la propia web.
- **Ni `robots.txt`**: en una web dentro de `/web-/` no tiene efecto. Tendrá sentido con dominio propio.

## Probar en tu móvil antes de publicar

1. En el Mac, `npm run dev` (déjalo abierto).
2. Mira la dirección del Mac en tu wifi: Ajustes del Sistema → Wi‑Fi → Detalles (o en la Terminal,
   `ipconfig getifaddr en0`). Será algo como `192.168.0.102`.
3. Con el móvil **en la misma wifi**, abre `http://192.168.0.102:8793/web-/` (con tu número).
   Si macOS pregunta si permites conexiones entrantes a «node», di que sí.
4. Para Safari en el Mac basta con abrir `http://localhost:8793/web-/` en Safari.

## Publicar

Los pasos para subir la web a GitHub Pages, guardar la antigua y comprobar que todo funciona están en
[`PUBLICAR.md`](PUBLICAR.md).

## Pasar a un dominio propio

1. Compra el dominio y, en GitHub → Settings → Pages → Custom domain, escríbelo.
   GitHub te dirá qué registros DNS crear en tu proveedor.
2. En `config.mjs`: `SITE_URL = "https://tudominio.es"` y `BASE_PATH = "/"`.
3. Crea el archivo `public/CNAME` con una sola línea: `tudominio.es`.
4. Opcional: crea `public/robots.txt` con la línea `Sitemap: https://tudominio.es/sitemap.xml`.
5. `npm run build`, `npm run check` y publica.
6. Activa «Enforce HTTPS» en GitHub Pages cuando esté disponible.
7. Comprueba que la dirección antigua (`…github.io/web-/`) lleva al dominio nuevo. Según la
   documentación de GitHub debería hacerlo sola, pero hay que verificarlo después del cambio.
8. En Google Search Console, da de alta el dominio nuevo y envía su `sitemap.xml`.

## Pendiente

- **Textos legales:** son orientativos. Conviene que los revise un profesional.
