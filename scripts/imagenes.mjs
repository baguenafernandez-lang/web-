// =============================================================================
// Prepara las imágenes de la web a partir de los originales.
//   npm run imagenes            → procesa solo lo nuevo o lo que ha cambiado
//   npm run imagenes -- --todo  → lo rehace todo
// Resultado: public/img/… (se sube a GitHub) y content/medidas.json (medidas de
// cada foto, que usa el generador para reservar el hueco y evitar saltos).
// =============================================================================
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ORIGINALES } from "../config.mjs";
import { FOTOS, CLIENTES, OG } from "../content/fotos.mjs";
import { afinarBorde } from "./afinar-borde.mjs";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUB = path.join(RAIZ, "public", "img");
const MEDIDAS = path.join(RAIZ, "content", "medidas.json");
const TODO = process.argv.includes("--todo");

const ANCHOS_AVIF = [480, 800, 1200, 1600, 2048];
const ANCHOS_JPG = [800, 1600];
const TINTA = { r: 0x16, g: 0x22, b: 0x3a };
const PAPEL = { r: 0xf6, g: 0xf5, b: 0xf0 };
const CREMA = { r: 0xf4, g: 0xf3, b: 0xee };

sharp.concurrency(2);

const existe = (p) => fs.stat(p).then((s) => s, () => null);
async function hayQueHacer(origen, destino) {
  if (TODO) return true;
  const [a, b] = await Promise.all([existe(origen), existe(destino)]);
  return !b || (a && a.mtimeMs > b.mtimeMs);
}

// ---- Fotos -------------------------------------------------------------------
async function procesarFoto({ archivo, slug }, carpeta = "fotos") {
  const origen = path.join(ORIGINALES, archivo);
  const dir = path.join(PUB, carpeta);
  await fs.mkdir(dir, { recursive: true });
  // .rotate() aplica la orientación EXIF; después sharp no copia los metadatos
  // (ni EXIF ni GPS) a los archivos de salida.
  const base = sharp(origen, { failOn: "none" }).rotate();
  const meta = await sharp(origen).metadata();
  const girada = (meta.orientation ?? 1) >= 5; // EXIF 5–8: la foto va girada 90°
  const w = girada ? meta.height : meta.width;
  const h = girada ? meta.width : meta.height;
  const avif = ANCHOS_AVIF.filter((a) => a < w).concat(w <= 2048 ? [w] : []);
  const jpg = ANCHOS_JPG.filter((a) => a <= w);
  if (!jpg.length) jpg.push(w);
  const ultimo = path.join(dir, `${slug}-${jpg.at(-1)}.jpg`);
  if (await hayQueHacer(origen, ultimo)) {
    for (const a of avif) {
      await base.clone().resize({ width: a, withoutEnlargement: true })
        .avif({ quality: a <= 800 ? 55 : 50, effort: 4 })
        .toFile(path.join(dir, `${slug}-${a}.avif`));
    }
    for (const a of jpg) {
      await base.clone().resize({ width: a, withoutEnlargement: true })
        .jpeg({ quality: a <= 800 ? 76 : 70, mozjpeg: true, progressive: true })
        .toFile(path.join(dir, `${slug}-${a}.jpg`));
    }
    console.log(`  ✓ ${slug}`);
  }
  return { w, h, avif, jpg };
}

// ---- Retrato sin fondo ----------------------------------------------------------
// El recorte lo hace scripts/recortar-retrato.swift (macOS, en local) a partir de foto.png.
// Aquí solo se recorta el margen transparente y se generan AVIF y WebP, que conservan
// la transparencia (JPEG no puede).
async function retratoSinFondo() {
  const origen = path.join(RAIZ, "originales-marca", "retrato-sin-fondo.png");
  const dir = path.join(PUB, "retrato");
  await fs.rm(dir, { recursive: true, force: true });
  await fs.mkdir(dir, { recursive: true });
  // El borde se afina (sin halo del fondo original) antes de recortar el espacio vacío
  const recorte = await sharp(await afinarBorde(origen)).trim({ threshold: 1 }).png().toBuffer();
  const { width: w, height: h } = await sharp(recorte).metadata();
  const anchos = [240, 400, w].filter((a, i, l) => a <= w && l.indexOf(a) === i);
  for (const a of anchos) {
    await sharp(recorte).resize({ width: a }).avif({ quality: 60, effort: 4 }).toFile(path.join(dir, `alvaro-baguena-${a}.avif`));
    await sharp(recorte).resize({ width: a }).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(dir, `alvaro-baguena-${a}.webp`));
  }
  // Versión con fondo azul para los datos estructurados (algunos lectores no admiten transparencia)
  await sharp(recorte).resize({ width: w }).flatten({ background: TINTA }).jpeg({ quality: 80 }).toFile(path.join(dir, "alvaro-baguena-fondo.jpg"));
  console.log(`  ✓ retrato (${w}×${h})`);
  return { w, h, avif: anchos, webp: anchos };
}

