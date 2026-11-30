import type { Metadata } from "next";
import { pageShareMeta } from "@/lib/seo-meta";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { VannesList } from "@/components/vannes/vannes-list";
import { VannesThemeNav } from "@/components/vannes/vannes-theme-nav";
import { MasqueSiPremium } from "@/components/home/masque-si-premium";
import { ESPACE_CLIENT_PUBLIE } from "@/config/espace-client";
import { FaqSection } from "@/components/home/faq-section";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildCollectionPageJsonLd,
} from "@/components/seo/json-ld";
import { getContentStatsRounded } from "@/lib/content-stats-server";
import { PageHeader } from "@/components/layout/page-header";
import { FILET_MASQUE, FiletCarte } from "@/components/ui/card";
import { CADRE_CARTE_NEUTRE } from "@/components/espace/carte/styles";
import { META, TEXTE, TEXTE_FORT, TITRE_CARTE, TITRE_PAGE } from "@/components/espace/typo";
import { cn } from "@/lib/utils";
import { getJokesPage, JOKES_PAGE_SIZE } from "@/lib/catalogue-pages";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { estPremium, listerVannes } from "@/lib/vannes-liste";
import { listCanonical, parsePageParam } from "@/lib/list-pagination";

// Stratégie de rendu : SSR (lecture de `?page=N`, lot S1 s14 P0-1). Les données de
// liste sont en cache serveur 1 h (unstable_cache, lib/catalogue-pages) : le HTML
// initial contient les liens vers les fiches et une pagination crawlable. Sans base
// (build, panne), la liste retombe sur le chargement client d'avant.
// s27 (30/11) : lecteur connecté, la liste selon sa session (celle de /api/jokes) est lue ici, sans cache, et
// rendue telle quelle : la liste n'est plus remplacée au montage (cartes qui changeaient d'ordre après
// l'affichage). Sans session (visiteur, moteurs) : HTML public d'avant, inchangé.
interface ListPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export async function generateMetadata({ searchParams }: ListPageProps): Promise<Metadata> {
  const page = parsePageParam(searchParams.page);
  const stats = await getContentStatsRounded();
  const prefix = stats.jokes > 0 ? `${stats.jokes}+ vannes` : "Des vannes";
  const title = "Vannes drôles : blagues courtes à ressortir";
  const description = `${prefix} drôles (blagues courtes) classées par situation : boulot, couple, soirées, famille, gaming. Chacune a sa chute et son décryptage pour apprendre à la placer.`;
  const url = listCanonical("/vannes", page);
  return {
    title,
    description,
    keywords: [
      "blague drôle",
      "blagues courtes",
      "vanne drôle",
      "blague du jour",
      "vannes à ressortir",
      "blagues entre amis",
      "blague courte drôle",
      "phrase drôle",
    ],
    alternates: { canonical: url },
    // SEO s21 : aperçu de partage propre à la page (og:url), au lieu de celui de l'accueil.
    ...pageShareMeta({ title, description, url }),
  };
}

const CARTE_SUITE_FERME = "rounded-lg border border-border bg-background-card p-4 transition-colors hover:border-accent-primary/40";
/**
 * v6 tour 1, arbitrage 1 : interrupteur ouvert, cartes « La suite » à filet (langue de l'accueil). Fermé : inchangées.
 * s26 (`docs/design/parcours-vannes-s26.md` §3.4, filet retiré le 18/11) : cadre neutre de 24 px, filet masqué par
 * classe (le `<span>` reste dans le HTML : page publique, seuls les attributs `class` changent).
 */
const carteSuite = () =>
  ESPACE_CLIENT_PUBLIE
    ? cn(CADRE_CARTE_NEUTRE, FILET_MASQUE, "block p-6 transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary")
    : CARTE_SUITE_FERME;
// s26 : titres de section à gauche, échelle de `typo.ts`, liens neutres soulignés (fermé : classes d'avant).
const titreSection = () => (ESPACE_CLIENT_PUBLIE ? TITRE_CARTE : "font-display mb-4 text-xl font-bold");
const titreSuite = () => (ESPACE_CLIENT_PUBLIE ? TEXTE_FORT : "font-display text-base font-bold text-text-primary");
const texteSuite = () => (ESPACE_CLIENT_PUBLIE ? cn(META, "mt-2") : "mt-1 text-sm text-text-secondary");
const LIEN_SEO_OUVERT = "text-text-primary underline underline-offset-2 hover:text-text-secondary";
const fortSeo = () => (ESPACE_CLIENT_PUBLIE ? "font-semibold text-text-primary" : "text-text-primary");

