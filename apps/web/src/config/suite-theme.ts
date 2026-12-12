/**
 * Chantier 1 du plan conversion (12/12/2026, spec `docs/ux/conversion-chantiers-1-2-2026-12-12.md` §3,
 * corrections `docs/design/critique-conversion-chantiers-1-2-2026-12-12.md` §2 et §3).
 *
 * Rangée « suite du thème » en fin de section d'article : table slug → (ancre du H2 → thème). Le Markdown
 * n'est pas touché, la rangée est ajoutée au rendu (avant le filet de fin de section). Ancre absente
 * (article modifié) : pas de rangée, sans erreur. `meilleures-blagues-droles-2026` n'y est pas avant le
 * 23/12 (J+28 SEO, passation 2027 du titre) : ne pas l'ajouter sans décision.
 */
import { SUITE_THEME_T1, SUITE_THEME_T2 } from "@/config/textes/conversion-chantiers-1-2";
import { getVannesTheme, vannesThemePath } from "@/lib/vannes-themes";

export const SUITE_THEME_PAR_ARTICLE: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "phrases-droles-conversations": {
    "phrases-droles-pour-la-machine-a-cafe-le-stand-up-du-bureau": "boulot",
    "phrases-droles-pour-les-soirees": "soirees",
    "phrases-droles-pour-un-date": "dating",
    "phrases-droles-pour-se-reconstruire-socialement": "autoderision",
  },
};

/**
 * Critique §2 : la section « Machine à café » finit sur deux liens de phrase, la rangée y prend 32 px
 * au-dessus (24 ailleurs) pour ne pas se coller au dernier lien.
 */
export const SUITE_THEME_ESPACE_LARGE: ReadonlySet<string> = new Set([
  "phrases-droles-pour-la-machine-a-cafe-le-stand-up-du-bureau",
]);

export interface SuiteTheme {
  ancre: string;
  theme: string;
  href: string;
  t1: string;
  t2: string;
}

/** Rangée de la section d'ancre `ancre` (ou null : pas de rangée, textes ou thème manquants compris). */
export function suiteTheme(slug: string, ancre: string | null | undefined): SuiteTheme | null {
  if (!ancre) return null;
  const theme = SUITE_THEME_PAR_ARTICLE[slug]?.[ancre];
  const t1 = SUITE_THEME_T1[slug]?.[ancre];
  const t2 = theme ? SUITE_THEME_T2[theme] : undefined;
  if (!theme || !t1 || !t2 || !getVannesTheme(theme)) return null;
  return { ancre, theme, href: vannesThemePath(theme), t1, t2 };
}

/**
 * Pages thème, module « autres thèmes » (critique §3) : liste curatée, pas circulaire. Thèmes liés depuis
 * les articles, dans cet ordre fixe ; couple et gaming exclus faute de relevé du nombre de vannes (Q1).
 */
export const AUTRES_THEMES_ORDRE = ["soirees", "boulot", "dating", "famille", "autoderision"] as const;
export const AUTRES_THEMES_NOMBRE = 3;

export function autresThemes(courant: string): string[] {
  return AUTRES_THEMES_ORDRE.filter((t) => t !== courant && getVannesTheme(t)).slice(0, AUTRES_THEMES_NOMBRE);
}
