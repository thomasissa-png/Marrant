/**
 * Placement des encarts au fil du texte (audit conversion s20, lot 1).
 *
 * Le corps est découpé en sections (lib : `renderMarkdownSections`) : [intro, H2 n°1,
 * H2 n°2, …]. Un encart se place APRÈS la fin d'une section H2, jamais après la
 * dernière (ce serait le bloc de fin) ni dans l'intro.
 *
 * - Article à encart imposé (ENCARTS_IMPOSES) : après la première section nommée
 *   trouvée (intitulé comparé par ancre, insensible au rendu typographique).
 * - s21 : UN seul encart par article (`DemoVanne`, position milieu-1) ; milieu-2
 *   n'est plus posé (spec cta-forme-place §2.5). Le type garde « milieu-2 » pour
 *   lire les anciennes mesures.
 *   Aucune section trouvée (article modifié en base) : repli sur l'encart automatique.
 * - Sinon : un encart, si l'article a au moins 3 H2, après la section dont la fin
 *   tombe au plus près de 40 % du texte (fenêtre visée 35 à 45 %).
 */
import {
  ENCARTS_IMPOSES,
  ENCART_AUTO_CIBLE,
  ENCART_AUTO_MIN_H2,
  type EncartImpose,
} from "@/config/blog-encarts";
import { LETTRE_BLOC_UNIQUE_CIBLE, LETTRE_BLOC_UNIQUE_FENETRE } from "@/config/lettre";
import { headingId } from "@/components/ui/markdown-renderer";
import { resolveArticleParcours } from "@/lib/blog-parcours";
import type { ParcoursSlug } from "@/lib/entrees-parcours";

export type BlogCtaPosition = "milieu-1" | "milieu-2" | "fin";

/** Section du corps : intitulé Markdown du H2 (null pour l'intro) et poids (texte visible). */
export interface BlogSection {
  heading: string | null;
  weight: number;
}

export interface EncartPlacement {
  /** Index de la section (dans le tableau complet, intro = 0) APRÈS laquelle placer l'encart. */
  apresIndex: number;
  position: Exclude<BlogCtaPosition, "fin">;
  parcours: ParcoursSlug;
}

/** s21 : une seule position d'encart au fil du texte. */
const POSITIONS = ["milieu-1"] as const;

function placementsImposes(sections: readonly BlogSection[], imposes: readonly EncartImpose[]) {
  const lastH2 = sections.length - 1;
  const found: Omit<EncartPlacement, "position">[] = [];
  for (const encart of imposes) {
    const id = headingId(encart.apresSection);
    const index = sections.findIndex((s) => s.heading !== null && headingId(s.heading) === id);
    // Section introuvable ou dernière section : pas d'encart (le bloc de fin suit déjà).
    if (index <= 0 || index >= lastH2) continue;
    if (found.some((f) => f.apresIndex === index)) continue;
    found.push({ apresIndex: index, parcours: encart.parcours });
  }
  return found.sort((a, b) => a.apresIndex - b.apresIndex).slice(0, POSITIONS.length);
}

function placementAuto(sections: readonly BlogSection[]): number | null {
  const h2Count = sections.filter((s) => s.heading !== null).length;
  if (h2Count < ENCART_AUTO_MIN_H2) return null;
  const total = sections.reduce((sum, s) => sum + Math.max(0, s.weight), 0);
  if (total <= 0) return null;
  let cumul = 0;
  let best: { index: number; gap: number } | null = null;
  // Candidats : fin de chaque section H2 sauf la dernière.
  for (let i = 0; i < sections.length - 1; i++) {
    cumul += Math.max(0, sections[i].weight);
    if (sections[i].heading === null) continue;
    const gap = Math.abs(cumul / total - ENCART_AUTO_CIBLE);
    if (!best || gap < best.gap) best = { index: i, gap };
  }
  return best?.index ?? null;
}

export function computeEncartPlacements(
  articleSlug: string,
  articleCategory: string | undefined,
  sections: readonly BlogSection[],
): EncartPlacement[] {
  const imposes = ENCARTS_IMPOSES[articleSlug];
  if (imposes && imposes.length > 0) {
    const found = placementsImposes(sections, imposes);
    if (found.length > 0) return found.map((f, i) => ({ ...f, position: POSITIONS[i] }));
  }
  const index = placementAuto(sections);
  if (index === null) return [];
  return [{ apresIndex: index, position: "milieu-1", parcours: resolveArticleParcours(articleSlug, articleCategory) }];
}

/** Texte visible d'un fragment HTML (poids d'une section). */
export function visibleTextLength(html: string): number {
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().length;
}

/**
 * Fins de section H2 utilisables par le bloc lettre unique : toute section H2 sauf l'intro et la dernière
 * (le bloc de fin suit). Aucune : l'article garde la lettre du bas (blog-article-view, recette P1-1).
 */
