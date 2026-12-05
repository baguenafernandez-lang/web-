# Cómo publicar la web nueva

La web antigua se publica desde la raíz de la rama `main` del repositorio
`baguenafernandez-lang/web-`. La nueva se genera en la carpeta `docs/`. Publicarla consiste en:
guardar una copia de la antigua, subir la nueva al repositorio y decirle a GitHub Pages que
publique desde `docs/`. Tardas unos 15 minutos. La web está caída uno o dos minutos, entre el
paso 3 y el 4.

Las direcciones no cambian: sigue siendo `https://baguenafernandez-lang.github.io/web-/`. Las páginas
antiguas (`fotografo-deportivo-valencia.html`, `contacto.html`, `gracias.html`…) llevan a sus
equivalentes nuevas, así que los enlaces que ya circulan y lo que tiene Google siguen funcionando.

## Antes de empezar

1. En esta carpeta: `npm run build` y después `npm run check`. Tiene que decir «✓ Sin problemas».
2. La carpeta `originales-marca/` (retrato recortado y logos en buena calidad) **no** se sube: está en
   `.gitignore` porque el repositorio es público. Guárdala tú: la necesitas para `npm run imagenes`.
3. `config.mjs` lleva la ruta de tus fotos originales en tu Mac (`ORIGINALES`). Solo se ve el
   nombre de la carpeta, no las fotos. Si no quieres que se vea, cámbiala antes de subir y vuelve
   a ponerla cuando la necesites.

## Paso a paso (Terminal)

Sustituye `RUTA_WEB_NUEVA` por la carpeta donde está esta web (la que contiene este archivo).

1. **Descarga el repositorio** en una carpeta nueva:
   ```bash
   git clone https://github.com/baguenafernandez-lang/web-.git ~/web-publicar
   ```
   ```bash
   cd ~/web-publicar
   ```

2. **Guarda la web antigua** en una rama aparte, por si hay que volver atrás:
   ```bash
   git switch -c web-antigua && git push -u origin web-antigua && git switch main
   ```

3. **Sustituye el contenido por la web nueva** y súbela. El primer comando deja la carpeta igual
   que la web nueva: borra lo antiguo (menos el historial, `.git`) y copia lo nuevo.
   ```bash
   rsync -a --delete --exclude .git --exclude node_modules --exclude .cache --exclude .DS_Store "RUTA_WEB_NUEVA/" ./
   ```
   ```bash
   git add -A && git commit -m "Web nueva" && git push
   ```

4. **Cambia la carpeta que publica GitHub Pages**: en GitHub, el repositorio → Settings → Pages →
   *Build and deployment* → Source: *Deploy from a branch* → Branch: `main`, carpeta `/docs` → Save.

5. Espera uno o dos minutos. En la pestaña *Actions* del repositorio verás la publicación en marcha;
   cuando tenga el círculo verde, ya está.

Si usas GitHub Desktop en lugar de la Terminal: el paso 2 es *Branch → New branch* (`web-antigua`,
*Publish branch*); el paso 3 es borrar los archivos de la carpeta del repositorio (menos la carpeta
oculta `.git`), copiar los de la web nueva sin `node_modules` ni `.cache`, y *Commit* + *Push*.

## Comprobar la web publicada

- [ ] Se abre `https://baguenafernandez-lang.github.io/web-/` y `…/web-/va/`.
- [ ] Las direcciones antiguas llevan a las nuevas: `…/web-/fotografo-deportivo-valencia.html`,
      `…/web-/va/contacte.html`, `…/web-/gracias.html`.
- [ ] Una dirección inventada (`…/web-/no-existe`) muestra la página de error en los dos idiomas.
- [ ] **Formulario**: envía una consulta de prueba desde Contacto. Tiene que llegarte al correo y
      llevarte a la página de gracias. Hazlo también desde `…/web-/va/contacte/`.
- [ ] `…/web-/contacto/?servicio=boda` deja elegida «Boda».
- [ ] En tu móvil: la cinta de la portada, el muro del Portfolio (arrastrar en todas direcciones),
      el visor de fotos (deslizar para pasar y hacia abajo para cerrar), el menú y WhatsApp.
- [ ] En un iPhone o en Safari, al menos la portada y el Portfolio.
- [ ] Opcional: en https://pagespeed.web.dev pega la dirección de la portada y la del Portfolio.
      Los objetivos son LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1.

## Después

- **Google Search Console** (si la usas): en la propiedad de la web, *Sitemaps* → envía
  `https://baguenafernandez-lang.github.io/web-/sitemap.xml`.
- **Volver atrás**, si algo sale mal: Settings → Pages → Branch `web-antigua`, carpeta `/ (root)`
  → Save. En un par de minutos vuelve la web antigua, sin perder nada de la nueva.
- **Cambios futuros**: editas aquí, `npm run build`, `npm run check` y repites el paso 3 dentro de
  `~/web-publicar` (el `rsync` y el `git add/commit/push`).