/**
 * v6 tour 2, point 11 : réponse validée par Thomas (`docs/copy/faq-vannes-filtres-v6-a-valider.md`), mot pour mot,
 * interrupteur ouvert seulement (filtres ouverts à tous, plus de pages thème au-dessus de la liste). Fermé : la
 * réponse d'aujourd'hui. Le même tableau nourrit l'affichage et le JSON-LD FAQ : les deux disent le même texte.
 */
const reponseTrouverVanne = () => (ESPACE_CLIENT_PUBLIE
  ? "Choisis une catégorie dans les filtres de la liste. Chaque vanne est rangée par contexte, pour que tu trouves en 3 secondes celle qui colle à ta situation plutôt que celle qui jette un froid. Avec Premium, mets tes préférées en favoris : tu les auras sous la main le jour J."
  : "Passe par les pages thème (boulot, couple, soirées, famille, gaming) ou, avec Premium, par les filtres. Chaque vanne est rangée par contexte, pour que tu trouves en 3 secondes celle qui colle à ta situation plutôt que celle qui jette un froid. Avec Premium, mets tes préférées en favoris : tu les auras sous la main le jour J.");

/** Page 1..N « Toutes » du lecteur connecté, selon sa session. Sans session ou base KO : null (chargement client). */
async function listeDuLecteur(page: number) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as { id?: string })?.id;
    if (!userId) return null;
    const liste = await listerVannes({ page, limit: JOKES_PAGE_SIZE }, await estPremium(userId));
    // Champs affichés seulement (le HTML ne porte ni les versions d'origine ni les marques de relecture).
    const jokes = liste.jokes.map((j) => ({
      id: j.id,
      content: j.content,
      punchline: j.punchline,
      category: String(j.category),
      type: String(j.type),
      maturityLevel: j.maturityLevel,
      comedyTechnique: j.comedyTechnique,
      techniqueExplanation: j.techniqueExplanation,
      howToApply: j.howToApply,
    }));
    return { jokes, pagination: liste.pagination, limited: liste.limited, totalReal: liste.totalReal };
  } catch (error) {
    console.error("[vannes] liste du lecteur indisponible", error);
    return null;
  }
}

const vannesFaqs = () => [
  {
    question: "Comment trouver la bonne vanne pour une situation ?",
    answer: reponseTrouverVanne(),
  },
  {
    question: "Comment retenir une blague pour la ressortir au bon moment ?",
    answer:
      "Le truc, c’est la répétition espacée : tu lis une vanne le matin et tu essaies de la ressortir dans la journée. Avec Premium, tes favoris te servent de carnet à relire de temps en temps. À force de la répéter, elle sort toute seule, et de préférence au bon moment.",
  },
  {
    question: "Est-ce que les vannes sont adaptées à toutes les situations ?",
    answer:
      "Chaque vanne est rangée par catégorie et passe le Test Stand-Up : « est-ce que je peux la sortir ce soir et faire rire ? ». Rien de vulgaire, pas de grille-pain qui parle tout seul, pas de jeux de mots forcés : seulement des vannes qu’on peut sortir entre potes ou au boulot sans que la pièce se refroidisse.",
  },
];

