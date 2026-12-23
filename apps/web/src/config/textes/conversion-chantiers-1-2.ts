/**
 * Textes des chantiers 1 et 2 du plan conversion (12/12/2026).
 * Source : `docs/copy/textes-conversion-chantiers-1-2-2026-12-12.md` (étalons A validés par Thomas le 12/12),
 * corrigés par la relecture à l'aveugle (`docs/reviews/relecture-textes-conversion-2026-12-12.md`).
 * Rien n'est en ligne tant que Thomas n'a pas donné son go. Zéro tiret cadratin.
 */

/**
 * Chantier 1, étiquette (T1) de la rangée « suite du thème », par article puis par ancre du H2.
 * Réécritures retenues après les deux relectures à l'aveugle du 12/12
 * (`docs/reviews/relecture-aveugle-3-reecritures-2026-12-12.md`) : à changer ICI seulement.
 * Ancre = `headingId` du H2 (insensible au rendu typographique).
 */
export const SUITE_THEME_T1: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "phrases-droles-conversations": {
    "phrases-droles-pour-la-machine-a-cafe-le-stand-up-du-bureau": "Pour lundi matin",
    "phrases-droles-pour-les-soirees": "Avant de sonner",
    "phrases-droles-pour-un-date": "En cas de blanc",
    "phrases-droles-pour-se-reconstruire-socialement": "Après l’hibernation",
  },
};

/** Chantier 1, libellé (T2) par thème, identique d'un article à l'autre (textes §1.1). */
export const SUITE_THEME_T2: Readonly<Record<string, string>> = {
  soirees: "D’autres blagues de soirée",
  boulot: "D’autres blagues de boulot",
  dating: "D’autres blagues de dating",
  famille: "D’autres blagues de famille",
  autoderision: "D’autres blagues d’autodérision",
};

/** Chantier 1, pages thème : étiquette (T3) du module « autres thèmes » (textes §2). Pas un titre. */
export const AUTRES_THEMES_ETIQUETTE = "Pour changer de sujet";

/** Chantier 2, bloc lettre unique (textes §3.1, étalon A validé par Thomas le 12/12). */
export const LETTRE_BLOC_UNIQUE = {
  titre: "Quand on te chambre, tu réponds quoi ?",
  accroche: "Une situation, trois répliques et un exercice, chaque mois dans ta boîte mail.",
} as const;

/**
 * Chantier 2, ligne sous le bouton (T9), suivie du lien « Confidentialité ». Réécriture retenue après la
 * relecture à l'aveugle, SANS « gratuit » : défaut en attendant la décision de Thomas (variante
 * « Gratuite, … » possible). La changer ici change aussi le texte stocké comme preuve
 * (`LETTRE_CONSENT_TEXT_LIGNE`, lib/lettre/inscription) : changer alors `LETTRE_CONSENT_VERSION_LIGNE`.
 */
export const LETTRE_LIGNE_SOUS_BOUTON = "Une lettre par mois, tu arrêtes quand tu veux.";

/**
 * Extrait du dernier numéro envoyé (textes §3.2) : introduction (T6) et réplique de « La joueuse » (T7),
 * copiée mot pour mot du `corps` approuvé (contrôle : `extraitDernierNumero` ne l'affiche que si la réplique
 * figure à l'identique dans le numéro). Une entrée par numéro, ajoutée seulement après relecture à l'aveugle
 * et go de Thomas : le numéro 3 (07/01/2027) est ajouté le 23/12 ; le bloc montre le numéro 2 jusqu'à l'envoi du 3.
 * Numéro 1 : extrait de secours, introduction relue à l'aveugle le 12/12 (variante plus courte si le bloc
 * dépasse 400 px à 390 px : « Dans le dernier numéro, on te lance : « Alors, t'as perdu ta langue ? » »).
 */
export const LETTRE_EXTRAITS: readonly { numero: number; introduction: string; replique: string }[] = [
  {
    numero: 1,
    introduction: "Dans le dernier numéro, en soirée, on te lance : « Alors, t'as perdu ta langue ? »",
    replique: "J'ai essayé les objets trouvés, mais ils ferment à 18 h. Je repasse lundi.",
  },
  {
    numero: 2,
    introduction: "Dans le dernier numéro, un pull tricoté main, une réponse joueuse :",
    replique: "Tu as vu grand. Je vais grandir pour lui.",
  },
  {
    // Numéro 3 (envoi le 07/01/2027) : introduction relue à l'aveugle le 23/12 (candidate B, seule GO,
    // `docs/reviews/relecture-aveugle-extrait-lettre-n3-2026-12-23.md`), réplique « La joueuse » du numéro.
    numero: 3,
    introduction: "Dans le dernier numéro, quelqu'un te déroule ses résolutions du Nouvel An :",
    replique: "Tu as prévu un créneau pour le jour où tu abandonnes ?",
  },
];
