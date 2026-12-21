/**
 * Lien d'entraînement au fil d'un article (décision de Thomas du 20/12/2026, `docs/founder-preferences.md`,
 * deux lignes du 20/12 ; étalons `docs/copy/etalons-lien-entrainement-meilleures-blagues-2026-12-20.md`,
 * accroche 4 vers l'étape 1 gratuite de Répartie).
 *
 * Le Markdown de l'article n'est pas touché (title, H1, H2, FAQ et liens intouchables, P0 s11) : l'encart
 * est ajouté au rendu (`BlogArticleBody`), dans la section d'ancre `ancre`, juste AVANT le paragraphe qui
 * commence par `avantParagraphe` (texte rendu, apostrophes typographiques, espaces insécables comptés
 * comme des espaces). Ancre ou paragraphe absent (article modifié) : pas d'encart, sans erreur.
 *
 * Mesure : `parcours-ouvert` avec `src` (liste blanche `lib/parcours-tracking.ts`), plus `blog-cta-vu` et
 * `blog-cta-clic` (position `liste-soiree`, bouton `etape-1`).
 */
import type { ParcoursEntreeSrc, ParcoursSlug } from "@/lib/entrees-parcours";

export interface LienEntrainement {
  /** Ancre du H2 de la section (`headingId`). */
  ancre: string;
  /** Début du paragraphe, tel que rendu, devant lequel l'encart se place. */
  avantParagraphe: string;
  /** `data-blog-cta-position` de l'encart. */
  position: string;
  parcours: ParcoursSlug;
  src: ParcoursEntreeSrc;
  /** Textes validés par Thomas, mot pour mot. */
  accroche: string;
  bouton: string;
}

export const LIEN_ENTRAINEMENT_PAR_ARTICLE: Readonly<Record<string, LienEntrainement>> = {
  "meilleures-blagues-droles-2026": {
    ancre: "quelles-blagues-sortir-en-soiree-celles-qui-marchent-a-partir-de-22h",
    avantParagraphe: "Il t’en faut d’autres pour ce soir ?",
    position: "liste-soiree",
    parcours: "repartie",
    src: "blog-blagues-entrainement",
    accroche: "Tu as la blague. Et quand c'est toi qu'on chambre, tu fais quoi ?",
    bouton: "Tester l'étape 1, gratuite",
  },
};

/** Paragraphe repère cherché dans le HTML rendu de la section (balise d'ouverture incluse). */
const DEBUT_PARAGRAPHE = /<p\b[^>]*>/g;

/**
 * Découpe le HTML d'une section juste avant le paragraphe repère : `[avant, apres]`, ou null si
 * l'article n'a pas d'encart, si l'ancre ne correspond pas ou si le paragraphe est introuvable.
 */
export function couperPourLienEntrainement(
  slug: string,
  ancre: string | null,
  html: string,
): { lien: LienEntrainement; avant: string; apres: string } | null {
  const lien = LIEN_ENTRAINEMENT_PAR_ARTICLE[slug];
  if (!lien || !ancre || ancre !== lien.ancre) return null;
  for (const match of html.matchAll(DEBUT_PARAGRAPHE)) {
    const debut = match.index ?? 0;
    const texte = html.slice(debut + match[0].length, debut + match[0].length + lien.avantParagraphe.length);
    // Espaces insécables du rendu (ponctuation haute, frTypo) comptés comme des espaces.
    if (texte.replace(/\s/g, " ") === lien.avantParagraphe) {
      return { lien, avant: html.slice(0, debut), apres: html.slice(debut) };
    }
  }
  return null;
}
