import { ESPACE_CLIENT_PUBLIE } from "@/config/espace-client";
import type { Metadata } from "next";
import { pageShareMeta } from "@/lib/seo-meta";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { FaqSection } from "@/components/home/faq-section";
import { VideosGrid } from "@/components/videos/videos-grid";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildCollectionPageJsonLd,
} from "@/components/seo/json-ld";
import { getContentStatsRounded } from "@/lib/content-stats-server";
import { PageHeader } from "@/components/layout/page-header";
import { getVideosPageDuJour, VIDEOS_PAGE_SIZE } from "@/lib/catalogue-pages";
import { listCanonical, parsePageParam } from "@/lib/list-pagination";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { estPremium } from "@/lib/vannes-liste";
import { listerVideos } from "@/lib/videos-liste";

// Stratégie de rendu : SSR (lecture de `?page=N`, lot S1 s14 P0-1). Les données de
// liste sont en cache serveur 1 h (unstable_cache, lib/catalogue-pages) : le HTML
// initial contient les liens vers les fiches et une pagination crawlable. Sans base
// (build, panne), la liste retombe sur le chargement client d'avant.
// s27 (30/11, recos suivies par Thomas) : la vidéo du jour est en tête de la page 1 dès le HTML (lue hors cache,
// `getVideosPageDuJour`) ; lecteur connecté, sa liste (celle de /api/videos) est lue ici, sans cache, et n'est plus
// remplacée au montage. Visiteur : la liste gratuite reste chargée au montage (3 vidéos, mêmes premières cartes).
interface ListPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export async function generateMetadata({ searchParams }: ListPageProps): Promise<Metadata> {
  const page = parsePageParam(searchParams.page);
  const stats = await getContentStatsRounded();
  const videos = stats.videos > 0 ? `${stats.videos}+ vidéos` : "Des dizaines de vidéos";
  const title = "Stand-up analysé : les techniques des pros";
  const description = `${videos} de stand-up en français décortiquées technique par technique, avec un défi concret pour réutiliser le procédé.`;
  const url = listCanonical("/videos", page);
  return {
    title,
    description,
    keywords: [
      "stand-up français",
      "vidéos humour analysées",
      "techniques stand-up",
      "analyse stand-up",
      "apprendre humour vidéo",
    ],
    alternates: { canonical: url },
    // SEO s21 : aperçu de partage propre à la page (og:url), au lieu de celui de l'accueil.
    ...pageShareMeta({ title, description, url }),
  };
}

const videosFaqs = [
  {
    question: "Comment apprendre l’humour en regardant des vidéos de stand-up ?",
    answer:
      "Chaque vidéo est annotée avec la technique utilisée par l’humoriste : timing, autodérision, observation, storytelling, absurde. Tu regardes le passage, tu repères le mécanisme comique, puis tu fais l’exercice proposé pour le tester dans ta vie. À la fin, tu ne sais plus seulement que c’était drôle : tu sais pourquoi.",
  },
  {
    question: "Quels styles de stand-up sont analysés sur deviens-marrant.fr ?",
    answer:
      "On décortique les meilleurs passages de pros de la scène francophone, avec des styles très différents : observation, storytelling, absurde, autodérision. Chaque vidéo est sélectionnée pour sa valeur pédagogique, pas juste parce qu’elle est drôle.",
  },
  {
    question: "C’est quoi la différence avec juste regarder YouTube ?",
    answer:
      "YouTube te montre des humoristes ; ici, on te montre comment ils s’y prennent. Chaque vidéo arrive avec les points clés à retenir et un défi concret à tester aujourd’hui. Et avec ta série et tes XP, tu tiens sur la durée, y compris les semaines où tu as moins envie.",
  },
];

/** Page 1..N « Tous / Toutes » du lecteur connecté, selon sa session. Sans session ou base KO : null (chargement client). */
async function listeDuLecteur(page: number) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as { id?: string })?.id;
    if (!userId) return null;
    const liste = await listerVideos({ page, limit: VIDEOS_PAGE_SIZE }, await estPremium(userId));
    // Champs affichés seulement.
    const videos = liste.videos.map((v) => ({
      id: v.id,
      youtubeId: v.youtubeId,
      title: v.title,
      channelName: v.channelName,
      duration: v.duration,
      category: String(v.category),
      difficulty: String(v.difficulty),
      description: v.description,
      technique: v.technique,
      learnings: v.learnings,
      exercise: v.exercise,
    }));
    return { videos, pagination: liste.pagination, limited: liste.limited, totalReal: liste.totalReal };
  } catch (error) {
    console.error("[videos] liste du lecteur indisponible", error);
    return null;
  }
}

