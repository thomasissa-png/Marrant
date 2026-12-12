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
 * Chantier 2 (12/12, spec §4.3) : bloc lettre unique vers 55 % du texte (poids visible des sections, jamais
 * le HTML ajouté au rendu comme les rangées du chantier 1).
 *  1. Candidats : fin de chaque section H2, sauf l'intro et la dernière (le bloc de fin suit).
 *  2. Fenêtre 45 à 65 % ; hors fenêtre (ou moins de `ENCART_AUTO_MIN_H2` H2) : pas de bloc, sans repli.
 *  3. Préférence : une section sans rangée « suite » (`avecSuite`), puis la plus proche de 55 %.
 *  4. Au moins une section complète entre la lettre et l'encart (jamais deux appels d'affilée) : la lettre
 *     prend le meilleur candidat qui respecte cet écart ; s'il n'y en a aucun, elle garde le meilleur et
 *     l'encart s'écarte (section la plus proche qui respecte l'écart, jamais la dernière), sinon il est retiré.
 */
export function placerLettreUnique(
  sections: readonly BlogSection[],
  encarts: readonly EncartPlacement[],
  avecSuite: ReadonlySet<number> = new Set(),
): { lettreApres: number | null; encarts: EncartPlacement[] } {
  const derniere = sections.length - 1;
  const h2Count = sections.filter((s) => s.heading !== null).length;
  const total = sections.reduce((sum, s) => sum + Math.max(0, s.weight), 0);
  if (h2Count < ENCART_AUTO_MIN_H2 || total <= 0) return { lettreApres: null, encarts: [...encarts] };
  const [min, max] = LETTRE_BLOC_UNIQUE_FENETRE;
  const candidats: { index: number; gap: number }[] = [];
  let cumul = 0;
  for (let i = 0; i < derniere; i++) {
    cumul += Math.max(0, sections[i].weight);
    const ratio = cumul / total;
    if (sections[i].heading === null || ratio < min || ratio > max) continue;
    candidats.push({ index: i, gap: Math.abs(ratio - LETTRE_BLOC_UNIQUE_CIBLE) });
  }
  if (candidats.length === 0) return { lettreApres: null, encarts: [...encarts] };
  candidats.sort((a, b) => Number(avecSuite.has(a.index)) - Number(avecSuite.has(b.index)) || a.gap - b.gap);
  const loin = (i: number, j: number) => Math.abs(i - j) >= 2;
  const libre = candidats.find((c) => encarts.every((e) => loin(c.index, e.apresIndex)));
  if (libre) return { lettreApres: libre.index, encarts: [...encarts] };

  const lettre = candidats[0].index;
  const occupes = new Set<number>([lettre]);
  const suite: EncartPlacement[] = [];
  for (const encart of encarts) {
    if (loin(lettre, encart.apresIndex)) {
      suite.push(encart);
      occupes.add(encart.apresIndex);
      continue;
    }
    const possibles = sections
      .map((s, i) => i)
      .filter((i) => i > 0 && i < derniere && sections[i].heading !== null && loin(lettre, i) && !occupes.has(i))
      .sort((a, b) => Math.abs(a - encart.apresIndex) - Math.abs(b - encart.apresIndex) || a - b);
    if (possibles.length === 0) continue;
    occupes.add(possibles[0]);
    suite.push({ ...encart, apresIndex: possibles[0] });
  }
  return { lettreApres: lettre, encarts: suite.sort((a, b) => a.apresIndex - b.apresIndex) };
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
