/**
 * Provenance d'une ouverture de parcours (data-analyst §5.1 et §5.3) : lue
 * dans `?src=` côté navigateur (la page reste en cache ISR). Liste fermée :
 * toute autre valeur devient `direct` (avis @legal s17, aucune donnée libre).
 */
export const PARCOURS_SRC = [
  "hub",
  "blog",
  // s20 : encart au fil du texte d'un article (audit conversion, lot 1).
  "blog-milieu",
  // 20/12/2026 : lien d'entraînement au fil de meilleures-blagues (config/lien-entrainement.ts).
  "blog-blagues-entrainement",
  "accueil",
  "header",
  "onboarding",
  "suite",
  "liens",
  // Liens d'entrée du lot C (s17) : quiz humour, fiches catalogue, offre, profil.
  "quiz",
  "fiche",
  "abonnement",
  "profil",
  // s21 (QA m5) : contour sous les murs de liste (/vannes, /conseils, /videos).
  "mur-vannes",
  "mur-conseils",
  "mur-videos",
  // s21 (E5, E6) : petit lien vers l'étape 1 en fin de /glossaire et /a-propos.
  "glossaire-etape1",
  "a-propos-etape1",
  // s21 (revue v3 m3) : lien vers l'étape 1 sous le formulaire de /register.
  "register-etape1",
  // Lien de l'e-mail de rappel (lot A, D7).
  "rappel",
  // s23 : liens des e-mails d'onboarding Premium (E1), sans identifiant (@legal C6).
  "onboarding-premium",
  "direct",
] as const;

export type ParcoursSrc = (typeof PARCOURS_SRC)[number];

export function normalizeParcoursSrc(raw: string | null | undefined): ParcoursSrc {
  const value = (raw ?? "").trim().toLowerCase();
  return (PARCOURS_SRC as readonly string[]).includes(value) ? (value as ParcoursSrc) : "direct";
}

export function readParcoursSrc(): ParcoursSrc {
  if (typeof window === "undefined") return "direct";
  try {
    return normalizeParcoursSrc(new URLSearchParams(window.location.search).get("src"));
  } catch {
    return "direct";
  }
}
