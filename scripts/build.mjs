// =============================================================================
// Genera la web completa en docs/ (la carpeta que publica GitHub Pages).
//   npm run build
// No necesita las fotos originales: usa public/img y content/medidas.json.
// Los textos están en content/textos.mjs y las fotos en content/fotos.mjs.
// =============================================================================
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { SITE_URL, BASE_PATH, PERSONA, SAME_AS, FORM, TITULAR, AÑO } from "../config.mjs";
import { SECCIONES, FOTOS, foto, PORTADA, OG, CLIENTES } from "../content/fotos.mjs";
import { RUTAS, REDIRECCIONES, UI, SERVICIOS, COMPROMISOS, PASOS, FORMULARIO, PAGINAS, LEGAL, NO_ENCONTRADA } from "../content/textos.mjs";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SALIDA = path.join(RAIZ, "docs");
const MEDIDAS = JSON.parse(await fs.readFile(path.join(RAIZ, "content", "medidas.json"), "utf8"));
const IDIOMAS = ["es", "va"];
let L = "es"; // idioma de la página que se está generando

// ---------------------------------------------------------------- Utilidades
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tx = (o) => (o && typeof o === "object" && "es" in o ? o[L] : o); // texto en el idioma actual
const sinEtiquetas = (s) => String(s).replace(/<[^>]+>/g, "");
const rellenar = (s, datos) => s.replace(/\{(\w+)\}/g, (m, k) => (k in datos ? datos[k] : m));
const href = (clave, lang = L, ancla = "") => BASE_PATH + RUTAS[clave][lang] + (ancla ? "#" + ancla : "");
const absoluta = (clave, lang = L) => SITE_URL + "/" + RUTAS[clave][lang];
const img = (p) => BASE_PATH + "img/" + p;
const htmlLang = (lang) => (lang === "va" ? "ca-ES-valencia" : "es");
const wa = (texto) => `https://wa.me/${PERSONA.telefonoWa}?text=${encodeURIComponent(texto)}`;
const waServicio = (nombre) => wa(`${tx(UI.whatsappMensaje)} ${nombre.toLowerCase()}.`);
const waGeneral = () => wa(tx(UI.whatsappMensajeGeneral));
const total = FOTOS.length;
const contar = (clave) => PAGINAS[clave].secciones.reduce((n, [s]) => n + SECCIONES[s].length, 0);

const ICONOS = {
  whatsapp: await fs.readFile(path.join(RAIZ, "src/icons/whatsapp.svg"), "utf8").then((s) =>
    s.replace(/<svg[^>]*>/, '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">')),
  cerrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  izq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg>',
  der: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
};

// ---------------------------------------------------------------- Imágenes
function fuentes(slug, carpeta = "fotos", m = MEDIDAS.fotos[slug]) {
  if (!m) throw new Error(`Faltan las medidas de «${slug}»: ejecuta npm run imagenes`);
  const ext = m.jpg ? "jpg" : "webp"; // el retrato sin fondo necesita transparencia: webp
  const anchos = m[ext];
  return {
    m,
    avif: m.avif.map((a) => `${img(`${carpeta}/${slug}-${a}.avif`)} ${a}w`).join(", "),
    jpg: anchos.map((a) => `${img(`${carpeta}/${slug}-${a}.${ext}`)} ${a}w`).join(", "),
    src: img(`${carpeta}/${slug}-${anchos[0]}.${ext}`),
    grande: img(`${carpeta}/${slug}-${anchos.at(-1)}.${ext}`),
  };
}
function picture(slug, { sizes, alt, eager = false, carpeta = "fotos", medidas } = {}) {
  const f = fuentes(slug, carpeta, medidas);
  const altTxt = alt ?? foto(slug).alt[L];
  // eager: true = prioridad alta (la foto más importante); "normal" = sin carga diferida; false = diferida
  const carga = eager === "normal" ? 'decoding="async"' : eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `<picture><source type="image/avif" srcset="${f.avif}" sizes="${sizes}"><img src="${f.src}" srcset="${f.jpg}" sizes="${sizes}" width="${f.m.w}" height="${f.m.h}" alt="${esc(altTxt)}" ${carga}></picture>`;
}
// Galería en filas justificadas; cada foto abre el visor (sin JS, la foto grande)
function galeria(slugs, { sizes = "(max-width: 40em) 60vw, (max-width: 80em) 34vw, 440px", visor = true, alt } = {}) {
  return `<ul class="gallery" role="list">${slugs.map((s) => {
    const f = fuentes(s);
    const ar = (f.m.w / f.m.h).toFixed(4);
    const pic = picture(s, { sizes, alt });
    if (!visor) return `<li style="--ar:${ar}">${pic}</li>`;
    return `<li style="--ar:${ar}" class="reveal"><a href="${f.grande}" data-visor data-avif="${f.avif}" data-w="${f.m.w}" data-h="${f.m.h}"><span class="vh">${tx(UI.ampliar)}: </span>${pic}</a></li>`;
  }).join("")}</ul>`;
}
const VISOR = () => `
<dialog class="visor" aria-label="${tx(UI.visor)}" data-de="${tx(UI.deTotal)}">
  <div class="visor-fondo" aria-hidden="true"></div>
  <div class="visor-bar"><span class="visor-count"></span><button type="button" class="visor-close" aria-label="${tx(UI.cerrar)}">${ICONOS.cerrar}</button></div>
  <div class="visor-stage"></div>
  <p class="visor-cap" aria-live="polite"></p>
  <button type="button" class="visor-prev" aria-label="${tx(UI.anterior)}">${ICONOS.izq}</button>
  <button type="button" class="visor-next" aria-label="${tx(UI.siguiente)}">${ICONOS.der}</button>
</dialog>`;

// ---------------------------------------------------------------- Datos estructurados
const persona = () => ({
  "@type": "Person",
  "@id": SITE_URL + "/#persona",
  name: PERSONA.nombre,
  jobTitle: L === "es" ? "Fotógrafo" : "Fotògraf",
  url: SITE_URL + "/",
  image: SITE_URL + "/img/retrato/alvaro-baguena-fondo.jpg",
  email: "mailto:" + PERSONA.email,
  telephone: PERSONA.telefono.replace(/\s/g, ""),
  address: { "@type": "PostalAddress", addressLocality: "València", addressCountry: "ES" },
  sameAs: SAME_AS,
});
const migasLd = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([nombre, clave], i) => ({ "@type": "ListItem", position: i + 1, name: nombre, item: absoluta(clave) })),
});
const servicioLd = (clave, nombre, descripcion) => ({
  "@type": "Service",
  name: nombre,
  serviceType: nombre,
  description: descripcion,
  url: absoluta(clave),
  provider: { "@type": "Person", "@id": SITE_URL + "/#persona", name: PERSONA.nombre, url: SITE_URL + "/" },
  areaServed: { "@type": "City", name: "València" },
});