// ---- Imagen para compartir (1200 × 630) --------------------------------------
async function procesarOg(f) {
  const origen = path.join(ORIGINALES, f.archivo);
  const destino = path.join(PUB, "og", `${f.slug}.jpg`);
  await fs.mkdir(path.dirname(destino), { recursive: true });
  if (!(await hayQueHacer(origen, destino))) return;
  await sharp(origen).rotate().resize(1200, 630, { fit: "cover", position: sharp.strategy.attention })
    .jpeg({ quality: 78, mozjpeg: true }).toFile(destino);
  console.log(`  ✓ og/${f.slug}`);
}

// ---- Logo sin fondo ----------------------------------------------------------
// El original tiene fondo blanco. Se quita solo el blanco conectado con el borde
// (relleno por inundación) y se suaviza el contorno: los píxeles del borde que
// mezclan color y blanco reciben la transparencia que les corresponde.
const COLORES_LOGO = [[234, 233, 126], [22, 34, 58]]; // amarillo y azul del logo
async function logoSinFondo() {
  const origen = path.join(ORIGINALES, "Logo.png");
  const { data, info } = await sharp(origen).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const N = W * H;
  const fondo = new Uint8Array(N);
  const casiBlanco = (i) => {
    const o = i * 4;
    return 255 - Math.min(data[o], data[o + 1], data[o + 2]) <= 10;
  };
  const cola = [];
  for (let x = 0; x < W; x++) cola.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) cola.push(y * W, y * W + W - 1);
  while (cola.length) {
    const i = cola.pop();
    if (fondo[i] || !casiBlanco(i)) continue;
    fondo[i] = 1;
    const x = i % W, y = (i / W) | 0;
    if (x > 0) cola.push(i - 1);
    if (x < W - 1) cola.push(i + 1);
    if (y > 0) cola.push(i - W);
    if (y < H - 1) cola.push(i + W);
  }
  // Distancia al fondo (hasta 3 px) para tratar solo el contorno
  const cerca = (i, r) => {
    const x = i % W, y = (i / W) | 0;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const xx = x + dx, yy = y + dy;
      if (xx >= 0 && yy >= 0 && xx < W && yy < H && fondo[yy * W + xx]) return true;
    }
    return false;
  };
  for (let i = 0; i < N; i++) {
    const o = i * 4;
    if (fondo[i]) { data[o + 3] = 0; continue; }
    if (!cerca(i, 2)) continue;
    const p = [data[o], data[o + 1], data[o + 2]];
    // color del logo más cercano y cantidad de blanco mezclada con él
    let mejor = null, alfa = 1, err = Infinity;
    for (const c of COLORES_LOGO) {
      let a = 0;
      for (let k = 0; k < 3; k++) if (255 - c[k] > 20) a = Math.max(a, (255 - p[k]) / (255 - c[k]));
      a = Math.min(1, Math.max(0, a));
      const e = p.reduce((s, v, k) => s + Math.abs(v - (c[k] * a + 255 * (1 - a))), 0);
      if (e < err) { err = e; mejor = c; alfa = a; }
    }
    data[o] = mejor[0]; data[o + 1] = mejor[1]; data[o + 2] = mejor[2];
    data[o + 3] = Math.round(alfa * 255);
  }
  const limpio = await sharp(data, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
  const recortado = await sharp(limpio).trim({ threshold: 1 }).png().toBuffer();
  const dir = path.join(PUB, "marca");
  await fs.mkdir(dir, { recursive: true });
  await fs.mkdir(path.join(RAIZ, ".cache"), { recursive: true });
  const meta = await sharp(recortado).metadata();
  // Cabecera (se ve a unos 30 px de ancho): 3× para pantallas de alta densidad
  await sharp(recortado).resize({ width: 96 }).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(dir, "logo.png"));
  await sharp(recortado).resize({ width: 512 }).png({ compressionLevel: 9 }).toFile(path.join(dir, "logo-512.png"));
  // Icono de pestaña: cuadrado y transparente
  const cuadrado = (lado, margen, fondoColor) => sharp(recortado)
    .resize(lado - 2 * margen, lado - 2 * margen, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: margen, bottom: margen, left: margen, right: margen, background: fondoColor ?? { r: 0, g: 0, b: 0, alpha: 0 } });
  await cuadrado(32, 1).png().toFile(path.join(dir, "favicon-32.png"));
  await cuadrado(192, 8).png().toFile(path.join(dir, "icono-192.png"));
  // iOS rellena la transparencia de negro: el icono lleva el fondo azul de la web
  await sharp(await cuadrado(180, 22, { ...TINTA, alpha: 1 }).png().toBuffer())
    .flatten({ background: TINTA }).png().toFile(path.join(dir, "apple-touch-icon.png"));
  // Estrella: la silueta del logo entera en amarillo, sin la «À»
  const alfaEstrella = await sharp(recortado).resize({ width: 900 }).ensureAlpha().extractChannel("alpha").toBuffer();
  const me = await sharp(alfaEstrella).metadata();
  await sharp({ create: { width: me.width, height: me.height, channels: 3, background: { r: 234, g: 233, b: 126 } } })
    .joinChannel(alfaEstrella).webp({ quality: 85, alphaQuality: 90 }).toFile(path.join(dir, "estrella.webp"));
  // Vista previa sobre papel y sobre tinta, para revisarlo a ojo
  await sharp(recortado).resize({ width: 300 }).flatten({ background: TINTA }).png().toFile(path.join(RAIZ, ".cache", "logo-sobre-tinta.png"));
  console.log(`  ✓ logo (${meta.width}×${meta.height} tras recortar)`);
  return { w: meta.width, h: meta.height, estrella: { w: me.width, h: me.height } };
}

