// Revisión automática de docs/ antes de publicar.
//   npm run check
// Comprueba en cada página: un solo <h1>, <title>, descripción, idioma, canonical,
// alternativas de idioma recíprocas, que cada <img> tenga alt, width y height,
// que los ids no se repitan y que todos los enlaces y archivos internos existan.
// No sustituye a revisar la web en el navegador ni a una auditoría de accesibilidad.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, BASE_PATH } from "../config.mjs";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "docs");
const errores = [];
const avisos = [];
const mal = (archivo, msg) => errores.push(`${archivo}: ${msg}`);

async function listar(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await listar(p)));
    else out.push(p);
  }
  return out;
}
const existe = async (rel) => {
  const p = path.join(RAIZ, rel);
  const s = await fs.stat(p).catch(() => null);
  if (!s) return false;
  if (s.isDirectory()) return !!(await fs.stat(path.join(p, "index.html")).catch(() => null));
  return true;
};
// Convierte una URL interna en ruta dentro de docs/ (o null si es externa)
function interna(url) {
  if (!url || /^(mailto:|tel:|#|data:|javascript:)/.test(url)) return null;
  let u = url;
  if (u.startsWith(SITE_URL)) u = u.slice(SITE_URL.length) || "/";
  else if (/^https?:\/\//.test(u)) return null;
  u = u.split("#")[0].split("?")[0];
  if (!u.startsWith(BASE_PATH) && !(SITE_URL.endsWith(BASE_PATH.slice(0, -1)) && u.startsWith("/"))) return "__fuera__" + u;
  if (u.startsWith(BASE_PATH)) u = u.slice(BASE_PATH.length);
  else u = u.slice(1);
  return decodeURIComponent(u);
}

const archivos = (await listar(RAIZ)).filter((f) => f.endsWith(".html"));
const alternativas = new Map();
let enlaces = 0;

for (const f of archivos) {
  const rel = path.relative(RAIZ, f);
  const html = await fs.readFile(f, "utf8");
  const esRedireccion = html.includes('http-equiv="refresh"');
  const atributos = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1])
    .concat([...html.matchAll(/\s(?:srcset|data-avif)="([^"]+)"/g)].flatMap((m) => m[1].split(",").map((x) => x.trim().split(/\s+/)[0])))
    .concat([...html.matchAll(/url=([^"]+)"/g)].map((m) => m[1]));
  for (const url of new Set(atributos)) {
    const r = interna(url);
    if (r === null) continue;
    enlaces++;
    if (r.startsWith("__fuera__")) mal(rel, `enlace fuera de ${BASE_PATH}: ${url}`);
    else if (!(await existe(r))) mal(rel, `no existe: ${url}`);
  }
  if (esRedireccion) continue;

  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) mal(rel, `tiene ${h1} <h1> (debe tener 1)`);
  if (!/<title>[^<]{10,}<\/title>/.test(html)) mal(rel, "falta <title>");
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc || desc[1].length < 20) mal(rel, "falta la descripción");
  else if (desc[1].length > 170) avisos.push(`${rel}: descripción larga (${desc[1].length} caracteres)`);
  if (!/<html lang="(es|ca-ES-valencia)">/.test(html)) mal(rel, "falta lang en <html>");
  if (!/<meta name="viewport"/.test(html)) mal(rel, "falta viewport");
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (!/\salt="/.test(tag)) mal(rel, `imagen sin alt: ${tag.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) mal(rel, `imagen sin medidas: ${tag.slice(0, 80)}`);
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const repetidos = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (repetidos.length) mal(rel, `ids repetidos: ${[...new Set(repetidos)].join(", ")}`);
  for (const m of html.matchAll(/aria-(?:labelledby|describedby)="([^"]+)"/g))
    for (const id of m[1].split(/\s+/)) if (!ids.includes(id)) mal(rel, `aria apunta a un id que no existe: ${id}`);
  for (const m of html.matchAll(/<a href="#([^"]+)"/g))
    if (!ids.includes(decodeURIComponent(m[1]))) mal(rel, `ancla sin destino: #${m[1]}`);

  if (rel === "404.html") continue;
  const canon = html.match(/<link rel="canonical" href="([^"]+)">/);
  if (!canon) { mal(rel, "falta canonical"); continue; }
  const esperado = SITE_URL + "/" + rel.replace(/index\.html$/, "");
  if (canon[1] !== esperado) mal(rel, `canonical ${canon[1]} ≠ ${esperado}`);
  const alts = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => [m[1], m[2]]));
  if (!alts.es || !alts.ca || !alts["x-default"]) mal(rel, "faltan alternativas de idioma (es, ca, x-default)");
  else if (alts.es !== canon[1] && alts.ca !== canon[1]) mal(rel, "las alternativas de idioma no incluyen la propia página");
  alternativas.set(canon[1], alts);
}
// Reciprocidad de hreflang
for (const [url, alts] of alternativas) for (const destino of [alts.es, alts.ca]) {
  const otra = alternativas.get(destino);
  if (!otra) errores.push(`${url}: su alternativa ${destino} no existe`);
  else if (otra.es !== alts.es || otra.ca !== alts.ca) errores.push(`${url}: alternativas no recíprocas con ${destino}`);
}
// El sitemap solo lista páginas que existen y se pueden indexar
const sitemap = await fs.readFile(path.join(RAIZ, "sitemap.xml"), "utf8");
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const r = interna(loc);
  if (!(await existe(r))) errores.push(`sitemap.xml: no existe ${loc}`);
  else {
    const html = await fs.readFile(path.join(RAIZ, r, r.endsWith(".html") ? "" : "index.html"), "utf8");
    if (html.includes('content="noindex"')) errores.push(`sitemap.xml: incluye una página noindex ${loc}`);
  }
}

console.log(`${archivos.length} archivos HTML · ${enlaces} enlaces y recursos internos revisados`);
for (const a of avisos) console.log("  aviso: " + a);
if (errores.length) {
  console.log(`\n${errores.length} problemas:`);
  for (const e of errores) console.log("  ✗ " + e);
  process.exit(1);
}
console.log("✓ Sin problemas");