// ---------------------------------------------------------------- Plantilla
let ASSETS = {}; // rutas con huella de contenido para la caché

function cabecera(clave) {
  const seccion = clave?.startsWith("p-") ? "portfolio" : clave?.startsWith("s-") ? "servicios" : clave === "gracias" ? "contacto" : clave;
  const actual = (k) => (k === clave ? ' aria-current="page"' : k === seccion ? ' aria-current="true"' : "");
  const items = [["portfolio", UI.portfolio], ["servicios", UI.servicios], ["sobre-mi", UI.sobreMi]];
  const li = items.map(([k, t]) => `<li><a href="${href(k)}"${actual(k)}>${tx(t)}</a></li>`).join("");
  const otro = L === "es" ? "va" : "es";
  const destinoIdioma = clave && RUTAS[clave] ? href(clave, otro) : href("inicio", otro);
  const idioma = `<a class="lang" href="${destinoIdioma}" hreflang="${otro === "va" ? "ca" : "es"}" lang="${htmlLang(otro)}"><span aria-hidden="true">${tx(UI.otroIdiomaCorto)}</span><span class="vh">${tx(UI.otroIdioma)}</span></a>`;
  return `<a class="skip" href="#main">${tx(UI.saltar)}</a>
<header class="site-header">
  <div class="wrap header-bar">
    <a class="brand" href="${href("inicio")}"${clave === "inicio" ? ' aria-current="page"' : ""}><img src="${img("marca/logo.png")}" alt="" width="30" height="35">Álvaro Bàguena<span class="vh">, ${tx(UI.inicio).toLowerCase()}</span></a>
    <nav class="nav" aria-label="${tx(UI.navPrincipal)}">
      <ul>${li}</ul>
      <a class="btn btn-sm" href="${href("contacto")}"${actual("contacto")}>${tx(UI.contacto)}</a>
      ${idioma}
    </nav>
  </div>
  <nav class="nav-mobile" aria-label="${tx(UI.navPrincipal)}"><div class="wrap"><ul>${li}<li><a href="${href("contacto")}"${actual("contacto")}>${tx(UI.contacto)}</a></li></ul></div></nav>
</header>`;
}

function pie(clave) {
  const otro = L === "es" ? "va" : "es";
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div><p class="caption">Álvaro Bàguena</p><p>${tx(UI.pieFrase)}</p></div>
      <div><p class="caption">${tx(UI.pieServicios)}</p><ul>${SERVICIOS.map((s) => `<li><a href="${href(s.id)}">${tx(s.nombre)}</a></li>`).join("")}</ul></div>
      <div><p class="caption">${tx(UI.pieContacto)}</p><ul>
        <li><a href="mailto:${PERSONA.email}">${PERSONA.email}</a></li>
        <li><a href="${waGeneral()}">WhatsApp · ${PERSONA.telefono}</a></li>
        <li><a href="tel:${PERSONA.telefono.replace(/\s/g, "")}">${PERSONA.telefono}</a></li>
      </ul></div>
      <div><p class="caption">${tx(UI.piePerfiles)}</p><ul>
        <li><a href="${PERSONA.instagram}" rel="me">Instagram</a></li>
        <li><a href="${PERSONA.behance}" rel="me">Behance</a></li>
        <li><a href="${PERSONA.linkedin}" rel="me">LinkedIn</a></li>
      </ul></div>
    </div>
    <div class="footer-bottom"><p>© ${AÑO} Álvaro Bàguena</p><p><a href="${href("aviso-legal")}">${tx(UI.avisoLegal)}</a> · <a href="${href("privacidad")}">${tx(UI.privacidad)}</a> · <a href="${clave && RUTAS[clave] ? href(clave, otro) : href("inicio", otro)}" hreflang="${otro === "va" ? "ca" : "es"}" lang="${htmlLang(otro)}">${tx(UI.otroIdioma)}</a></p></div>
  </div>
</footer>`;
}

function pagina({ clave, titulo, descripcion, cuerpo, og = "general", ld = [], noindex = false, visor = false, fab = true, alternativas = true }) {
  const canonical = clave ? absoluta(clave) : null;
  const ogFoto = `${SITE_URL}/img/og/${OG[og]}.jpg`;
  const alt = alternativas && clave
    ? IDIOMAS.map((l) => `<link rel="alternate" hreflang="${l === "va" ? "ca" : "es"}" href="${absoluta(clave, l)}">`).join("\n") +
      `\n<link rel="alternate" hreflang="x-default" href="${absoluta(clave, "es")}">`
    : "";
  const json = ld.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ld })}</script>` : "";
  return `<!doctype html>
<html lang="${htmlLang(L)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
${noindex ? '<meta name="robots" content="noindex">' : ""}
${canonical ? `<link rel="canonical" href="${canonical}">` : ""}
${alt}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Álvaro Bàguena">
<meta property="og:locale" content="${L === "es" ? "es_ES" : "ca_ES"}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ""}
<meta property="og:image" content="${ogFoto}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#16223A">
<link rel="icon" href="${img("marca/favicon-32.png")}" type="image/png" sizes="32x32">
<link rel="icon" href="${img("marca/icono-192.png")}" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="${img("marca/apple-touch-icon.png")}">
<link rel="preload" href="${ASSETS.fuente}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ASSETS.css}">
<script>document.documentElement.classList.add("js")</script>
<script src="${ASSETS.js}" defer></script>
${json}
</head>
<body${fab ? ' class="has-fab"' : ""} data-ver="${tx(UI.ver)}">
${cabecera(clave)}
<main id="main" tabindex="-1">
${cuerpo}
</main>
${pie(clave)}
${fab ? `<a class="fab" href="${waGeneral()}" aria-label="${tx(UI.whatsappFlotante)}">${ICONOS.whatsapp}</a>` : ""}
${visor ? VISOR() : ""}
</body>
</html>
`;
}

const migas = (items) => `<nav class="crumbs small" aria-label="${tx(UI.migas)}"><ol>${items.map(([t, k], i) =>
  i === items.length - 1 ? `<li><span aria-current="page">${t}</span></li>` : `<li><a href="${href(k)}">${t}</a></li>`).join("")}</ol></nav>`;

const logos = () => `<ul class="logos" role="list">${CLIENTES.map(([slug, nombre]) => {
  const m = MEDIDAS.clientes[slug];
  const alto = m.h / m.w > 0.6;
  return `<li${alto ? ' class="alto"' : ""}><img src="${img(`clientes/${slug}.png`)}" alt="${esc(nombre)}" width="${m.w}" height="${m.h}" loading="lazy"></li>`;
}).join("")}</ul>`;

