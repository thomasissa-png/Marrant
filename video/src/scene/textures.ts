// Textures générées une seule fois au chargement, à graine fixe (aucun hasard non reproductible).
const prng = (graine: number) => {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const toile = (l: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = l;
  c.height = h;
  return c;
};

// Grain : tuile 256 × 256 de bruit gris centré.
export const GRAIN: string = (() => {
  const c = toile(256, 256);
  const ctx = c.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(256, 256);
  const r = prng(7);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.round(128 + (r() + r() + r() - 1.5) * 120);
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
})();

// Fumée : bruit de valeur fractal, basse définition, étiré à l'écran (le flou vient du lissage).
export const FUMEE: string = (() => {
  const L = 216;
  const H = 384;
  const c = toile(L, H);
  const ctx = c.getContext('2d');
  if (!ctx) return '';
  const r = prng(31);
  const G = 64;
  const grille = Array.from({length: G * G}, () => r());
  const val = (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const fx = x - xi;
    const fy = y - yi;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const g = (i: number, j: number) => grille[((j % G) + G) % G * G + (((i % G) + G) % G)];
    const a = g(xi, yi) + (g(xi + 1, yi) - g(xi, yi)) * sx;
    const b = g(xi, yi + 1) + (g(xi + 1, yi + 1) - g(xi, yi + 1)) * sx;
    return a + (b - a) * sy;
  };
  const img = ctx.createImageData(L, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < L; x++) {
      // volutes étirées à l'horizontale, comme une fumée qui stagne
      let v = 0;
      let amp = 0.5;
      let f = 1 / 40;
      for (let o = 0; o < 5; o++) {
        v += amp * val(x * f * 0.7 + o * 13, y * f * 1.3 + o * 7);
        amp *= 0.5;
        f *= 2;
      }
      const d = Math.max(0, Math.min(1, (v - 0.38) * 2.2));
      const i = (y * L + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
      img.data[i + 3] = Math.round(d * d * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
})();
