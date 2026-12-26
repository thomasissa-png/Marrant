import {backOut, easeInOut, easeOut, hash, lin, type Jeu, type Mot} from './minutage';

// Le jeu d'acteur de l'enceinte, image par image : tout dérive de la frame.
export type Arc = {angle: number; largeur: number; force: number};
export type EtatEnceinte = {
  fond: number; // allumage de tout l'anneau (0..1)
  arcs: Arc[]; // segments plus vifs (le « regard »)
  points: Arc[]; // les trois coups : points nets sur l'avant de l'anneau
  eclat: number; // flash blanc de la réponse
  inclinaison: number; // degrés, autour de la base
  etirement: number; // échelle verticale
  saut: number; // px vers le haut
};

// Les trois coups, de gauche à droite sur l'avant de l'anneau.
export const ANGLES_COUPS = [122, 90, 58];

// Enveloppe de voix : une bosse par mot, avec un petit tremblé de syllabes.
const voix = (f: number, mots: Mot[], fin: number) => {
  let v = 0;
  mots.forEach((m, i) => {
    const d = (mots[i + 1]?.debut ?? fin) - m.debut;
    const x = (f - m.debut) / d;
    if (x > 0 && x < 1) v = Math.max(v, Math.pow(Math.sin(Math.PI * x), 0.7) * (0.75 + 0.25 * Math.sin(f * 2.3 + i)));
  });
  return v;
};

const repos = {points: [] as Arc[], eclat: 0, inclinaison: 0, etirement: 1, saut: 0};

export const etatEnceinte = (f: number, j: Jeu): EtatEnceinte => {
  const [e0, e1] = j.ecoute;
  const c0 = j.coups[0];
  const c = j.chute;
  const t = j.technique;

  // 1. Elle écoute : regard tourné vers l'humain (avant-gauche), qui suit la voix.
  if (f < e1) {
    const v = voix(f, j.mots.installation, e1);
    return {...repos, fond: 0.14, arcs: [{angle: 132, largeur: 26, force: 0.55 + 0.45 * v}], inclinaison: -0.8 * lin(f, e0, e1)};
  }
  // 2. Elle a compris : le regard se retire, l'anneau s'éteint presque.
  if (f < c0) {
    const x = easeOut(lin(f, e1, c0));
    return {...repos, fond: 0.14 - 0.1 * x, arcs: [{angle: 132 - 42 * x, largeur: 26 - 8 * x, force: 0.7 * (1 - x)}], inclinaison: -0.8 * (1 - x)};
  }
  // 3. Les trois coups : un point de lumière de plus à chaque coup, un tressaillement à chaque impact.
  if (f < c) {
    const points = j.coups
      .map((d, i) => ({d, i}))
      .filter(({d}) => f >= d)
      .map(({d, i}) => {
        const k = f - d;
        const impact = k < 2 ? 1.0 : 0.82 + 0.18 * Math.exp(-(k - 2) / 3);
        return {angle: ANGLES_COUPS[i], largeur: 5.5, force: impact};
      });
    const k = Math.min(...j.coups.map((d) => (f >= d ? f - d : 99)));
    const tressaille = k < 99 ? Math.exp(-k / 2.5) * (k < 1 ? 1 : Math.cos(k * 1.4)) : 0;
    const gene = easeInOut(lin(f, c0, c));
    return {...repos, fond: 0.035, arcs: [], points, etirement: 1 - 0.014 * gene - 0.022 * tressaille, inclinaison: 0.35 * tressaille};
  }
  // 4. La chute : flash, sursaut, l'anneau s'emballe.
  if (f < t) {
    const k = f - c;
    const rebond = backOut(lin(k, 0, 9));
    const etir = k < 3 ? 0.97 - 0.04 * (k / 3) : 0.93 + 0.07 * rebond + 0.035 * Math.sin(lin(k, 3, 18) * Math.PI) * (1 - lin(k, 3, 18));
    const tours = k * 23 + k * k * 0.35;
    return {
      ...repos,
      fond: 0.78 + 0.08 * hash(k),
      arcs: [0, 120, 240].map((d) => ({angle: tours + d, largeur: 24, force: 0.5})),
      eclat: Math.max(0, 1 - k / 10),
      etirement: etir,
      saut: k < 3 ? 0 : 28 * Math.sin(lin(k, 3, 13) * Math.PI) * (1 - lin(k, 3, 13) * 0.4),
    };
  }
  // 5. Technique : calme, lueur stable.
  const calme = easeOut(lin(f - t, 0, 14));
  return {...repos, fond: 0.8 - 0.4 * calme, arcs: []};
};
