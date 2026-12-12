/**
 * Lettre mensuelle gratuite (s21, spec UX `docs/ux/lettre-inscription-s21.md`).
 *
 * Deux interrupteurs indépendants (intégration s21, 17/10 : l'ancien
 * `LETTRE_OUVERTE` commandait à la fois le formulaire et les envois ; décision
 * de Thomas : inscriptions ouvertes dès la mise en ligne, avant le n°1).
 *
 * `LETTRE_INSCRIPTIONS_OUVERTES` (ce qui se voit) :
 *  - `false` : composant d'inscription absent des 3 emplacements, lien de pied
 *    de page absent, `/lettre` et `/lettre/confirmer` en 404 (sauf la
 *    désinscription, toujours possible), `POST /api/newsletter` en 410,
 *    confirmation en 404, aucun e-mail de reconfirmation.
 *  - `true` : formulaire, page `/lettre`, double opt-in et reconfirmation actifs.
 *
 * `LETTRE_ENVOIS_OUVERTS` (ce qui part) : la tâche mensuelle n'envoie un numéro
 * que si cet interrupteur est ouvert ET que sa date d'envoi est passée (premier
 * jeudi du mois à 8 h, Paris, jamais avant la date plancher) ET qu'aucun
 * marqueur `[À COMPLÉTER` n'y reste. Les dates restent donc le vrai verrou ;
 * l'interrupteur sert d'arrêt d'urgence (le passer à `false` stoppe tout envoi
 * sans fermer les inscriptions).
 *
 * La désinscription et l'entretien de la liste (purge des non confirmés à 7 j,
 * traces à 3 ans) fonctionnent quel que soit l'état des interrupteurs.
 *
 * Module sans dépendance : importable côté client.
 */
export const LETTRE_INSCRIPTIONS_OUVERTES = true;
export const LETTRE_ENVOIS_OUVERTS = true;

/**
 * Marqueur de trou à combler : tant qu'il figure dans un numéro tel qu'il
 * partirait (objet, corps, pied), le numéro n'est PAS envoyé (`envoi.ts`,
 * `numeroEnvoyable`). Test : `lettre-numeros-s21.test.ts`.
 */
export const MARQUEUR_A_COMPLETER = "[À COMPLÉTER";

/**
 * Mention d'éditeur du pied des NUMÉROS (`docs/copy/lettre-mensuelle-s21/numeros-1-a-6.md`
 * §1.5, `{{mention_editeur}}`). Décision de Thomas du 17/10 : « deviens-marrant SAS »,
 * identique à la mention sous le bouton. Le garde-fou `MARQUEUR_A_COMPLETER` reste
 * actif : un marqueur réintroduit ici bloquerait de nouveau l'envoi.
 */
export const LETTRE_MENTION_EDITEUR_NUMERO: string = "deviens-marrant SAS";

/**
 * Emplacements du composant (spec §1). `page` = /lettre. `parcours` = fin de l'étape 1 d'un
 * parcours (visiteur), ligne repliée sous la REASS (concision v5, textes-v5-b §6).
 */
export const LETTRE_EMPLACEMENTS = ["article", "quiz", "page", "parcours"] as const;
export type LettreEmplacement = (typeof LETTRE_EMPLACEMENTS)[number];

/**
 * s27 (décision de Thomas du 25/11/2026) : sur les articles d'intention « blagues », la lettre
 * gratuite passe AVANT l'offre payante (un e-mail est un premier pas plus réaliste que 1,99 € pour
 * qui vient chercher des blagues). Critère : la catégorie de l'article, celle du cluster
 * « Blagues et vannes à ressortir » (`lib/blog-clusters`, CATALOGUE → fort-volume), statique ou
 * en base. Sur ces articles : lettre au fil du texte (après la première section) et en fin
 * d'article au-dessus du bloc payant, mesurées à part (`blog-lettre-vu`, `blog-lettre-envoi`).
 * Autres catégories : rien ne change.
 */
