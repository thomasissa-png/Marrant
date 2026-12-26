import type {Vanne} from '../commun/types';

// Toutes les durées en images (30 i/s), calculées d'après les mots de la vanne.
export const FPS = 30;

export type Mot = {texte: string; debut: number};

export type Jeu = {
  ecoute: [number, number]; // l'installation est dite, l'objet écoute
  coups: [number, number, number]; // les trois coups (début de chacun)
  chute: number; // la chute tombe d'un bloc
  technique: number; // carte technique
  fin: number;
  mots: {installation: Mot[]; chute: Mot[]};
};

// Typographie au rendu : apostrophe française, espaces insécables devant ; : ! ? et dans les guillemets.
const NBSP = String.fromCharCode(160);
export const typo = (s: string) =>
  s
    .replace(/'/g, '’')
    .replace(/ ([;:!?»])/g, `${NBSP}$1`)
    .replace(/« /g, `«${NBSP}`);

const dureeMot = (m: string, lent: number) => Math.round((4 + m.replace(/[^\p{L}]/gu, '').length * 0.9) * lent + (/[.,;:!?]$/.test(m) ? 4 : 0));

const debuts = (phrase: string, depart: number, lent: number): {mots: Mot[]; fin: number} => {
  let t = depart;
  const mots = typo(phrase)
    .split(' ')
    .map((texte) => {
      const m = {texte, debut: t};
      t += dureeMot(texte, lent);
      return m;
    });
  return {mots, fin: t};
};

export const COUP = 12; // 0,4 s par coup
export const minutage = (v: Vanne): Jeu => {
  const e1 = debuts(v.installation, 6, 1);
  const c0 = e1.fin + 6;
  const coups: [number, number, number] = [c0, c0 + COUP, c0 + 2 * COUP];
  const chute = c0 + 3 * COUP + 3; // le dernier coup résonne un instant, puis tout bascule
  const technique = chute + 72; // 2,4 s de chute
  return {
    ecoute: [6, e1.fin],
    coups,
    chute,
    technique,
    fin: technique + 62,
    mots: {installation: e1.mots, chute: debuts(v.chute, chute, 0).mots},
  };
};

// Courbes
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const lin = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const backOut = (x: number) => {
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
// Bruit déterministe
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