export function finsDeH2Utilisables(sections: readonly BlogSection[]): number[] {
  const derniere = sections.length - 1;
  return sections.flatMap((s, i) => (i > 0 && i < derniere && s.heading !== null ? [i] : []));
}

/**
 * Chantier 2 (12/12, spec §4.1 et §4.3, corrigé après la recette du 12/12, P1-1 et P1-2) : bloc lettre
 * unique vers 55 % du texte (poids visible des sections, jamais le HTML ajouté au rendu comme les rangées
 * du chantier 1). L'ENCART NE BOUGE JAMAIS (il garde son placement automatique) : c'est la lettre qui
 * s'adapte. Parmi les fins de H2 utilisables, ordre de préférence :
 *  1. une section complète au moins entre l'encart et la lettre, soit une fin de H2 différente de celle de
 *     l'encart (encart après sN, lettre après sN+1 : la section N+1 les sépare) ; la même fin seulement en
 *     dernier recours ;
 *  2. dans la fenêtre 45 à 65 % ;
 *  3. sans rangée « suite » (`avecSuite`) ;
 *  4. après l'encart plutôt qu'avant ;
 *  5. la plus proche de 55 %.
 * Aucune fin de H2 utilisable : `lettreApres` nul (la page garde alors la lettre du bas).
 */
export function placerLettreUnique(
  sections: readonly BlogSection[],
  encarts: readonly EncartPlacement[],
  avecSuite: ReadonlySet<number> = new Set(),
): { lettreApres: number | null; encarts: EncartPlacement[] } {
  const fins = finsDeH2Utilisables(sections);
  const total = sections.reduce((sum, s) => sum + Math.max(0, s.weight), 0);
  if (fins.length === 0) return { lettreApres: null, encarts: [...encarts] };
  const [min, max] = LETTRE_BLOC_UNIQUE_FENETRE;
  const cumuls: number[] = [];
  let cumul = 0;
  for (const s of sections) {
    cumul += Math.max(0, s.weight);
    cumuls.push(cumul);
  }
  const candidats = fins.map((index) => {
    const ratio = total > 0 ? cumuls[index] / total : index / sections.length;
    // Re-recette du 12/12 (P1-3) : encart après sN, lettre après sN+1 = déjà une section complète entre les deux
    // (la section N+1) ; seule la même fin de section est écartée.
    const ecart = encarts.length === 0 ? 1 : Math.min(...encarts.map((e) => Math.abs(index - e.apresIndex)));
    return {
      index,
      cle: [
        ecart >= 1 ? 0 : 1,
        ratio >= min && ratio <= max ? 0 : 1,
        avecSuite.has(index) ? 1 : 0,
        encarts.every((e) => index > e.apresIndex) ? 0 : 1,
        Math.abs(ratio - LETTRE_BLOC_UNIQUE_CIBLE),
      ],
    };
  });
  candidats.sort((a, b) => {
    for (let k = 0; k < a.cle.length; k++) if (a.cle[k] !== b.cle[k]) return a.cle[k] - b.cle[k];
    return a.index - b.index;
  });
  return { lettreApres: candidats[0].index, encarts: [...encarts] };
}

/**
 * s27 (articles « blagues », `lettreEnPremierSurArticle`) : la lettre gratuite se place après la
 * PREMIÈRE section H2 (le premier bloc de blagues), jamais après la dernière (le bloc de fin
 * suit). Elle reste le premier appel du corps : un encart posé au même endroit ou avant elle
 * descend d'une section (si possible, sinon il est retiré : jamais deux appels empilés, jamais
 * l'encart avant la lettre). Pas de section H2 utilisable : pas de lettre au fil du texte
 * (celle de fin d'article reste). Les encarts plus bas ne bougent pas.
 */
export function placerLettreEnPremier(
  sections: readonly BlogSection[],
  encarts: readonly EncartPlacement[],
): { lettreApres: number | null; encarts: EncartPlacement[] } {
  const derniere = sections.length - 1;
  const premiere = sections.findIndex((s) => s.heading !== null);
  if (premiere <= 0 || premiere >= derniere) return { lettreApres: null, encarts: [...encarts] };
  const occupes = new Set(encarts.filter((e) => e.apresIndex > premiere).map((e) => e.apresIndex));
  const suite: EncartPlacement[] = [];
  for (const encart of encarts) {
    if (encart.apresIndex > premiere) {
      suite.push(encart);
      continue;
    }
    let index = premiere + 1;
    while (index < derniere && occupes.has(index)) index++;
    if (index >= derniere) continue;
    occupes.add(index);
    suite.push({ ...encart, apresIndex: index });
  }
  return { lettreApres: premiere, encarts: suite.sort((a, b) => a.apresIndex - b.apresIndex) };
}