export const LETTRE_EN_PREMIER_CATEGORIES: readonly string[] = ["CATALOGUE"];

export function lettreEnPremierSurArticle(category: string | null | undefined): boolean {
  return Boolean(category && LETTRE_EN_PREMIER_CATEGORIES.includes(category));
}

/** Position de la lettre dans un article « blagues » (propriété Umami `position`). */
export type LettreBlogPosition = "milieu" | "fin";

/**
 * Chantier 2 du plan conversion (12/12/2026, spec `docs/ux/conversion-chantiers-1-2-2026-12-12.md` §4) :
 * sur les articles CATALOGUE, UN seul bloc lettre vers 55 % du texte (plus de lettre après la 1re section
 * ni au-dessus du bloc payant). Les deux grands articles gardent le dispositif du 25/11 jusqu'à 4 semaines
 * après leur chantier 1 (règle « un changement par page et par fenêtre de 4 semaines », spec §4.6).
 */
export const LETTRE_BLOC_UNIQUE_EXCLUS: readonly string[] = ["meilleures-blagues-droles-2026", "phrases-droles-conversations"];

export function lettreBlocUniqueSurArticle(slug: string, category: string | null | undefined): boolean {
  return lettreEnPremierSurArticle(category) && !LETTRE_BLOC_UNIQUE_EXCLUS.includes(slug);
}

/** Placement du bloc unique : fin de section H2 au plus près de 55 % du texte, dans la fenêtre 45 à 65 %. */
export const LETTRE_BLOC_UNIQUE_CIBLE = 0.55;
export const LETTRE_BLOC_UNIQUE_FENETRE = [0.45, 0.65] as const;

/** Propriété Umami `variante` du bloc unique : sépare les cohortes ancien et nouveau bloc (spec §5.2). */
export const LETTRE_BLOC_UNIQUE_VARIANTE = "extrait-v2";

/**
 * Bloc unique sans case (décision de Thomas du 12/12, « juridique au strict minimum ») : la soumission
 * part avec `formule: "ligne"` et le serveur stocke comme preuve la ligne affichée sous le bouton
 * (`LETTRE_CONSENT_TEXT_LIGNE`), jamais le texte d'une case qui n'a pas été montrée.
 */
export const LETTRE_FORMULES = ["ligne"] as const;
export type LettreFormule = (typeof LETTRE_FORMULES)[number];
export const LETTRE_CONSENT_VERSION_LIGNE = "lettre-mensuelle-v4-ligne";

/**
 * Version du consentement. Toute modification du texte de la case
 * (`TEXTES_LETTRE.formulaire.case`) = nouvelle version (spec §2.3), l'ancien
 * texte reste dans `CONSENTEMENTS_LETTRE_ARCHIVES` (preuve des consentements
 * déjà donnés).
 *  - `lettre-mensuelle-v1` : texte « v2 » de @legal L1 (jamais présenté au
 *    public : interrupteur resté fermé).
 *  - `lettre-mensuelle-v2` : texte validé à l'aveugle le 17/10 (s21, duel 3 B),
 *    réserve @legal R1.
 *  - `lettre-mensuelle-v3` : nouveau format de la lettre (s22, 25/10, go de Thomas) : « une
 *    situation, trois répliques, un exercice et une mention de Premium ».
 * Le serveur stocke `<version> : <texte exact>`, jamais le texte du navigateur.
 */
export const LETTRE_CONSENT_VERSION = "lettre-mensuelle-v3";

/**
 * Lien « Confidentialité » sous le bouton : section lettre de la page
 * Confidentialité (réserve @legal R2). Section « 8. La lettre » publiée avec les
 * inscriptions (intégration s21, B7), test `dashboard/lettre-mentions-s21`.
 */
export const LETTRE_CONFIDENTIALITE_ANCRE = "lettre";
export const LETTRE_CONFIDENTIALITE_HREF = `/confidentialite#${LETTRE_CONFIDENTIALITE_ANCRE}`;