export default async function VannesPage({ searchParams }: ListPageProps) {
  const page = parsePageParam(searchParams.page);
  const faqs = vannesFaqs();
  // Recherche `?q=` : filtrée côté client (API), pas de liste serveur à remplacer.
  const hasQuery = typeof searchParams.q === "string" && searchParams.q.length > 0;
  const [stats, listPage, listeLecteur] = await Promise.all([
    getContentStatsRounded(),
    hasQuery ? Promise.resolve(null) : getJokesPage(page),
    hasQuery ? Promise.resolve(null) : listeDuLecteur(page),
  ]);
  // Page hors catalogue (?page=999) : 404 plutôt qu'une liste vide indexable.
  if (listPage && page > Math.max(1, listPage.totalPages)) notFound();
  // Pas de chiffre de repli inventé (ex-200) : base KO = numberOfItems omis.
  const jokeCount = stats.jokes;
  const jokeLabel = stats.jokes > 0 ? `${stats.jokes}+` : "Des";
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Accueil", url: "https://deviens-marrant.fr" },
          { name: "Vannes", url: "https://deviens-marrant.fr/vannes" },
        ])}
      />
      {/* FAQ balisée une seule fois (page 1), pas sur chaque page de pagination. */}
      {page === 1 && <JsonLd data={buildFaqJsonLd(faqs)} />}
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: `${jokeLabel} vannes drôles à ressortir ce soir`,
          description: `${jokeLabel} vannes classées par situation (boulot, couple, soirées, famille, gaming), chacune avec sa chute et son décryptage pour que tu saches la replacer au bon moment.`,
          url: "https://deviens-marrant.fr/vannes",
          numberOfItems: jokeCount,
          relatedArticles: [
            { title: "Comment devenir drôle : 5 piliers et un plan sur 30 jours", url: "https://deviens-marrant.fr/blog/comment-devenir-drole" },
            { title: "5 erreurs qui tuent tes blagues", url: "https://deviens-marrant.fr/blog/erreurs-blagues" },
          ],
        })}
      />
      {/* Décision de Thomas du 15/11, interrupteur de l'espace ouvert : page de premier niveau, plus de fil d'Ariane
          visible (la bande des rubriques montre la rubrique active) ; BreadcrumbList ci-dessus conservé. Fermé : inchangé. */}
      {!ESPACE_CLIENT_PUBLIE && (
        <nav aria-label="Fil d’Ariane" className="mb-4 text-sm text-text-muted">
          <Link href="/" className="hover:text-text-primary max-md:py-3.5">Accueil</Link>
          <span className="mx-2">/</span>
          <span className="text-text-secondary">Vannes</span>
        </nav>
      )}
      {/* v6 tour 2, point 11 (interrupteur ouvert) : page publique à hero, en-tête centré comme l'accueil (même H1 et
          même chapô que `PageHeader`, chapô en colonne `max-w-2xl` centrée). Fermé : `PageHeader`, inchangé. */}
      {ESPACE_CLIENT_PUBLIE ? (
        // s26 (`docs/design/parcours-vannes-s26.md` §3.1 et §3.5) : titre blanc à gauche (échelle `typo.ts`), chapô en
        // `TEXTE`, plus de centrage. La carte d'offre du hero (8/4) demandait un élément nouveau : non ajoutée (HTML
        // serveur public : classes seules) ; l'offre reste le bouton de l'en-tête.
        <header className="mb-6 lg:max-w-[66%]" data-vannes-entete="">
          <h1 className={TITRE_PAGE}>Vannes drôles à ressortir ce soir, pas trois jours plus tard</h1>
          <p className={cn(TEXTE, "mt-4 max-w-xl")}>
            {/* Relecture des captures nav s24 (ux F3) : la phrase de vente n'est plus montrée à l'abonné (masquée dans
                le navigateur ; HTML serveur et visiteur inchangés). */}
            Boulot, couple, soirées, famille, gaming&nbsp;: choisis ta situation, clique pour révéler la chute.{" "}
            <MasqueSiPremium>{"Avec Premium, tu gardes tes préférées sous le coude. "}</MasqueSiPremium>
            La théorie, c’est bien. Avoir une vanne prête au moment où tout le monde te regarde, c’est mieux.
          </p>
        </header>
      ) : (
      <PageHeader
        title={<>Vannes drôles à ressortir ce soir, pas trois jours plus tard</>}
        lead={
          // Fermé : le chapô d'aujourd'hui, au caractère près.
          (
            <>
              Boulot, couple, soirées, famille, gaming&nbsp;: choisis ta situation, clique
              pour révéler la chute. Avec Premium, tu gardes tes préférées sous le coude. La
              théorie, c’est bien. Avoir une vanne prête au moment où tout le
              monde te regarde, c’est mieux.
            </>
          )
        }
      />
      )}
      {/* Pages thème (lot S3b s14) : liens serveur, visibles aussi sans abonnement. Revue visuelle s21
          (R04) : masquées pour l'abonné, qui a déjà la rangée de filtres de la liste (une seule rangée
          visible) ; le HTML du serveur (sans session) les garde pour les moteurs. */}
      {/* Décision de Thomas du 14/11, interrupteur de l'espace ouvert : une seule rangée de catégories pour tous, celle
          de la liste ; ces liens ne sont plus montrés au-dessus (les pages thème restent liées par le sitemap, les
          articles et leurs propres pages). Fermé : comme avant. */}
      {!ESPACE_CLIENT_PUBLIE && (
        <MasqueSiPremium>
          <VannesThemeNav />
        </MasqueSiPremium>
      )}

      <Suspense fallback={null}>
        <VannesList initialData={listPage} initialPage={page} listeLecteur={listeLecteur} />
      </Suspense>

      {/* FAQ SEO */}
      {/* Accordéon fermé (passe UX s12, T19) : le contenu reste dans le DOM pour le SEO. */}
      <section className={ESPACE_CLIENT_PUBLIE ? "mt-12 border-t border-border pt-12" : "mt-12 border-t border-border pt-8"}>
        {/* v6 tour 2, point 11 : interrupteur ouvert, FAQ en colonne centrée et titre centré (FAQ de l'accueil).
            s26 : FAQ en 4/8 (titre à gauche, questions à droite) ; mêmes questions, même JSON-LD. */}
        <FaqSection items={faqs} align={ESPACE_CLIENT_PUBLIE ? "center" : "left"} disposition={ESPACE_CLIENT_PUBLIE ? "split" : undefined} />
      </section>

      {/* Contenu SEO — pourquoi nos vannes */}
      {/* v6 tour 2, point 11 : interrupteur ouvert, titre de section centré comme l'accueil et texte dans une colonne
          `max-w-3xl` centrée (remplace les deux colonnes du tour 1 : plus de vide d'un seul côté). Fermé : inchangé. */}
      {/* s26 (§3.4) : titre à gauche, un paragraphe par colonne dès 1024 px (3 colonnes), liens neutres soulignés. */}
      <section className={ESPACE_CLIENT_PUBLIE ? "mt-12 border-t border-border pt-12" : "mt-12 border-t border-border pt-8"}>
        <h2 className={titreSection()}>Pourquoi ces vannes sont différentes</h2>
        <div className={ESPACE_CLIENT_PUBLIE ? cn("mt-6 grid gap-6 lg:grid-cols-3", TEXTE) : "max-w-3xl space-y-3 text-sm text-text-secondary"}>
          <p>
            Chaque vanne de notre catalogue passe le <strong className={fortSeo()}>Test Stand-⁠Up</strong> : «&nbsp;est-⁠ce que je peux la sortir ce soir et faire rire ?&nbsp;» Si la réponse est non, elle n’est pas sur le site. Pas de blagues Carambar, pas de grille-⁠pain qui parle tout seul, pas de jeux de mots qui nécessitent un doctorat en linguistique.
          </p>
          <p>
            Nos vannes sont classées par situation (<strong className={fortSeo()}>boulot, couple, soirées, famille, gaming</strong>) pour que tu trouves en 3 secondes celle qui colle à ton contexte. Tu veux comprendre <Link href="/blog/comment-devenir-drole" className={ESPACE_CLIENT_PUBLIE ? LIEN_SEO_OUVERT : "text-accent-link underline underline-offset-2"}>comment devenir drôle</Link> ? Commence par avoir 5 vannes prêtes à dégainer.
          </p>
          <p>
            Tu veux aller plus loin ? Apprends à <Link href="/blog/comment-raconter-une-blague-sans-la-rater" className={ESPACE_CLIENT_PUBLIE ? LIEN_SEO_OUVERT : "text-accent-link underline underline-offset-2"}>raconter une blague sans la massacrer</Link> ou découvre les <Link href="/blog/erreurs-blagues" className={ESPACE_CLIENT_PUBLIE ? LIEN_SEO_OUVERT : "text-accent-link underline underline-offset-2"}>5 erreurs qui tuent tes blagues</Link>.
          </p>
        </div>
      </section>

      {/* Cross-linking SEO */}
      <nav className={ESPACE_CLIENT_PUBLIE ? "mt-12 border-t border-border pt-12" : "mt-12 border-t border-border pt-8"}>
        <h2 className={titreSection()}>La suite, si tu as pris goût</h2>
        <div className={ESPACE_CLIENT_PUBLIE ? "mt-6 grid gap-6 md:grid-cols-3" : "grid gap-4 sm:grid-cols-3"}>
          <Link href="/conseils" className={carteSuite()}>
            {ESPACE_CLIENT_PUBLIE && <FiletCarte />}
            <h3 className={titreSuite()}>Techniques de répartie</h3>
            <p className={texteSuite()}>{stats.tips > 0 ? `${stats.tips}+` : "Des dizaines de"} techniques concrètes pour avoir de la répartie et placer tes vannes au bon moment.</p>
          </Link>
          <Link href="/videos" className={carteSuite()}>
            {ESPACE_CLIENT_PUBLIE && <FiletCarte />}
            <h3 className={titreSuite()}>Vidéos stand-⁠up analysées</h3>
            <p className={texteSuite()}>Regarde comment les pros de la scène construisent leurs blagues.</p>
          </Link>
          <Link href="/blog/timing-humour" className={carteSuite()}>
            {ESPACE_CLIENT_PUBLIE && <FiletCarte />}
            <h3 className={titreSuite()}>Timing : bide ou carton, même vanne</h3>
            <p className={texteSuite()}>Le silence juste avant la chute fait la moitié du travail. Encore faut-⁠il savoir combien de temps le tenir.</p>
          </Link>
        </div>
      </nav>
    </>
  );
}