// Etiqueta de sección con cruces «+» y una línea fina (aire de retícula)
const regla = (texto) => `<p class="regla caption" aria-hidden="true"><span><span class="plus">+</span>${texto}</span><span class="plus">+</span></p>`;
// Parte una frase en palabras para iluminarlas una a una al bajar (solo CSS, scroll nativo).
// <em> marca las palabras que acaban en amarillo.
function porPalabras(html) {
  const lista = [];
  let em = false;
  for (const trozo of html.split(/(<\/?em>)/)) {
    if (trozo === "<em>") { em = true; continue; }
    if (trozo === "</em>") { em = false; continue; }
    for (const w of trozo.split(/\s+/).filter(Boolean)) {
      // La puntuación suelta («.» tras </em>) se pega a la palabra anterior
      if (/^[.,;:!?…]+$/.test(w) && lista.length) lista.at(-1)[2] = w;
      else lista.push([w, em, ""]);
    }
  }
  const n = lista.length;
  return lista.map(([w, e, p], i) => {
    const a = (12 + (i / n) * 34).toFixed(1), b = (Number(a) + 8).toFixed(1);
    return `<span class="w${e ? " w-em" : ""}" style="--a:${a}%;--b:${b}%">${w}${p}</span>`;
  }).join(" ");
}
// Servicios en bloques de color (Inicio usa h3 bajo su h2; la página Servicios, h2)
const bloquesServicios = (nivel) => `<div class="tiles">${SERVICIOS.map((s, i) => `<article class="tile ${["tile-amarillo", "tile-crema", "tile-azul"][i]}">
      <span class="tile-n" aria-hidden="true">0${i + 1}</span>
      <${nivel} class="tile-t"><a href="${href(s.id)}">${tx(s.nombre)}</a></${nivel}>
      <p>${tx(s.resumen)}</p>
      <span class="tile-flecha" aria-hidden="true">→</span>
    </article>`).join("")}</div>`;
// Retrato sin fondo delante de dos estrellas del logo (se mueven con el ratón y giran al tocarlas)
const estrella = (n) => `<span class="estrella-capa e${n}" data-estrella><img class="estrella" src="${img("marca/estrella.webp")}" alt="" width="${MEDIDAS.logo.estrella.w}" height="${MEDIDAS.logo.estrella.h}" loading="lazy" decoding="async"></span>`;
const retratoEstrella = (sizes, eager = false) => `<figure class="retrato">
  ${estrella(1)}${estrella(2)}
  ${picture("alvaro-baguena", { carpeta: "retrato", medidas: MEDIDAS.retrato, sizes, alt: tx(PAGINAS["sobre-mi"].retratoAlt), eager })}
</figure>`;

const botonPresupuesto = (clave, extra = "") => `<a class="btn${extra}" href="${href("contacto")}?servicio=${clave}">${tx(UI.pedirPresupuesto)}</a>`;
const ctaFinal = (titulo, texto, servicio = null) => `
<section class="section"><div class="wrap cta-block">
  ${regla(L === "es" ? "Contacto" : "Contacte")}
  <h2 class="mega">${titulo}</h2>
  <p class="lead">${texto}</p>
  <p class="actions">${servicio ? botonPresupuesto(servicio) : `<a class="btn" href="${href("contacto")}">${tx(PAGINAS.inicio.ctaBoton)}</a>`}<a class="btn btn-secondary" href="${waGeneral()}">${ICONOS.whatsapp} WhatsApp</a></p>
</div></section>`;

// ---------------------------------------------------------------- Páginas
function inicio() {
  const P = PAGINAS.inicio;
  const [linea1, linea2] = tx(P.h1).split(/,\s*/);
  // Selección por parejas: en cada fila las dos fotos tienen la misma altura y llenan el ancho (sin huecos ni recortes)
  const fotoSel = (slug, i) => {
    const [cap, cat, seccion] = P.piesSeleccion[i];
    const ancla = seccion ? tx(PAGINAS["p-deporte"].secciones.find((x) => x[0] === seccion)[3]) : "";
    const m = MEDIDAS.fotos[slug];
    return `<figure class="photo reveal" style="--ar:${(m.w / m.h).toFixed(4)}"><a class="photo-link" href="${href(cat, L, ancla)}"><span class="marco">${picture(slug, { sizes: "(max-width: 40em) 92vw, 60vw" })}</span><span class="caption"><span class="plus" aria-hidden="true">+</span>${tx(cap)}</span></a></figure>`;
  };
  const seleccion = [0, 2, 4].map((i) => `<div class="sel-fila">${fotoSel(PORTADA.seleccion[i], i)}${fotoSel(PORTADA.seleccion[i + 1], i + 1)}</div>`).join("\n");
  // Galería infinita de portada: cada foto abre el visor; sin JS es una tira con scroll lateral
  const cinta = PORTADA.cinta.map((slug, i) => {
    const f = fuentes(slug);
    const ar = Math.min(1.5, Math.max(0.66, f.m.w / f.m.h)).toFixed(4);
    const pic = picture(slug, { sizes: "(max-width: 48em) 46vw, 26vw", eager: i === 0 ? true : i < 8 ? "normal" : false });
    return `<li class="reel-item" style="--ar:${ar}"><a href="${f.grande}" data-visor data-avif="${f.avif}" data-w="${f.m.w}" data-h="${f.m.h}"><span class="vh">${tx(UI.ampliar)}: </span>${pic}</a></li>`;
  }).join("");
  const cifras = P.cifras.map(([n, t]) =>
    `<li class="reveal"><strong class="cifra">${rellenar(n, { clientes: CLIENTES.length })}</strong><span>${tx(t)}</span></li>`).join("");
  const cuerpo = `
<section class="hero hero-reel">
  <div class="wrap hero-head">
    <p class="regla caption"><span><span class="plus" aria-hidden="true">+</span>${tx(P.etiqueta)}</span><span class="plus" aria-hidden="true">+</span></p>
    <h1 class="display hero-title"><span class="linea"><span>${esc(linea1)},</span></span> <span class="linea"><span>${esc(linea2)}</span></span></h1>
    <div class="hero-sub">
      <p class="lead">${tx(P.entradilla)}</p>
      <div><p class="actions"><a class="btn" href="${href("portfolio")}">${tx(P.verPortfolio)} <span class="flecha" aria-hidden="true">→</span></a><a class="btn btn-secondary" href="${href("contacto")}">${tx(P.contactar)}</a></p>
      <p class="small" style="margin-top:var(--s-3)">${tx(UI.respuesta)}</p></div>
    </div>
  </div>
  <div class="reel" data-reel role="group" aria-label="${tx(UI.fotosDestacadas)}">
    <ul class="reel-lista" role="list">${cinta}</ul>
  </div>
  <button type="button" class="reel-pausa" hidden aria-pressed="false" data-pausar="${tx(UI.pausar)}" data-reanudar="${tx(UI.reanudar)}"><span class="reel-icono" aria-hidden="true"></span><span class="reel-texto">${tx(UI.pausar)}</span></button>
</section>
<section class="section frase-sec">
  <div class="wrap"><p class="frase">${porPalabras(tx(P.frase))}</p></div>
</section>
<section class="wrap" aria-label="${L === "es" ? "En cifras" : "En xifres"}">
  <ul class="cifras" role="list">${cifras}</ul>
</section>
<section class="section" aria-labelledby="sel">
  <div class="wrap">
    ${regla(tx(P.reglaSeleccion))}
    <h2 class="mega" id="sel">${tx(P.seleccion)}</h2>
    <div class="selection">${seleccion}</div>
    <p><a class="btn btn-secondary" href="${href("portfolio")}">${rellenar(tx(P.verTodo), { n: total })} <span class="flecha" aria-hidden="true">→</span></a></p>
  </div>
</section>
<section class="section" aria-labelledby="serv">
  <div class="wrap">
    ${regla(tx(P.reglaServicios))}
    <h2 class="mega" id="serv">${tx(P.queContratar)}</h2>
    ${bloquesServicios("h3")}
    <p class="small" style="margin-top:var(--s-5)">${tx(COMPROMISOS.zona)}</p>
  </div>
</section>
<section class="section" aria-labelledby="sobre">
  <div class="wrap">
    ${regla(tx(P.reglaSobre))}
    <div class="about-short">
      ${retratoEstrella("(max-width: 48em) 40vw, 12rem")}
      <div class="stack"><h2 class="mega" id="sobre">${tx(P.sobreTitulo)}</h2><p class="lead">${tx(P.sobreTexto)}</p><p><a class="btn btn-secondary" href="${href("sobre-mi")}">${tx(P.sobreEnlace)} <span class="flecha" aria-hidden="true">→</span></a></p></div>
    </div>
  </div>
</section>
<section class="section" style="padding-top:0" aria-labelledby="clientes">
  <div class="wrap"><h2 class="caption" id="clientes" style="margin:0 0 var(--s-5)">${tx(UI.heTrabajadoCon)}</h2>${logos()}</div>
</section>
${ctaFinal(tx(P.ctaTitulo), tx(P.ctaTexto))}`;
  return pagina({ clave: "inicio", titulo: tx(P.titulo), descripcion: tx(P.descripcion), cuerpo, og: P.og, ld: [persona()], visor: true });
}

