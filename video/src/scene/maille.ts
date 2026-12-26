// Grille tissée de la boule du micro : deux familles de cercles tracés sur une sphère,
// projetés en vue de face (seule la moitié visible est gardée). Calculé une fois.
type V = [number, number, number];
const norme = (v: V): V => {
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
};
const vect = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

const famille = (axe: V, r: number, pas: number): string => {
  const n = norme(axe);
  const e1 = norme(vect(n, [0, 0, 1]));
  const e2 = vect(n, e1);
  let d = '';
  for (let k = -1 + pas / 2; k < 1; k += pas) {
    const rho = Math.sqrt(1 - k * k);
    let ouvert = false;
    for (let i = 0; i <= 90; i++) {
      const a = (i / 90) * Math.PI * 2;
      const p = [0, 1, 2].map((j) => k * n[j] + rho * (Math.cos(a) * e1[j] + Math.sin(a) * e2[j]));
      if (p[2] > 0.02) {
        d += `${ouvert ? 'L' : 'M'}${(p[0] * r).toFixed(1)} ${(p[1] * r).toFixed(1)}`;
        ouvert = true;
      } else ouvert = false;
    }
  }
  return d;
};

export const maille = (r: number, pas = 0.075) => ({
  a: famille([0.62, 0.62, 0.48], r, pas),
  b: famille([-0.62, 0.62, 0.48], r, pas),
});
