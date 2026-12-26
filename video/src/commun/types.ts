// Une vanne telle que validée : textes au caractère près (docs/social/lot-*/habillage.json).
// installation / chute : la coupe est le « / » du catalogue, jamais choisie à la main.
// Prise de voix préparée par scripts/preparer_voix.py : début de chaque mot, en secondes.
export type Voix = {id: string; installation: number[]; finInstallation: number; chute: number[]; finChute: number};

export type Vanne = {
  voix?: Voix;
  ecrans: [string, string, string];
  installation: string;
  chute: string;
  technique: string;
  explication: string;
};

export const ALEXA: Vanne = {
  ecrans: ["J'ai dit à Alexa de me raconter une blague.", "Elle m'a lu", 'mon historique de recherches.'],
  installation: "J'ai dit à Alexa de me raconter une blague.",
  chute: "Elle m'a lu mon historique de recherches.",
  technique: "L'autodérision",
  explication: 'Une machine rend son verdict.',
};

export const PARENTS: Vanne = {
  ecrans: ["Mes parents m'ont dit qu'ils étaient fiers de moi.", "J'ai demandé pourquoi.", 'Ils ont cherché un moment.'],
  installation: "Mes parents m'ont dit qu'ils étaient fiers de moi. J'ai demandé pourquoi.",
  chute: 'Ils ont cherché un moment.',
  technique: 'Le timing',
  explication: 'Une pause répond à la question.',
};