const CATEGORIAS = ["p-deporte", "p-bodas", "p-conciertos", "p-fallas"];

function portfolio() {
  const P = PAGINAS.portfolio;
  const filas = CATEGORIAS.map((k, i) => {
    const C = PAGINAS[k];
    return `<li class="prow" data-i="${i}">
  <span class="prow-n" aria-hidden="true">0${i + 1}</span>
  <h2 class="prow-t"><a href="${href(k)}">${tx(C.h1)}</a></h2>
  <span class="prow-c">${contar(k)} ${tx(UI.fotos)}</span>
  <p class="prow-d">${tx(C.tarjeta)}</p>
  <div class="prow-strip">${galeria(C.muestra, { visor: false, alt: "", sizes: "(max-width: 48em) 30vw, 200px" })}</div>
</li>`;
  }).join("\n");
  // Una foto por categoría que sigue al ratón al pasar por la fila (solo ratón; decorativa)
  const previa = `<div class="previa" aria-hidden="true">${CATEGORIAS.map((k, i) =>
    `<div class="previa-foto" data-i="${i}">${picture(PAGINAS[k].muestra[0], { sizes: "24rem", alt: "" })}</div>`).join("")}</div>`;
  // Galería sin paredes: todas las fotos, mezclando categorías (una de cada por turnos)
  const categoriaDe = {};
  for (const k of CATEGORIAS) for (const [sec] of PAGINAS[k].secciones) categoriaDe[sec] = tx(PAGINAS[k].h1);
  const porSeccion = Object.keys(SECCIONES).map((sec) => FOTOS.filter((f) => f.seccion === sec));
  const mezcla = [];
  for (let i = 0; mezcla.length < FOTOS.length; i++) for (const lista of porSeccion) if (lista[i]) mezcla.push(lista[i]);
  const muro = mezcla.map((f, i) => {
    const d = fuentes(f.slug);
    const ar = Math.min(1.5, Math.max(0.66, d.m.w / d.m.h)).toFixed(4);
    const pic = picture(f.slug, { sizes: "(max-width: 48em) 42vw, 18vw", eager: i < 14 ? "normal" : false });
    return `<li class="muro-item" style="--ar:${ar}"><a href="${d.grande}" data-visor data-avif="${d.avif}" data-w="${d.m.w}" data-h="${d.m.h}"><span class="vh">${tx(UI.ampliar)}: </span>${pic}<span class="muro-cap" aria-hidden="true">${categoriaDe[f.seccion] || ""}</span></a></li>`;
  }).join("");
  const cuerpo = `
<div class="wrap">
  <header class="page-head">${migas([[tx(UI.inicio), "inicio"], [tx(P.h1), "portfolio"]])}<h1 class="h1">${tx(P.h1)}</h1><p class="lead">${tx(P.entradilla)}</p></header>
</div>
<section class="muro" aria-labelledby="muro-t">
  <h2 class="vh" id="muro-t">${tx(UI.muroTitulo)}</h2>
  <a class="btn btn-sm saltar-muro" href="#categorias">${tx(UI.saltarMuro)}</a>
  <div class="muro-vista" data-muro role="group" aria-label="${tx(UI.muroTitulo)}">
    <ul class="muro-lista" role="list">${muro}</ul>
  </div>
  <div class="wrap muro-pie"><p class="caption muro-ayuda">${tx(UI.muroAyuda)}</p><button type="button" class="reel-pausa muro-pausa" hidden aria-pressed="false" data-pausar="${tx(UI.pausar)}" data-reanudar="${tx(UI.reanudar)}"><span class="reel-icono" aria-hidden="true"></span><span class="reel-texto">${tx(UI.pausar)}</span></button></div>
</section>
<div class="wrap">
  <ol class="prows" id="categorias" tabindex="-1" role="list">${filas}</ol>
  <p class="cta-row" style="margin-top:var(--s-8)"><span>${tx(P.serviciosTexto)}</span><a class="btn btn-secondary" href="${href("servicios")}">${tx(UI.servicios)}</a></p>
</div>
${previa}`;
  return pagina({ clave: "portfolio", titulo: tx(P.titulo), descripcion: tx(P.descripcion), cuerpo, og: P.og, visor: true, ld: [migasLd([[tx(UI.inicio), "inicio"], [tx(P.h1), "portfolio"]])] });
}

