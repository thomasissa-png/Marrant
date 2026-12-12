import numeros from "@/data/lettre/numeros.json";
import { LETTRE_EXTRAITS } from "@/config/textes/conversion-chantiers-1-2";

/**
 * Chantier 2 (12/12) : extrait du dernier numéro envoyé pour le bloc lettre unique (spec §4.5,
 * textes §3.2). Règle :
 *  - dernier numéro dont l'envoi prévu (`envoiPrevu` de `numeros.json`) est passé à `now`, s'il a un
 *    extrait validé (`LETTRE_EXTRAITS`) : à ajouter avant le 07/01/2027 (numéro 3), sinon pas d'extrait ;
 *  - la réplique doit figurer à l'identique dans le `corps` du numéro (jamais d'extrait retouché) ;
 *  - aucun candidat : pas d'extrait (le bloc se replie sur titre, accroche et formulaire). Jamais inventé.
 * Le numéro 2 est parti le 03/12/2026 (journal Resend, `docs/qa/lettre-test-production-2026-12-12.md`).
 * Rendu serveur (ISR de la page article), aucune requête.
 */
interface NumeroStocke {
  numero: number;
  envoiPrevu: string;
  corps: string;
}

export interface ExtraitLettre {
  numero: number;
  introduction: string;
  replique: string;
}

export function extraitDernierNumero(
  now: Date = new Date(),
  stock: readonly NumeroStocke[] = numeros as NumeroStocke[],
  extraits: readonly ExtraitLettre[] = LETTRE_EXTRAITS,
): ExtraitLettre | null {
  const partis = stock
    .filter((n) => {
      const envoi = Date.parse(n.envoiPrevu);
      return Number.isFinite(envoi) && envoi <= now.getTime();
    })
    .sort((a, b) => b.numero - a.numero);
  // Seul le DERNIER numéro parti compte (« Dans le dernier numéro ») : sans extrait validé pour lui, pas
  // d'extrait du tout plutôt qu'un numéro plus ancien présenté comme le dernier.
  const dernier = partis[0];
  if (!dernier) return null;
  const extrait = extraits.find((e) => e.numero === dernier.numero);
  return extrait && dernier.corps.includes(extrait.replique) ? extrait : null;
}