// ---- Logos de entidades: en color crema ------------------------------
// Los originales son blancos sobre transparente. Se conserva su silueta (canal
// alfa) y se pinta en el crema del texto, para que tengan un solo tono sobre el azul.
async function logosClientes() {
  const dir = path.join(PUB, "clientes");
  await fs.mkdir(dir, { recursive: true });
  const origenDir = path.join(RAIZ, "originales-marca", "clientes");
  const medidas = {};
  for (const [slug] of CLIENTES) {
    const origen = path.join(origenDir, `${slug}.png`);
    const destino = path.join(dir, `${slug}.png`);
    const alfa = await sharp(origen).ensureAlpha().extractChannel("alpha").toBuffer();
    const { width, height } = await sharp(origen).metadata();
    if (await hayQueHacer(origen, destino)) {
      await sharp({ create: { width, height, channels: 3, background: CREMA } })
        .joinChannel(alfa)
        .png({ compressionLevel: 9 })
        .toFile(destino);
      console.log(`  ✓ clientes/${slug}`);
    }
    const t = await sharp(destino).metadata();
    medidas[slug] = { w: t.width, h: t.height };
  }
  return medidas;
}

// ---- Principal ---------------------------------------------------------------
console.log("Fotos…");
const medidas = { fotos: {}, retrato: null, logo: null, clientes: {} };
for (const f of FOTOS) medidas.fotos[f.slug] = await procesarFoto(f);
console.log("Retrato sin fondo…");
medidas.retrato = await retratoSinFondo();
console.log("Imágenes para compartir…");
for (const slug of new Set(Object.values(OG))) await procesarOg(FOTOS.find((f) => f.slug === slug));
console.log("Logo…");
medidas.logo = await logoSinFondo();
console.log("Logos de entidades…");
medidas.clientes = await logosClientes();
await fs.writeFile(MEDIDAS, JSON.stringify(medidas, null, 1) + "\n");
console.log("Listo: content/medidas.json actualizado.");