function categoria(k) {
  const C = PAGINAS[k];
  const i = CATEGORIAS.indexOf(k);
  const sig = CATEGORIAS[(i + 1) % CATEGORIAS.length];
  const varias = C.secciones.length > 1;
  const chips = varias ? `<ul class="chips" style="margin-top:var(--s-5)">${C.secciones.map(([s, nombre, , ancla]) =>
    `<li><a href="#${tx(ancla)}">${tx(nombre)} <span class="count">${SECCIONES[s].length}</span></a></li>`).join("")}</ul>` : "";
  const secciones = C.secciones.map(([s, nombre, sub, ancla]) => varias
    ? `<section class="cat-section" id="${tx(ancla)}" aria-labelledby="h-${s}"><h2 class="h2" id="h-${s}">${tx(nombre)}</h2><p class="caption">${tx(sub)}</p>${galeria(SECCIONES[s].map((f) => f[1]))}</section>`
    : `<div class="gallery-wrap">${galeria(SECCIONES[s].map((f) => f[1]))}</div>`).join("\n");
  const anclaServicio = C.servicioAncla ? tx(C.servicioAncla) : "";
  const cuerpo = `
<div class="wrap">
  <header class="page-head">
    ${migas([[tx(UI.inicio), "inicio"], [tx(UI.portfolio), "portfolio"], [tx(C.h1), k]])}
    <h1 class="h1">${tx(C.h1)}</h1>
    <p class="lead">${tx(C.entradilla)}</p>
    ${chips}
  </header>
  ${secciones}
  <section class="section" style="padding-bottom:0">
    <div class="cta-row">
      <div><h2 class="h2">${tx(C.cta)}</h2><p class="small">${tx(C.ctaTexto)}</p></div>
      <p class="actions" style="margin:0"><a class="btn btn-secondary" href="${href(C.servicio, L, anclaServicio)}">${tx(UI.verServicio)}</a>${botonPresupuesto(C.formulario)}</p>
    </div>
  </section>
  <nav class="cat-nav" aria-label="${tx(UI.portfolio)}"><a class="link" href="${href("portfolio")}">← ${tx(UI.volverPortfolio)}</a><a class="link link-arrow" href="${href(sig)}">${tx(UI.siguienteCategoria)}: ${tx(PAGINAS[sig].h1)}</a></nav>
</div>`;
  const ld = [migasLd([[tx(UI.inicio), "inicio"], [tx(UI.portfolio), "portfolio"], [tx(C.h1), k]])];
  return pagina({ clave: k, titulo: tx(C.titulo), descripcion: tx(C.descripcion), cuerpo, og: C.og, ld, visor: true });
}

const plazos = () => `<div class="facts" style="margin-top:var(--s-7)">
  <div><h2 class="h3">${tx(PAGINAS.servicios.zonaTitulo)}</h2><p>${tx(COMPROMISOS.zona)}</p></div>
  <div><h2 class="h3">${L === "es" ? "Entrega" : "Lliurament"}</h2><p>${tx(COMPROMISOS.entrega)}</p></div>
  <div><h2 class="h3">${tx(PAGINAS.servicios.precioTitulo)}</h2><p>${tx(COMPROMISOS.precio)}</p></div>
</div>`;

// Pictogramas de línea (24×24, trazo 1.75): decorativos, el texto al lado ya lo dice todo
const PICTO = Object.fromEntries(Object.entries({
  mensaje: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z"/><path d="M8 8.5h8M8 11.5h5"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  camara: '<path d="M3.5 8.5A2 2 0 0 1 5.5 6.5h2l1.5-2.5h6l1.5 2.5h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.75"/>',
  entrega: '<path d="M12 3.5v11"/><path d="m7.5 10 4.5 4.5 4.5-4.5"/><path d="M4.5 15.5v2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2"/>',
  lugar: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.5"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="m9 14.5 2 2 4-4"/>',
  precio: '<path d="M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2a1.5 1.5 0 0 1 1.06.44l7.3 7.3a1.5 1.5 0 0 1 0 2.12l-7.2 7.2a1.5 1.5 0 0 1-2.12 0l-7.3-7.3a1.5 1.5 0 0 1-.44-1.06z"/><circle cx="8.5" cy="8.5" r="1.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
}).map(([k, d]) => [k, `<svg class="picto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`]));

function servicios() {
  const P = PAGINAS.servicios;
  const colores = ["tile-amarillo", "tile-crema", "tile-azul"];
  const tarjetas = SERVICIOS.map((s, i) => `
    <article class="svc ${colores[i]}">
      <div class="svc-texto">
        <span class="svc-n" aria-hidden="true">0${i + 1} <span>/ 0${SERVICIOS.length}</span></span>
        <h2 class="svc-t"><a href="${href(s.id)}">${tx(s.nombre)}</a></h2>
        <p class="svc-res">${tx(s.resumen)}</p>
        <ul class="svc-chips" role="list">${s.incluye.map((c) => `<li>${tx(c)}</li>`).join("")}</ul>
        <span class="svc-mas" aria-hidden="true">${tx(s.enlace)} <span class="svc-flecha">→</span></span>
      </div>
      <div class="svc-foto"${s.encuadre ? ` style="--encuadre:${s.encuadre}"` : ""}>${picture(s.foto, { sizes: "(max-width: 52em) 92vw, 46vw", alt: "", eager: i === 0 ? "normal" : false })}</div>
    </article>`).join("");
  const iconosPaso = ["mensaje", "reloj", "camara", "entrega"];
  const condiciones = [
    ["lugar", P.zonaTitulo, COMPROMISOS.zona],
    ["calendario", P.entregaTitulo, COMPROMISOS.entrega],
    ["precio", P.precioTitulo, COMPROMISOS.precio],
  ];
  const cuerpo = `
<div class="wrap">
  <header class="page-head svc-head">
    ${migas([[tx(UI.inicio), "inicio"], [tx(P.h1), "servicios"]])}
    ${regla(tx(P.reglaTres))}
    <h1 class="mega">${tx(P.h1)}</h1>
    <p class="lead">${tx(P.entradilla)}</p>
  </header>
  <div class="svc-pila">${tarjetas}
  </div>

  <section class="section proceso" aria-labelledby="como">
    ${regla(tx(P.reglaProceso))}
    <h2 class="mega" id="como">${tx(P.comoTrabajo)}</h2>
    <ol class="linea-tiempo" role="list">${PASOS.map(([t, d], i) => `
      <li style="--i:${i}"><span class="lt-icono">${PICTO[iconosPaso[i]]}</span><span class="lt-n" aria-hidden="true">0${i + 1}</span><h3 class="h3">${tx(t)}</h3><p>${tx(d)}</p></li>`).join("")}
    </ol>
  </section>

  <section class="condiciones" aria-labelledby="condiciones">
    ${regla(tx(P.reglaCondiciones))}
    <h2 class="vh" id="condiciones">${tx(P.reglaCondiciones)}</h2>
    <ul class="cond-lista" role="list">${condiciones.map(([ic, t, d]) => `
      <li><span class="cond-icono">${PICTO[ic]}</span><h3 class="h3">${tx(t)}</h3><p>${tx(d)}</p></li>`).join("")}
    </ul>
  </section>

  <section class="section necesito tile-crema" aria-labelledby="necesito">
    <div class="necesito-intro">
      <h2 class="h2" id="necesito">${tx(P.necesitoTitulo)}</h2>
      <p>${tx(P.necesitoTexto)}</p>
      <p class="actions"><a class="btn btn-oscuro" href="${href("contacto")}">${tx(UI.pedirPresupuesto)}</a><a class="btn btn-borde" href="${waGeneral()}">${ICONOS.whatsapp} WhatsApp</a></p>
    </div>
    <ul class="necesito-lista" role="list">${P.necesito.map((n, i) => `<li style="--i:${i}"><span class="nl-check">${PICTO.check}</span>${tx(n)}</li>`).join("")}</ul>
  </section>
</div>
${ctaFinal(tx(PAGINAS.inicio.ctaTitulo), tx(PAGINAS.inicio.ctaTexto))}`;
  return pagina({ clave: "servicios", titulo: tx(P.titulo), descripcion: tx(P.descripcion), cuerpo, og: P.og, ld: [migasLd([[tx(UI.inicio), "inicio"], [tx(P.h1), "servicios"]])] });
}