/*
 * Durées et plafonds (décisions @legal s21, `docs/legal/lettre-et-questions-s21.md` L4).
 * [HYPOTHÈSES à valider par un avocat, A3] : valeurs centralisées ici, jamais ailleurs.
 */
/** Lien de confirmation valable 7 jours ; au-delà, l'inscrit non confirmé est effacé. */
export const LETTRE_PENDING_JOURS = 7;

/**
 * Drapeau d'appareil après un envoi réussi (spec §2.4, état « déjà inscrit ») :
 * « vérifie ta boîte » n'a plus de sens après l'expiration du lien et
 * l'effacement de l'adresse non confirmée, d'où la même durée.
 */
export const LETTRE_STORAGE_KEY = "dm-lettre";
export const LETTRE_DRAPEAU_JOURS = LETTRE_PENDING_JOURS;

/** Délai minimal entre deux e-mails de confirmation à la même adresse (bouton « Renvoyer »). */
export const LETTRE_RENVOI_SECONDES = 60;

/** E-mails de confirmation au plus par adresse et par inscription. */
export const LETTRE_CONFIRMATIONS_MAX = 2;
/** Un e-mail « déjà dans la liste » au plus par adresse sur cette durée (anti-harcèlement, @legal duel 11). */
export const LETTRE_DEJA_INSCRIT_HEURES = 24;
/** Reconfirmation demandée par e-mail 24 mois après la dernière confirmation. */
export const LETTRE_RECONFIRMATION_MOIS = 24;
/** Sans clic sous 30 jours après la demande de reconfirmation : désinscription. */
export const LETTRE_RECONFIRMATION_DELAI_JOURS = 30;
/** Trace de désinscription (adresse, dates, version du consentement) gardée 3 ans. */
export const LETTRE_TRACE_DESINSCRIPTION_ANS = 3;

/** Délais côté navigateur (spec §2.4, état Envoi). */
export const LETTRE_ATTENTE_LONGUE_MS = 8_000;
export const LETTRE_ABANDON_MS = 15_000;

/** Envoi mensuel : destinataires traités au plus par passage du planificateur (15 min). */
export const LETTRE_LOT_PAR_PASSAGE = 200;
/** Essais au plus par destinataire et par numéro (échec Resend). */
export const LETTRE_ESSAIS_MAX = 3;

/** Valeur de `NewsletterSubscriber.source` (spec §7.2 point 11). */
export function lettreSource(emplacement: LettreEmplacement, slug?: string | null): string {
  if (emplacement === "article" && slug) return `article:${slug}`.slice(0, 190);
  return emplacement;
}

/** Emplacement relu depuis `source` (mesure `lettre-confirmee`, jamais depuis l'e-mail). */
export function emplacementDeSource(source: string | null | undefined): LettreEmplacement | null {
  if (!source) return null;
  const tete = source.split(":")[0];
  return (LETTRE_EMPLACEMENTS as readonly string[]).includes(tete) ? (tete as LettreEmplacement) : null;
}

/*
 * ==========================================
 * Lettre de la semaine (hebdomadaire Premium, s21, 19/10)
 * ==========================================
 * Spec `docs/product/lettre-hebdo-premium-s21.md` §6.1 ; avis `docs/legal/lettre-hebdo-premium-s21.md`.
 * Trois interrupteurs, TOUS FERMÉS au déploiement. Les ouvrir = décision de Thomas
 * (porte G-H de la spec §9.3), consignée dans REPLIT_ACTIONS.md.
 *
 * `LETTRE_HEBDO_INSCRIPTIONS_OUVERTES` (ce qui se voit) : réglage du profil, ligne d'information
 * au retour de paiement (s22, inscription d'office : plus de case), route de préférence, textes CGU
 * et confidentialité. Fermé : réglage et ligne absents, reprise (`PUT` enabled true) en 404.
 * L'ARRÊT marche toujours.
 *
 * `LETTRE_HEBDO_ENVOIS_OUVERTS` (ce qui part) : la tâche du jeudi ET le canal Premium de
 * la lettre du mois (`destinatairesHebdo`, s22). Fermé : rien ne part par le canal Premium ;
 * la lettre du mois part à ses seuls inscrits (arrêt d'urgence sans fermer les inscriptions).
 *
 * `LETTRE_HEBDO_PROMESSE` : toute mention publique de la lettre (ligne de /abonnement,
 * FAQ, llms.txt). Ne s'affiche que via `promesseLettreHebdoVisible()`, qui exige
 * aussi les deux autres interrupteurs : la promesse n'avance jamais sur la réalité.
 */
