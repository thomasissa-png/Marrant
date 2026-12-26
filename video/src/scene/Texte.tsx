import React from 'react';
import {interpolate, Easing} from 'remotion';
import {POLICE} from '../commun/polices';
import {decouper} from './temps';

// Typographie française au rendu : apostrophe courbe, espaces fines insécables avant ; : ! ? » et après «.
export const typo = (s: string) =>
  s
    .replace(/'/g, '’')
    .replace(/ ([;:!?»])/g, ' $1')
    .replace(/« /g, '« ');

// Taille la plus grande qui tient dans le cadre, avec les lignes calculées (largeur d'un signe ≈ 0,48 em en 800).
// Une phrase qui se termine ouvre une nouvelle ligne. Rendu ligne par ligne : la coupe affichée est celle-ci.
export const ajuster = (texte: string, largeur: number, hauteur: number, min: number, max: number, interligne: number, maxLignes = 9) => {
  const m = decouper(texte);
  const couper = (t: number) => {
    const l = (s: string) => s.length * 0.48 * t;
    const lignes: string[][] = [[]];
    m.forEach((mot, i) => {
      const cour = lignes[lignes.length - 1];
      if (cour.length && l([...cour, mot].join(' ')) > largeur) lignes.push([mot]);
      else cour.push(mot);
      if (i < m.length - 1 && /[.!?…]$/.test(mot)) lignes.push([]);
    });
    // pas de petit mot orphelin en bout de ligne (« mon », « de ») sauf en dernière ligne
    const orphelin = lignes.slice(0, -1).some((li) => li.length === 1 && li[0].length <= 3);
    return {lignes, ok: !orphelin && Math.max(...m.map(l)) <= largeur && lignes.length <= maxLignes && lignes.length * t * interligne <= hauteur};
  };
  for (let t = max; t > min; t -= 2) {
    const r = couper(t);
    if (r.ok) return {taille: t, lignes: r.lignes};
  }
  return {taille: min, lignes: couper(min).lignes};
};

const ETEINT = '#b3b0ba'; // lisible dès la couverture
const ALLUME = '#FFF9F0';

type Props = {lignes: string[][]; departs: number[]; frame: number; taille: number; attenuation: number};

// Phrase entière visible dès l'image 0 ; chaque mot s'allume au débit d'une voix.
export const Phrase: React.FC<Props> = ({lignes, departs, frame, taille, attenuation}) => {
  let n = 0;
  return (
    <div style={{fontFamily: POLICE, fontWeight: 800, fontSize: taille, lineHeight: 1.1, letterSpacing: '-0.015em'}}>
      {lignes.map((ligne, j) => (
        <div key={j} style={{whiteSpace: 'nowrap'}}>
      {ligne.map((m) => {
        const i = n++;
        const t0 = departs[i] ?? 0;
        const p = interpolate(frame, [t0 - 1, t0 + 4], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        const eclat = interpolate(frame, [t0, t0 + 3, t0 + 14], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <span
            key={i}
            style={{
              color: p >= 0.999 ? ALLUME : melange(ETEINT, ALLUME, p),
              opacity: attenuation,
              textShadow: `0 0 ${18 + 20 * eclat}px rgba(255, 200, 140, ${0.2 * p + 0.35 * eclat})`,
              display: 'inline-block',
              transform: `translateY(${(1 - p) * 3}px)`,
              marginRight: '0.24em',
            }}
          >
            {m}
          </span>
        );
      })}
        </div>
      ))}
    </div>
  );
};

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const melange = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};
