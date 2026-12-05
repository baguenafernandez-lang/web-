// Servidor local que imita GitHub Pages: sirve docs/ en http://localhost:8793/web-/
//   npm run serve
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASE_PATH } from "../config.mjs";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "docs");
const PUERTO = Number(process.env.PORT) || 8793;
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".xml": "application/xml; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg",
  ".avif": "image/avif", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
};

async function archivo(p) {
  try {
    const s = await fs.stat(p);
    if (s.isDirectory()) return archivo(path.join(p, "index.html"));
    return p;
  } catch { return null; }
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  let ruta = decodeURIComponent(url.pathname);
  if (ruta === "/" ) { res.writeHead(302, { Location: BASE_PATH }); return res.end(); }
  if (!ruta.startsWith(BASE_PATH)) ruta = null;
  let p = ruta && path.join(RAIZ, ruta.slice(BASE_PATH.length));
  if (p && !p.startsWith(RAIZ)) p = null;
  // Como GitHub Pages: /carpeta sin barra redirige a /carpeta/
  if (p && !ruta.endsWith("/")) {
    const s = await fs.stat(p).catch(() => null);
    if (s?.isDirectory()) { res.writeHead(301, { Location: ruta + "/" + url.search }); return res.end(); }
  }
  const f = p && (await archivo(p));
  if (!f) {
    const html = await fs.readFile(path.join(RAIZ, "404.html")).catch(() => "404");
    res.writeHead(404, { "Content-Type": TIPOS[".html"] });
    return res.end(html);
  }
  res.writeHead(200, { "Content-Type": TIPOS[path.extname(f).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
  res.end(await fs.readFile(f));
}).listen(PUERTO, () => console.log(`Web en http://localhost:${PUERTO}${BASE_PATH}`));
