import type {Vanne, Voix} from '../commun/types';

// « Les trois coups » : installation dite mot à mot, trois coups (≈ 1,2 s), la chute d'un bloc, la technique.
// Toutes les durées en images (30 i/s), calculées d'après les textes.
export const FPS = 30;
// Découpe sur les espaces ordinaires seulement : les insécables restent dans le mot.
const mots = (s: string) => s.trim().split(/[ \t\n]+/).filter(Boolean);

export const ECART_COUPS = 12; // 0,4 s entre deux coups

export type Temps = {
  parMot: number;
  departs: number[]; // image où chaque mot de l'installation s'allume
  voix?: {installation: number; chute: number; fin: number; motsChute: number[]}; // images
  coups: [number, number, number];
  chute: number;
  technique: number;
  fin: number;
};

const DEBUT_VOIX = 7;

// Avec une voix, c'est elle qui mène : les mots s'allument quand elle les dit, les coups tombent dans son silence.
const tempsVoix = (voix: Voix): Temps => {
  const im = (s: number) => Math.round(s * FPS);
  const premier = DEBUT_VOIX + im(voix.finInstallation) + 7;
  const coups: [number, number, number] = [premier, premier + ECART_COUPS, premier + 2 * ECART_COUPS];
  const chute = coups[2] + ECART_COUPS + 1;
  const fin = chute + 4 + im(voix.finChute); // 4 images après la lumière, pour ne pas couvrir le premier mot
  const technique = Math.max(chute + 62, fin + 34);
  return {
    parMot: 9,
    departs: voix.installation.map((s) => DEBUT_VOIX + im(s)),
    voix: {installation: DEBUT_VOIX, chute: chute + 4, fin, motsChute: voix.chute.map((s) => chute + 4 + im(s))},
    coups,
    chute,
    technique,
    fin: technique + 72,
  };
};

export const calculerTemps = (v: Vanne): Temps => {
  if (v.voix) return tempsVoix(v.voix);
  const m = mots(v.installation);
  // Voix posée, resserrée sur les installations longues (la chute doit tomber tôt).
  const parMot = m.length <= 10 ? 9 : 8;
  const departs: number[] = [];
  let t = 6;
  m.forEach((mot, i) => {
    departs.push(t);
    t += parMot;
    // respiration en fin de phrase quand l'installation en compte deux
    if (i < m.length - 1 && /[.!?…]$/.test(mot)) t += 6;
  });
  const premier = t + 8; // le dernier mot posé, un temps, puis le premier coup
  const coups: [number, number, number] = [premier, premier + ECART_COUPS, premier + 2 * ECART_COUPS];
  const chute = coups[2] + ECART_COUPS;
  const nChute = mots(v.chute).length;
  // La chute reste au moins 2 s, plus longtemps si elle est longue ; le total ne dépasse pas 10 s.
  const tenue = Math.max(62, Math.min(30 + nChute * 8, 300 - 60 - chute));
  const technique = chute + tenue;
  const fin = technique + 60;
  return {parMot, departs, coups, chute, technique, fin};
};

export const decouper = mots;
