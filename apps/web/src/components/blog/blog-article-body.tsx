import { Fragment } from "react";
import { headingId, renderMarkdownSections } from "@/components/ui/markdown-renderer";
import { DemoVanne } from "@/components/blog/demo-vanne";
import { OffreTot, offreTotPour } from "@/components/blog/offre-tot";
import { LienEntrainementEncart } from "@/components/blog/lien-entrainement-encart";
import { SuiteThemeLigne } from "@/components/blog/suite-theme-ligne";
import { LettreBlocUnique } from "@/components/lettre/lettre-bloc-unique";
import { LettreInscription } from "@/components/lettre/lettre-inscription";
import { BLOC_APPEL } from "@/components/layout/gabarit";
import { couperPourLienEntrainement } from "@/config/lien-entrainement";
import { LETTRE_ARTICLE } from "@/config/textes/cta-articles-accueil";
import { suiteTheme } from "@/config/suite-theme";
import { computeEncartPlacements, placerLettreEnPremier, placerLettreUnique, visibleTextLength } from "@/lib/blog-encarts";
import { getCarnetApercu, getCarnetDemo } from "@/lib/carnet";
import { extraitDernierNumero } from "@/lib/lettre/extrait";
import { cn } from "@/lib/utils";

interface BlogArticleBodyProps {
  slug: string;
  category?: string;
  content: string;
  shareJokes?: boolean;
  /** s27 : article « blagues » (`lettreEnPremierSurArticle`), lettre gratuite après la 1re section. */
  lettreEnPremier?: boolean;
  /** Chantier 2 (12/12, `lettreBlocUniqueSurArticle`) : un seul bloc lettre vers 55 % du texte. */
  blocUnique?: boolean;
}

/** Filet de fin de section (markdown-renderer, `---`) : la rangée « suite du thème » se place juste avant. */
const FILET_FIN = '<hr class="my-10 border-border" />';

/**
 * Corps d'un article (statique ou en base) avec son encart au fil du texte (s20 ;
 * s21 : `DemoVanne`, la fiche offerte du carnet du mois, absente s'il n'y en a pas).
 * Rendu identique à MarkdownRenderer, découpé en sections pour glisser un encart
 * entre deux H2 (placement : lib/blog-encarts.ts). Chaque section est un
 * `data-blog-section` : la mesure des liens (linkZone) s'arrête à ce niveau.
 */
export function BlogArticleBody({
  slug,
  category,
  content,
  shareJokes = false,
  lettreEnPremier = false,
  blocUnique = false,
}: BlogArticleBodyProps) {
  const sections = renderMarkdownSections(content, { shareJokes });
  // Fiche offerte du mois (ISR 1 h : le changement de mois suit à l'heure près).
  const demo = getCarnetDemo();
  // 18/12 (offre placée tôt, config/textes/offre-tot) : sur 3 articles, l'encart du milieu porte l'offre
  // à 1,99 €, au même emplacement. Accroche ou aperçu manquant : l'encart actuel reste.
  const offreTot = offreTotPour(slug, getCarnetApercu());
  const poids = sections.map((s) => ({ heading: s.heading, weight: visibleTextLength(s.html) }));
  const encarts = computeEncartPlacements(slug, category, poids);
  // Chantier 1 (12/12, config/suite-theme) : rangée « suite du thème » par section, ajoutée au rendu (Markdown,
  // poids des sections et JSON-LD inchangés).
  const suites = sections.map((s) => suiteTheme(slug, s.heading ? headingId(s.heading) : null));
  const avecSuite = new Set(suites.flatMap((suite, i) => (suite ? [i] : [])));
  // s27 : lettre d'abord (lib/blog-encarts `placerLettreEnPremier`), l'encart descend d'une section.
  // Chantier 2 : bloc unique vers 55 % (`placerLettreUnique`), à distance de l'encart.
  const { lettreApres, encarts: placements } = blocUnique
    ? placerLettreUnique(poids, encarts, avecSuite)
    : lettreEnPremier
      ? placerLettreEnPremier(poids, encarts)
      : { lettreApres: null, encarts };
  const extrait = blocUnique ? extraitDernierNumero() : null;

  return (
    <div data-blog-body className="mt-8">
      {sections.map((section, index) => {
        const encart = placements.find((p) => p.apresIndex === index);
        const suite = suites[index];
        // Rangée : avant le filet de fin de section (sinon elle se lirait comme l'intro de la suivante).
        const avantFilet = suite && section.html.endsWith(FILET_FIN) ? section.html.slice(0, -FILET_FIN.length) : section.html;
        // 20/12 (config/lien-entrainement) : encart glissé dans la section, avant un paragraphe repère. La suite
        // reste une `data-blog-section` et porte l'ancre du H2 (`data-blog-section-suite`, mesure linkZone).
        const ancre = section.heading ? headingId(section.heading) : null;
        const coupe = section.html ? couperPourLienEntrainement(slug, ancre, avantFilet) : null;
        const classeSection = index === 0 ? "leading-relaxed [&>*:first-child]:mt-0" : "leading-relaxed";
        return (
          <Fragment key={index}>
            {section.html && !coupe && (
              <div data-blog-section className={classeSection} dangerouslySetInnerHTML={{ __html: avantFilet }} />
            )}
            {coupe && (
              <>
                <div data-blog-section className={classeSection} dangerouslySetInnerHTML={{ __html: coupe.avant }} />
                <LienEntrainementEncart lien={coupe.lien} />
                <div
                  data-blog-section
                  data-blog-section-suite={coupe.lien.ancre}
                  className="leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: coupe.apres }}
                />
              </>
            )}
            {suite && <SuiteThemeLigne suite={suite} />}
            {suite && avantFilet !== section.html && <div dangerouslySetInnerHTML={{ __html: FILET_FIN }} />}
            {index === lettreApres && blocUnique && <LettreBlocUnique slug={slug} extrait={extrait} />}
            {index === lettreApres && !blocUnique && (
              <LettreInscription
                emplacement="article"
                slug={slug}
                textes={LETTRE_ARTICLE}
                positionBlog="milieu"
                className={cn("my-10", BLOC_APPEL)}
              />
            )}
            {encart && offreTot && <OffreTot {...offreTot} parcours={encart.parcours} />}
            {encart && !offreTot && demo && <DemoVanne demo={demo} position={encart.position} parcours={encart.parcours} />}
          </Fragment>
        );
      })}
    </div>
  );
}
