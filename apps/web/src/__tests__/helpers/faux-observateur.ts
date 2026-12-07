/**
 * IntersectionObserver simulé (jsdom n'en a pas) : `installerFauxObservateur()` dans un `beforeEach`,
 * `retirerFauxObservateur()` dans l'`afterEach`. `voir(element, ratio)` signale l'élément visible à `ratio`
 * à tous les observateurs qui le suivent ; `voirTout(ratio)` à tous les éléments observés et encore suivis.
 */
import { act } from "@testing-library/react";

type Rappel = (entrees: Array<Partial<IntersectionObserverEntry>>) => void;
type Suivi = { rappel: Rappel; element: Element; observateur: FauxObservateur };

export const observes: Suivi[] = [];

export class FauxObservateur {
  deconnecte = false;
  constructor(private rappel: Rappel) {}
  observe(element: Element) {
    observes.push({ rappel: this.rappel, element, observateur: this });
  }
  disconnect() {
    this.deconnecte = true;
  }
  unobserve() {}
  takeRecords() {
    return [];
  }
}

export function installerFauxObservateur() {
  observes.length = 0;
  (global as unknown as { IntersectionObserver: unknown }).IntersectionObserver = FauxObservateur;
}

export function retirerFauxObservateur() {
  observes.length = 0;
  delete (global as unknown as { IntersectionObserver?: unknown }).IntersectionObserver;
}

const entree = (ratio: number): Partial<IntersectionObserverEntry> => ({
  isIntersecting: ratio > 0,
  intersectionRatio: ratio,
  intersectionRect: { height: 0 } as DOMRectReadOnly,
});

export function voir(element: Element, ratio = 1) {
  act(() => {
    observes.filter((o) => o.element === element && !o.observateur.deconnecte).forEach((o) => o.rappel([entree(ratio)]));
  });
}

export function voirTout(ratio = 1) {
  act(() => {
    observes.filter((o) => !o.observateur.deconnecte).forEach((o) => o.rappel([entree(ratio)]));
  });
}
