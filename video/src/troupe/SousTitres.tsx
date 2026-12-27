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

// 2 à 4 mots par écran, deux lignes au plus, jamais à cheval sur deux phrases.
export const decouperBlocs = (phrases: Mot[][]): Bloc[] => {
  const blocs: Bloc[] = [];
  phrases.forEach((ph, phrase) => {
    let cour: Mot[] = [];
    const long = (m: Mot[]) => m.map((x) => x.mot).join(' ').length;
    const poser = () => {
      if (cour.length) blocs.push({mots: cour, phrase, ...mettreEnLignes(cour)});
      cour = [];
    };
    ph.forEach((m, i) => {
      if (cour.length && (cour.length >= 4 || long([...cour, m]) > 19)) poser();
      cour.push(m);
      const reste = ph.length - i - 1;
      if (/[,.:!?…»]$/.test(m.mot) && (cour.length >= 2 || reste === 0)) poser();
    });
    poser();
  });
  return blocs;
};

const mettreEnLignes = (mots: Mot[]) => {
  let mieux = {taille: 0, lignes: [mots]};
  for (let c = 0; c < mots.length; c++) {
    const lignes = c === 0 ? [mots] : [mots.slice(0, c), mots.slice(c)];
    const max = Math.max(...lignes.map((l) => cote(l.map((x) => x.mot).join(' '), 1)));
    const taille = Math.min(168, Math.floor(LARGEUR / max));
    if (taille > mieux.taille) mieux = {taille, lignes};
  }
  return mieux;
};

export const SousTitres: React.FC<{phrases: Mot[][]; fps: number; decalage: number; haut?: number; etiquette: number}> = ({phrases, fps, decalage, haut = SUR.haut + 40, etiquette}) => {
  const f = useCurrentFrame();
  const im = (s: number) => decalage + Math.round(s * fps);
  const blocs = decouperBlocs(phrases);
  let i = 0;
  blocs.forEach((b, k) => {
    if (f >= im(b.mots[0].debut) - 1) i = k;
  });
  const b = blocs[i];
  const t0 = i === 0 ? -20 : im(b.mots[0].debut) - 1;
  const pop = interpolate(f, [t0, t0 + 3, t0 + 7], [0.86, 1.04, 1], cl);
  const dernier = b.phrase === etiquette && i === blocs.map((x) => x.phrase).lastIndexOf(etiquette);
  return (
    <div style={{position: 'absolute', left: SUR.gauche, top: haut, width: LARGEUR, textAlign: 'center', fontFamily: POLICE, fontWeight: 800, fontSize: b.taille, lineHeight: 1.04, letterSpacing: '-0.03em', transform: `scale(${pop})`, transformOrigin: '50% 40%'}}>
      {b.lignes.map((l, j) => (
        <div key={j} style={{whiteSpace: 'nowrap'}}>
          {l.map((m, k) => {
            const n = b.lignes.slice(0, j).reduce((s, x) => s + x.length, 0) + k;
            const d = im(m.debut) - 1;
            const suivant = b.mots[n + 1] ? im(b.mots[n + 1].debut) - 1 : d + 14;
            const dit = f >= d || (i === 0 && f < 6); // tout le premier écran est lisible sur la couverture
            const actif = f >= d && f < suivant;
            const style: React.CSSProperties = dernier
              ? {color: '#1B0B3B', background: '#C4B1FF', padding: '0.04em 0.24em 0.1em', borderRadius: '0.24em', display: 'inline-block'}
              : {color: actif ? '#FFD84D' : '#FFFFFF', WebkitTextStroke: '14px #150A26', paintOrder: 'stroke fill', textShadow: '0 8px 0 #150A26, 0 14px 30px rgba(0,0,0,0.45)'};
            return (
              <React.Fragment key={k}>
                {k ? ' ' : ''}
                <span style={{...style, opacity: dit ? 1 : 0}}>{m.mot}</span>
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};
