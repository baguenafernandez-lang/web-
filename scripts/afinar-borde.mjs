// Afina el borde de un recorte con transparencia: quita el halo del fondo original.
//  1) «Ahoga» la transparencia: lo casi transparente desaparece y el borde se endurece un poco.
//  2) Encoge el borde 1 px (mínimo en una vecindad 3×3).
//  3) Descontamina el color: los píxeles del borde toman el color del interior más cercano
//     (media ponderada de los vecinos opacos), así no queda una línea clara alrededor.
import sharp from "sharp";

function cajaSeparable(src, w, h, r) {
  // Suma en caja (2r+1) en horizontal y luego en vertical. src: Float32Array de un canal.
  const tmp = new Float32Array(w * h), out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    let s = 0; const o = y * w;
    for (let x = -r; x <= r; x++) s += src[o + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) {
      tmp[o + x] = s;
      s += src[o + Math.min(w - 1, x + r + 1)] - src[o + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let s = 0;
    for (let y = -r; y <= r; y++) s += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = s;
      s += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
    }
  }
  return out;
}

export async function afinarBorde(entrada, { umbral = 48, radioColor = 4 } = {}) {
  const { data, info } = await sharp(entrada).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const n = w * h;
  // 1) Ahogar
  const a1 = new Uint8ClampedArray(n);
  for (let i = 0; i < n; i++) a1[i] = ((data[i * 4 + 3] - umbral) * 255) / (255 - umbral);
  // 2) Encoger 1 px
  const a2 = new Uint8ClampedArray(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let m = 255;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const yy = Math.min(h - 1, Math.max(0, y + dy)), xx = Math.min(w - 1, Math.max(0, x + dx));
      const v = a1[yy * w + xx]; if (v < m) m = v;
    }
    a2[y * w + x] = Math.round((m + a1[y * w + x]) / 2); // mitad: encoge sin dejar escalones
  }
  // 3) Descontaminar: color medio de los vecinos claramente interiores
  const interior = new Float32Array(n), canales = [0, 1, 2].map(() => new Float32Array(n));
  for (let i = 0; i < n; i++) {
    const m = data[i * 4 + 3] >= 245 ? 1 : 0;
    interior[i] = m;
    for (let c = 0; c < 3; c++) canales[c][i] = data[i * 4 + c] * m;
  }
  const sM = cajaSeparable(interior, w, h, radioColor);
  const sC = canales.map((ch) => cajaSeparable(ch, w, h, radioColor));
  const out = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    const a = a2[i];
    let r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    if (a > 0 && data[i * 4 + 3] < 245 && sM[i] > 0) {
      r = sC[0][i] / sM[i]; g = sC[1][i] / sM[i]; b = sC[2][i] / sM[i];
    }
    out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = a;
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}