function servicio(k) {
  const S = PAGINAS[k];
  const nombre = tx(SERVICIOS.find((s) => s.id === k).nombre);
  const nombrePortfolio = (p) => tx(PAGINAS[p].h1).toLowerCase();
  let contenido;
  if (S.secciones) {
    contenido = S.secciones.map((sec) => `
  <section class="service-sub" id="${tx(sec.id)}" aria-labelledby="h-${tx(sec.id)}">
    <h2 class="h2" id="h-${tx(sec.id)}">${tx(sec.titulo)}</h2>
    <p class="prose" style="margin-top:var(--s-3)">${tx(sec.texto)}</p>
    ${galeria(sec.ejemplos)}
    <p class="actions" style="margin-top:var(--s-4)"><a class="link link-arrow" href="${href(sec.portfolio)}">${tx(UI.verGaleria)} (${nombrePortfolio(sec.portfolio)})</a></p>
    <p class="actions">${botonPresupuesto(sec.formulario, " btn-sm")}</p>
  </section>`).join("") + `
  <section class="service-sub" aria-labelledby="otros"><h2 class="h2" id="otros">${tx(S.otrosTitulo)}</h2><p class="prose" style="margin-top:var(--s-3)">${tx(S.otrosTexto)}</p><p class="actions" style="margin-top:var(--s-4)">${botonPresupuesto("evento", " btn-sm")}</p></section>`;
  } else {
    contenido = `
  <div class="blocks">${S.bloques.map(([t, d]) => `<div><h2 class="h3">${tx(t)}</h2><p>${tx(d)}</p></div>`).join("")}</div>
  <section class="examples" aria-label="${L === "es" ? "Ejemplos" : "Exemples"}">
    ${galeria(S.ejemplos)}
    <p><a class="link link-arrow" href="${href(S.portfolio)}">${tx(UI.verGaleria)} (${nombrePortfolio(S.portfolio)})</a></p>
  </section>`;
  }
  const dudas = S.dudas ? `<section class="section" style="padding-bottom:0" aria-labelledby="dudas"><h2 class="h2" id="dudas">${tx(UI.dudas)}</h2><dl class="faq">${S.dudas.map(([q, a]) => `<dt>${tx(q)}</dt><dd>${tx(a)}</dd>`).join("")}</dl></section>` : "";
  const cuerpo = `
<div class="wrap">
  <header class="page-head">
    ${migas([[tx(UI.inicio), "inicio"], [tx(UI.servicios), "servicios"], [nombre, k]])}
    <h1 class="h1">${tx(S.h1)}</h1>
    <p class="lead">${tx(S.entradilla)}</p>
    ${S.formulario ? `<p class="actions" style="margin-top:var(--s-5)">${botonPresupuesto(S.formulario)}<a class="btn btn-secondary" href="${waServicio(nombre)}">${ICONOS.whatsapp} WhatsApp</a></p>` : ""}
  </header>
  ${contenido}
  ${plazos()}
  ${dudas}
</div>
${ctaFinal(tx(S.cta), tx(PAGINAS.inicio.ctaTexto), S.formulario)}`;
  const ld = [
    servicioLd(k, nombre, tx(S.descripcion)),
    migasLd([[tx(UI.inicio), "inicio"], [tx(UI.servicios), "servicios"], [nombre, k]]),
  ];
  return pagina({ clave: k, titulo: tx(S.titulo), descripcion: tx(S.descripcion), cuerpo, og: S.og, ld, visor: true });
}

function sobreMi() {
  const P = PAGINAS["sobre-mi"];
  const cuerpo = `
<div class="wrap">
  <header class="page-head">${migas([[tx(UI.inicio), "inicio"], [tx(P.h1), "sobre-mi"]])}<h1 class="h1">${tx(P.h1)}</h1></header>
  <div class="about">
    ${retratoEstrella("(max-width: 48em) 40vw, 14rem", true)}
    <div class="prose">
      <p class="lead">${tx(P.parrafos[0])}</p>
      ${P.parrafos.slice(1).map((p) => `<p>${tx(p)}</p>`).join("\n      ")}
      <p class="actions" style="margin-top:var(--s-5)"><a class="btn btn-secondary" href="${PERSONA.instagram}" rel="me">${ICONOS.instagram} ${tx(P.instagram)}</a></p>
    </div>
  </div>
  <section class="section" aria-labelledby="clientes"><h2 class="caption" id="clientes" style="margin:0 0 var(--s-4)">${tx(UI.heTrabajadoCon)}</h2>${logos()}</section>
</div>
${ctaFinal(tx(P.cta), tx(PAGINAS.inicio.ctaTexto))}`;
  return pagina({ clave: "sobre-mi", titulo: tx(P.titulo), descripcion: tx(P.descripcion), cuerpo, og: P.og, ld: [persona(), migasLd([[tx(UI.inicio), "inicio"], [tx(P.h1), "sobre-mi"]])] });
}