// s22 (25/10, décision de Thomas) : inscriptions et envois ouverts. Rien ne part sans approbation :
// chaque numéro doit être VALIDE ET approuvé par Thomas pour son contenu exact (`approbationValide`,
// empreinte du texte), sinon la tâche du jeudi s'arrête en `nonApprouve`. La promesse publique reste fermée.
export const LETTRE_HEBDO_INSCRIPTIONS_OUVERTES: boolean = true;
export const LETTRE_HEBDO_ENVOIS_OUVERTS: boolean = true;
export const LETTRE_HEBDO_PROMESSE: boolean = false;

/** Invariant H8-2 : promesse visible seulement si inscriptions ET envois sont ouverts. */
export function promesseLettreHebdoVisible(
  interrupteurs: { promesse: boolean; inscriptions: boolean; envois: boolean } = {
    promesse: LETTRE_HEBDO_PROMESSE,
    inscriptions: LETTRE_HEBDO_INSCRIPTIONS_OUVERTES,
    envois: LETTRE_HEBDO_ENVOIS_OUVERTS,
  },
): boolean {
  return interrupteurs.promesse && interrupteurs.inscriptions && interrupteurs.envois;
}

/**
 * Origines d'activation et d'arrêt (valeurs de `PremiumLetterPreference`). s22 : la ligne d'un
 * inscrit d'office est créée au premier envoi avec l'origine `office` (écrite par le serveur).
 */
export const LETTRE_HEBDO_ORIGINES_ACTIVATION = ["paiement", "profil"] as const;
export type LettreHebdoOrigineActivation = (typeof LETTRE_HEBDO_ORIGINES_ACTIVATION)[number];
/** s22 : `rebond` (rebond définitif signalé par Resend) et `plainte` (signalement « indésirable »). */
export type LettreHebdoOrigineArret =
  | "profil"
  | "paiement"
  | "lien-email"
  | "fin-premium"
  | "suppression"
  | "admin"
  | "rebond"
  | "plainte";

/** Stock : alerte sous 4 numéros VALIDE à venir, cible 8 (spec §3.2). */
export const LETTRE_HEBDO_STOCK_ALERTE = 4;
export const LETTRE_HEBDO_STOCK_CIBLE = 8;
/** Journal des envois de l'hebdo gardé 12 mois (avis @legal §4.2, hypothèse A3). */
export const LETTRE_HEBDO_JOURNAL_MOIS = 12;
/** Page d'arrêt en un clic (GET sans effet, bouton = POST). */
export const LETTRE_HEBDO_ARRET_CHEMIN = "/lettre/premium/arreter";
/** Ancre de la section du profil (lien de l'e-mail de proposition). */
export const LETTRE_HEBDO_PROFIL_ANCRE = "lettre";
/**
 * Date de « Dernière mise à jour » des CGU et de la confidentialité le jour où les
 * textes de la lettre de la semaine sont publiés (avis @legal §4 : même déploiement
 * que l'ouverture des inscriptions). À remplir en ouvrant l'interrupteur (« 9 novembre 2026 ») ;
 * le test `lettre-hebdo-interrupteurs-s21` refuse une ouverture sans date.
 */
// s22 : même déploiement que « Ta question à l'équipe » (`QUESTION_EQUIPE_DATE_TEXTES`). À reporter si la mise en ligne glisse.
export const LETTRE_HEBDO_DATE_TEXTES: string = "25 octobre 2026";
