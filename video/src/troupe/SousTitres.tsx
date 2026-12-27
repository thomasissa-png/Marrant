import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {POLICE} from '../commun/polices';

// Texte géant, mot par mot avec la voix. Zone sûre commune TikTok / Instagram : x 70 à 930, y 240 à 1470.
export type Mot = {mot: string; debut: number; fin: number};
export const SUR = {gauche: 70, droite: 930, haut: 240, bas: 1470};
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LARGEUR = SUR.droite - SUR.gauche;
const cote = (s: string, t: number) => s.length * 0.56 * t; // Plus Jakarta Sans 800, estimation haute

type Bloc = {mots: Mot[]; phrase: number; lignes: Mot[][]; taille: number};

// 2 à 4 mots par écran, deux lignes au plus, jamais à cheval sur deux phrases ni sur une ponctuation, jamais un mot orphelin si on peut l'éviter.
export const decouperBlocs = (phrases: Mot[][], etiquette: number): Bloc[] => {
  const blocs: Bloc[] = [];
  phrases.forEach((ph, phrase) => {
    let segment: Mot[] = [];
    // « Ça, c'est ce qu'on appelle | le timing. » : le nom de la technique a son écran à lui
    const nom = phrase === etiquette ? ph.findIndex((m) => m.mot === 'appelle') : -1;
    ph.forEach((m, i) => {
      segment.push(m);
      if ((/[,.:!?…»]$/.test(m.mot) && segment.length >= 2) || i === ph.length - 1 || i === nom) {
        if (nom >= 0 && i > nom) blocs.push({mots: segment, phrase, lignes: [segment], taille: Math.min(150, Math.floor((LARGEUR - 90) / cote(segment.map((x) => x.mot).join(' '), 0.9)))});
        else couper(segment).forEach((mots) => blocs.push({mots, phrase, ...mettreEnLignes(mots)}));
        segment = [];
      }
    });
  });
  return blocs;
};

const couper = (mots: Mot[]): Mot[][] => {
  const n = mots.length;
  const cout: number[] = [0, ...Array(n).fill(Infinity)];
  const dep: number[] = Array(n + 1).fill(0);
  for (let j = 1; j <= n; j++)
    for (let i = Math.max(0, j - 4); i < j; i++) {
      const long = mots.slice(i, j).map((x) => x.mot).join(' ').length;
      if (long > 21 && j - i > 1) continue;
      // un bloc court passe trop vite, un petit mot de liaison ne finit pas un écran
      const c = cout[i] + (18 - long) ** 2 + (j - i === 1 ? 60 : 0) + (j < n && mots[j - 1].mot.length <= 2 ? 40 : 0) + 20;
      if (c < cout[j]) [cout[j], dep[j]] = [c, i];
    }
  const sortie: Mot[][] = [];
  for (let j = n; j > 0; j = dep[j]) sortie.unshift(mots.slice(dep[j], j));
  return sortie;
};

const mettreEnLignes = (mots: Mot[]) => {
  let mieux = {taille: 0, lignes: [mots]};
  for (let c = 0; c < mots.length; c++) {
    const lignes = c === 0 ? [mots] : [mots.slice(0, c), mots.slice(c)];
    const max = Math.max(...lignes.map((l) => cote(l.map((x) => x.mot).join(' '), 1)));
    const taille = Math.min(172, Math.floor(LARGEUR / max));
    if (c === 0 && taille >= 135) return {taille, lignes}; // une seule ligne dès qu'elle reste géante : elle dégage les visages
    if (taille > mieux.taille) mieux = {taille, lignes};
  }
  return mieux;
};

export const SousTitres: React.FC<{phrases: Mot[][]; fps: number; decalage: number; haut?: number; etiquette: number}> = ({phrases, fps, decalage, haut = SUR.haut + 20, etiquette}) => {
  const f = useCurrentFrame();
  const im = (s: number) => decalage + Math.round(s * fps);
  const blocs = decouperBlocs(phrases, etiquette);
  let i = 0;
  blocs.forEach((b, k) => {
    if (f >= im(b.mots[0].debut) - 1) i = k;
  });
  const b = blocs[i];
  const t0 = i === 0 ? -20 : im(b.mots[0].debut) - 1;
  const pop = interpolate(f, [t0, t0 + 3, t0 + 7], [0.86, 1.04, 1], cl);
  const dernier = b.phrase === etiquette && i === blocs.map((x) => x.phrase).lastIndexOf(etiquette);
  return (
    <div style={{position: 'absolute', left: SUR.gauche, top: haut, width: LARGEUR, textAlign: 'center', fontFamily: POLICE, fontWeight: 800, fontSize: b.taille, lineHeight: 1.12, letterSpacing: '-0.03em', transform: `scale(${pop})`, transformOrigin: '50% 40%'}}>
      {b.lignes.map((l, j) => (
        <div key={j} style={{whiteSpace: 'nowrap', ...(dernier ? {display: 'inline-block', background: '#8B5CF6', padding: '0.06em 0.28em 0.14em', borderRadius: '0.28em'} : {})}}>
          {l.map((m, k) => {
            const n = b.lignes.slice(0, j).reduce((s, x) => s + x.length, 0) + k;
            const d = im(m.debut) - 1;
            const suivant = b.mots[n + 1] ? im(b.mots[n + 1].debut) - 1 : d + 14;
            // L'écran s'affiche entier et le mot dit passe en jaune ; seule la chute se découvre mot à mot, jamais avant la voix.
            const dit = dernier || b.phrase !== etiquette - 1 || f >= d;
            const actif = f >= d && f < suivant;
            const style: React.CSSProperties = dernier
              ? {color: '#FFFFFF'}
              : actif
                // le mot dit porte la pastille violette de nos posts : lisible sur le noir comme sur un personnage violet
                ? {color: '#FFFFFF', background: '#8B5CF6', borderRadius: '0.2em', boxShadow: '0 0 0 6px #0D0D0D'}
                : {color: '#FFFFFF', WebkitTextStroke: '14px #0D0D0D', paintOrder: 'stroke fill', textShadow: '0 8px 0 #0D0D0D, 0 14px 30px rgba(0,0,0,0.45)'};
            return (
              <React.Fragment key={k}>
                {k ? ' ' : ''}
                <span style={{display: 'inline-block', lineHeight: 0.98, ...(dernier ? {} : {padding: '0.01em 0.09em 0.11em', margin: '0 -0.09em'}), ...style, opacity: dit ? 1 : 0}}>{m.mot}</span>
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};