function formulario() {
  const F = FORMULARIO;
  const E = F.errores;
  const opc = `<option value="">${tx(F.elige)}</option>` + F.opciones.map(([valor, es, va, clave]) =>
    `<option value="${esc(valor)}" data-clave="${clave}">${L === "es" ? es : va}</option>`).join("");
  const opcional = `<span class="opt">(${tx(F.opcional)})</span>`;
  const campo = (id, etiqueta, control, ayuda = "", req = true) =>
    `<div class="field"><label for="${id}">${etiqueta}${req ? "" : " " + opcional}</label>${control}${ayuda ? `<span class="hint" id="${id}-ayuda">${ayuda}</span>` : ""}<p class="error" id="${id}-error" hidden></p></div>`;
  const desc = (id, ayuda) => (ayuda ? ` aria-describedby="${id}-ayuda"` : "");
  const errorEnvio = rellenar(tx(E.envio), { email: PERSONA.email, whatsapp: waGeneral() });
  return `<form action="${FORM.action}" method="POST" data-formulario data-ajax="${FORM.ajax}" data-gracias="${href("gracias")}">
  <input type="hidden" name="_subject" value="${esc(tx(F.asunto))}">
  <input type="hidden" name="_next" value="${absoluta("gracias")}">
  <input type="hidden" name="_template" value="table">
  <input type="hidden" name="_captcha" value="false">
  <input type="hidden" name="idioma" value="${L}">
  <div class="hp" aria-hidden="true"><label for="f-honey">No rellenar</label><input type="text" id="f-honey" name="_honey" tabindex="-1" autocomplete="off"></div>
  <div class="status status-error form-summary" tabindex="-1" hidden><strong>${tx(E.resumen)}</strong><ul></ul></div>
  <div class="form-status"></div>
  <div class="field-row">
    ${campo("f-nombre", tx(F.nombre), `<input id="f-nombre" name="nombre" type="text" autocomplete="name" autocapitalize="words" enterkeyhint="next" required data-validar data-err-vacio="${esc(tx(E.nombre))}">`)}
    ${campo("f-email", tx(F.email), `<input id="f-email" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" inputmode="email" enterkeyhint="next" required aria-describedby="f-email-ayuda" data-validar data-err-vacio="${esc(tx(E.emailVacio))}" data-err-formato="${esc(tx(E.emailMal))}">`, tx(F.emailAyuda))}
  </div>
  <div class="field-row">
    ${campo("f-telefono", tx(F.telefono), `<input id="f-telefono" name="telefono" type="tel" autocomplete="tel" inputmode="tel" enterkeyhint="next">`, "", false)}
    ${campo("f-servicio", tx(F.servicio), `<select id="f-servicio" name="servicio" required data-validar data-err-vacio="${esc(tx(E.servicio))}">${opc}</select>`)}
  </div>
  <div class="field-row">
    ${campo("f-fecha", tx(F.fecha), `<input id="f-fecha" name="fecha" type="date"${desc("f-fecha", 1)}>`, tx(F.fechaAyuda), false)}
    ${campo("f-lugar", tx(F.lugar), `<input id="f-lugar" name="lugar" type="text" autocomplete="address-level2" enterkeyhint="next"${desc("f-lugar", 1)}>`, tx(F.lugarAyuda), false)}
  </div>
  ${campo("f-mensaje", tx(F.mensaje), `<textarea id="f-mensaje" name="mensaje" rows="5" required aria-describedby="f-mensaje-ayuda" data-validar data-err-vacio="${esc(tx(E.mensaje))}"></textarea>`, tx(F.mensajeAyuda))}
  <div class="check"><input id="f-privacidad" name="privacidad" type="checkbox" value="aceptada" required data-validar data-err-vacio="${esc(tx(E.privacidad))}"><label for="f-privacidad">${rellenar(tx(F.privacidad), { privacidad: href("privacidad") })}</label><p class="error" id="f-privacidad-error" hidden></p></div>
  <button class="btn" type="submit" data-texto="${esc(tx(F.enviar))}" data-enviando="${esc(tx(F.enviando))}"><span class="spinner" aria-hidden="true"></span><span class="texto">${tx(F.enviar)}</span></button>
  <p class="small form-note">${tx(F.nota)}</p>
  <p class="vh form-live" role="status" aria-live="polite"></p>
  <template id="tpl-error"><div class="status status-error" role="alert"><strong>${tx(E.envioTitulo)}</strong>${errorEnvio}</div></template>
  <template id="tpl-sin-conexion"><div class="status status-error" role="alert"><strong>${tx(E.envioTitulo)}</strong>${tx(E.sinConexion)}</div></template>
</form>`;
}

function contacto() {
  const P = PAGINAS.contacto;
  const cuerpo = `
<div class="wrap">
  <header class="page-head">${migas([[tx(UI.inicio), "inicio"], [tx(P.h1), "contacto"]])}<h1 class="h1">${tx(P.h1)}</h1><p class="lead">${tx(P.entradilla)}</p></header>
  <div class="contact">
    ${formulario()}
    <aside class="aside-contact" aria-labelledby="otra-via">
      <h2 class="h3" id="otra-via">${tx(P.alternativasTitulo)}</h2>
      <ul>
        <li><a href="${waGeneral()}">${ICONOS.whatsapp} WhatsApp · ${PERSONA.telefono}</a></li>
        <li><a href="mailto:${PERSONA.email}">${ICONOS.mail} ${PERSONA.email}</a></li>
        <li><a href="${PERSONA.instagram}" rel="me">${ICONOS.instagram} Instagram ${PERSONA.instagramUsuario}</a></li>
      </ul>
      <p class="small">${tx(COMPROMISOS.zona)}</p>
    </aside>
  </div>
</div>`;
  return pagina({ clave: "contacto", titulo: tx(P.titulo), descripcion: tx(P.descripcion), cuerpo, og: P.og, fab: false, ld: [migasLd([[tx(UI.inicio), "inicio"], [tx(P.h1), "contacto"]])] });
}

function gracias() {
  const P = PAGINAS.gracias;
  const cuerpo = `
<div class="wrap" style="padding-bottom:var(--s-8)">
  <header class="page-head">${migas([[tx(UI.inicio), "inicio"], [tx(UI.contacto), "contacto"], [tx(P.h1), "gracias"]])}<h1 class="h1">${tx(P.h1)}</h1><p class="lead">${tx(P.texto)}</p></header>
  <p class="actions"><a class="btn" href="${href("portfolio")}">${tx(PAGINAS.inicio.verPortfolio)}</a><a class="btn btn-secondary" href="${waGeneral()}">${ICONOS.whatsapp} WhatsApp</a></p>
</div>`;
  return pagina({ clave: "gracias", titulo: tx(P.titulo), descripcion: tx(P.descripcion), cuerpo, noindex: true, fab: false });
}

function legal(k, texto) {
  const P = PAGINAS[k];
  const datos = { nombre: TITULAR.nombre, nif: TITULAR.nif, domicilio: TITULAR.domicilio, email: TITULAR.email, web: SITE_URL };
  const cuerpo = `
<div class="wrap" style="padding-bottom:var(--s-8)">
  <header class="page-head">${migas([[tx(UI.inicio), "inicio"], [tx(P.h1), k]])}<h1 class="h1">${tx(P.h1)}</h1></header>
  <div class="legal">${rellenar(tx(texto), datos)}</div>
</div>`;
  return pagina({ clave: k, titulo: tx(P.titulo), descripcion: tx(P.descripcion), cuerpo, noindex: true });
}

function noEncontrada() {
  L = "es";
  const bloque = (lang) => {
    L = lang;
    const N = NO_ENCONTRADA[lang];
    return `<section class="lost" lang="${htmlLang(lang)}"><h${lang === "es" ? 1 : 2} class="${lang === "es" ? "h1" : "h2"}">${N.h1}</h${lang === "es" ? 1 : 2}><p class="lead" style="margin-top:var(--s-4)">${N.texto}</p>
  <ul class="lost-links"><li><a class="btn" href="${href("portfolio")}">${tx(UI.portfolio)}</a></li><li><a class="btn btn-secondary" href="${href("inicio")}">${tx(UI.inicio)}</a></li><li><a class="btn btn-secondary" href="${href("contacto")}">${tx(UI.contacto)}</a></li></ul></section>`;
  };
  const cuerpo = `<div class="wrap" style="padding-block:var(--s-7) var(--s-8)">${bloque("es")}${bloque("va")}</div>`;
  L = "es";
  return pagina({ clave: null, titulo: NO_ENCONTRADA.titulo, descripcion: NO_ENCONTRADA.es.texto, cuerpo, noindex: true, alternativas: false });
}

function redireccion(destino, relativa) {
  return `<!doctype html>
<html lang="${htmlLang(L)}">
<head>
<meta charset="utf-8">
<title>${L === "es" ? "Esta página ha cambiado de dirección" : "Aquesta pàgina ha canviat d'adreça"}</title>
<link rel="canonical" href="${destino}">
<meta http-equiv="refresh" content="0; url=${relativa}">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
<p>${L === "es" ? "Esta página ha cambiado de dirección:" : "Aquesta pàgina ha canviat d'adreça:"} <a href="${relativa}">${destino}</a></p>
</body>
</html>
`;
}

function sitemap() {
  const claves = Object.keys(RUTAS).filter((k) => !PAGINAS[k]?.noindex);
  const urls = [];
  for (const k of claves) for (const l of IDIOMAS) {
    urls.push(`  <url>
    <loc>${absoluta(k, l)}</loc>
${IDIOMAS.map((x) => `    <xhtml:link rel="alternate" hreflang="${x === "va" ? "ca" : "es"}" href="${absoluta(k, x)}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluta(k, "es")}"/>
  </url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

// ---------------------------------------------------------------- Escritura
async function escribir(rel, contenido) {
  const p = path.join(SALIDA, rel);
  await fs.mkdir(path.dirname(p), { recursive: true });
  await fs.writeFile(p, contenido);
}
const huella = (buf) => crypto.createHash("sha256").update(buf).digest("hex").slice(0, 10);

await fs.rm(SALIDA, { recursive: true, force: true });
await fs.mkdir(SALIDA, { recursive: true });

// CSS, JS y fuente, con huella en el nombre para que el navegador no use una versión vieja
const css = (await Promise.all(["tokens.css", "componentes.css", "paginas.css"].map((f) => fs.readFile(path.join(RAIZ, "src/css", f), "utf8")))).join("\n");
const js = await fs.readFile(path.join(RAIZ, "src/js/site.js"));
// Fuentes: Geist (texto y titulares) e IBM Plex Mono (etiquetas). Licencia OFL, servidas desde la web.
const FUENTES = ["geist-latin.woff2", "plexmono-400-latin.woff2", "plexmono-500-latin.woff2"];
let cssFinal = css;
const nombresFuente = {};
for (const f of FUENTES) {
  const buf = await fs.readFile(path.join(RAIZ, "src/fonts", f));
  nombresFuente[f] = f.replace(".woff2", `.${huella(buf)}.woff2`);
  cssFinal = cssFinal.replace(`url("${f}")`, `url("${nombresFuente[f]}")`);
  await escribir(`assets/${nombresFuente[f]}`, buf);
}
const nombreCss = `site.${huella(cssFinal)}.css`;
const nombreJs = `site.${huella(js)}.js`;
await escribir(`assets/${nombreCss}`, cssFinal);
await escribir(`assets/${nombreJs}`, js);
ASSETS = { css: BASE_PATH + "assets/" + nombreCss, js: BASE_PATH + "assets/" + nombreJs, fuente: BASE_PATH + "assets/" + nombresFuente["geist-latin.woff2"] };

await fs.cp(path.join(RAIZ, "public"), SALIDA, { recursive: true });
await escribir(".nojekyll", "");

let n = 0;
for (const lang of IDIOMAS) {
  L = lang;
  const paginas = {
    inicio: inicio(), portfolio: portfolio(), servicios: servicios(), "sobre-mi": sobreMi(),
    contacto: contacto(), gracias: gracias(),
    "aviso-legal": legal("aviso-legal", LEGAL.aviso), privacidad: legal("privacidad", LEGAL.privacidad),
  };
  for (const k of CATEGORIAS) paginas[k] = categoria(k);
  for (const k of ["s-deporte", "s-eventos", "s-fallas"]) paginas[k] = servicio(k);
  for (const [k, html] of Object.entries(paginas)) { await escribir(RUTAS[k][lang] + "index.html", html); n++; }
}
for (const [viejo, destino] of Object.entries(REDIRECCIONES)) {
  const [clave, lang] = Array.isArray(destino) ? destino : [destino, "es"];
  L = lang;
  await escribir(viejo, redireccion(absoluta(clave, lang), href(clave, lang)));
}
await escribir("404.html", noEncontrada());
await escribir("sitemap.xml", sitemap());
console.log(`Listo: ${n} páginas, ${Object.keys(REDIRECCIONES).length} redirecciones, 404 y sitemap en docs/`);