export default async function VideosPage({ searchParams }: ListPageProps) {
  const page = parsePageParam(searchParams.page);
  // Recherche `?q=` : filtrée côté client (API), pas de liste serveur à remplacer.
  const hasQuery = typeof searchParams.q === "string" && searchParams.q.length > 0;
  const [stats, listPage, listeLecteur] = await Promise.all([
    getContentStatsRounded(),
    hasQuery ? Promise.resolve(null) : getVideosPageDuJour(page),
    hasQuery ? Promise.resolve(null) : listeDuLecteur(page),
  ]);
  // Page hors catalogue (?page=999) : 404 plutôt qu'une liste vide indexable.
  if (listPage && page > Math.max(1, listPage.totalPages)) notFound();
  // Pas de chiffre de repli inventé (ex-60) : base KO = numberOfItems omis (comme /vannes).
  const videoCount = stats.videos;
  const videoLabel = stats.videos > 0 ? `${stats.videos}+ vidéos` : "des dizaines de vidéos";
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Accueil", url: "https://deviens-marrant.fr" },
          { name: "Vidéos", url: "https://deviens-marrant.fr/videos" },
        ])}
      />
      {/* FAQ balisée une seule fois (page 1), pas sur chaque page de pagination. */}
      {page === 1 && <JsonLd data={buildFaqJsonLd(videosFaqs)} />}
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: "Stand-up analysé : les techniques des pros",
          description: `${videoLabel} de stand-up en français décortiquées technique par technique, avec un défi concret pour réutiliser le procédé.`,
          url: "https://deviens-marrant.fr/videos",
          numberOfItems: videoCount,
          relatedArticles: [
            { title: "Timing humour : le secret de la blague", url: "https://deviens-marrant.fr/blog/timing-humour" },
            { title: "Comment devenir drôle : 5 piliers et un plan sur 30 jours", url: "https://deviens-marrant.fr/blog/comment-devenir-drole" },
          ],
        })}
      />
      {/* Navigation v6 : fil d'Ariane visible retiré au premier niveau (la bande montre la rubrique), BreadcrumbList gardé. */}
      {!ESPACE_CLIENT_PUBLIE && (
        <nav aria-label="Fil d’Ariane" className="mb-4 text-sm text-text-muted">
          <Link href="/" className="hover:text-text-primary max-md:py-3.5">Accueil</Link>
          <span className="mx-2">/</span>
          <span className="text-text-secondary">Vidéos</span>
        </nav>
      )}
      <PageHeader
        title={<>Apprends à être drôle en piquant leur mécanique aux meilleurs humoristes</>}
        lead={
          <>
            Chaque pro de la scène a sa mécanique : on décortique leurs
            meilleurs passages. Chaque vidéo est annotée avec la
            technique utilisée : timing, autodérision, observation, storytelling.
            Tu regardes, tu comprends le mécanisme, tu le reproduis.
          </>
        }
      />

      <Suspense fallback={null}>
        <VideosGrid initialData={listPage} initialPage={page} listeLecteur={listeLecteur} />
      </Suspense>

      {/* FAQ SEO */}
      {/* Revue visuelle s21 : même FAQ que /vannes (accordéon, pleine colonne ; contenu dans le DOM pour le SEO). */}
      <section className="mt-12 border-t border-border pt-8">
        <FaqSection items={videosFaqs} align="left" />
      </section>

      {/* Contenu SEO — methode pedagogique */}
      <section className="mt-12 border-t border-border pt-8">
        <h2 className="font-display mb-4 text-xl font-bold">Notre méthode : regarder, comprendre, reproduire</h2>
        <div className="max-w-3xl space-y-3 text-sm text-text-secondary">
          <p>
            Entre regarder du stand-⁠up sur YouTube et apprendre le stand-⁠up, il y a une étape : <strong className="text-text-primary">l’analyse technique</strong>. Chaque vidéo est annotée avec la technique utilisée : timing, escalade comique, callback, fausse piste. Tu comprends le <em>pourquoi</em> du rire.
          </p>
          <p>
            Après chaque vidéo, un <strong className="text-text-primary">défi concret</strong> te fait pratiquer la technique dans ta vie. C’est comme ça que <Link href="/blog/comment-devenir-drole" className="text-accent-link underline underline-offset-2">tu deviens drôle</Link> : pas en regardant, en faisant.
          </p>
          <p>
            Tu veux comprendre comment <strong className="text-text-primary">les pros de la scène</strong> maîtrisent leurs silences ? Lis notre décryptage du <Link href="/blog/timing-humour" className="text-accent-link underline underline-offset-2">timing en humour</Link>. Et pour les techniques de <Link href="/blog/comment-avoir-de-la-repartie" className="text-accent-link underline underline-offset-2">répartie</Link>, nos 10 techniques expliquées sont un bon complément.
          </p>
        </div>
      </section>

      {/* Cross-linking SEO */}
      <nav className="mt-12 border-t border-border pt-8">
        <h2 className="font-display mb-4 text-xl font-bold">Et maintenant, à toi de jouer</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/vannes" className="rounded-lg border border-border bg-background-card p-4 transition-colors hover:border-accent-primary/40">
            <h3 className="text-sm font-semibold text-text-primary">{stats.jokes > 0 ? `${stats.jokes}+` : "Des"} vannes drôles</h3>
            <p className="mt-1 text-xs text-text-secondary">Passe à la pratique avec des vannes prêtes à ressortir dès ce soir.</p>
          </Link>
          <Link href="/conseils" className="rounded-lg border border-border bg-background-card p-4 transition-colors hover:border-accent-primary/40">
            <h3 className="text-sm font-semibold text-text-primary">{stats.tips > 0 ? `${stats.tips}+` : "Des dizaines de"} techniques de répartie</h3>
            <p className="mt-1 text-xs text-text-secondary">Les techniques des pros, ramenées à la taille d’une pause café.</p>
          </Link>
          <Link href="/blog/erreurs-blagues" className="rounded-lg border border-border bg-background-card p-4 transition-colors hover:border-accent-primary/40">
            <h3 className="text-sm font-semibold text-text-primary">5 erreurs qui tuent tes blagues</h3>
            <p className="mt-1 text-xs text-text-secondary">Les erreurs qui plombent une vanne avant même la chute, et comment les éviter.</p>
          </Link>
        </div>
      </nav>
    </>
  );
}
