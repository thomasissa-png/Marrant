import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {POLICE} from '../commun/polices';
import {largeurTexte} from '../commun/largeurs';

// Texte géant, mot par mot avec la voix. Zone sûre commune TikTok / Instagram : x 70 à 930, y 240 à 1470.
export type Mot = {mot: string; debut: number; fin: number};
export const SUR = {gauche: 70, droite: 930, haut: 240, bas: 1470};
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LARGEUR = SUR.droite - SUR.gauche;
const cote = (s: string, t: number) => s.length * 0.56 * t; // Plus Jakarta Sans 800, estimation haute

// à l'écran seulement : apostrophe typographique, pas de guillemet orphelin d'un écran à l'autre
const afficher = (s: string) => s.replace(/'/g, '’').replace(/[«»]/g, '').trim();

type Bloc = {mots: Mot[]; phrase: number; lignes: Mot[][]; taille: number};

// 2 à 4 mots par écran, deux lignes au plus, jamais à cheval sur deux phrases ni sur une ponctuation, jamais un mot orphelin si on peut l'éviter.
export const decouperBlocs = (phrases: Mot[][], etiquette: number, tailles: number[] = []): Bloc[] => {
  const blocs: Bloc[] = [];
  // la chute et la dernière phrase (et celle qui précède le silence) restent longtemps à l'écran : leur dernier écran doit se comprendre seul, sans le son.
  // Si l'explication compte deux phrases, la seconde attend d'être dite pour s'afficher (« J'ai eu douze. »).
  const entiere = (p: number) => (p >= etiquette - 2 && p < etiquette) || p === phrases.length - 1;
  phrases.forEach((ph, phrase) => {
    let segment: Mot[] = [];
    // « Ça, c'est ce qu'on appelle | le timing. » : le nom de la technique a son écran à lui
    const nom = phrase === etiquette ? ph.findIndex((m) => m.mot === 'appelle') : -1;
    ph.forEach((m, i) => {
      segment.push(m);
      if ((/[,.:!?…»]$/.test(m.mot) && segment.length >= 2 && (!(tailles[3] && entiere(phrase)) || m.mot.endsWith(':') || (phrase === phrases.length - 1 && /[.!?]$/.test(m.mot)))) || i === ph.length - 1 || i === nom) {
        if (nom >= 0 && i > nom) blocs.push({mots: segment, phrase, lignes: [segment], taille: Math.min(150, Math.floor(tailles[3] ? (LARGEUR - 40) / (largeurTexte(afficher(segment.map((x) => x.mot).join(' '))) + 0.4) : (LARGEUR - 90) / cote(segment.map((x) => x.mot).join(' '), 0.9)))});
        else (tailles[3] && entiere(phrase) ? parLaFin(segment, segment.map((x) => x.mot).join(' ').length <= 33 ? 33 : 31) : couper(segment)).forEach((mots) => blocs.push({mots, phrase, ...mettreEnLignes(mots, ...tailles)}));
        segment = [];
      }
    });
  });
  return blocs;
};

// ces mots annoncent le suivant : un écran ne finit jamais dessus
const LIAISON = /^(mon|ma|mes|ton|ta|tes|son|sa|ses|le|la|les|un|une|des|du|de|à|au|aux|et|ou|en|ce|cette|que|qui|je|tu|il|elle|on|me|te|se|ne|pour|dans|sur|avec|parce|entre)$/i;

// `long` : la chute accepte un écran plus long, pour se lire d'un seul coup
const couper = (mots: Mot[], max = 21, vise = 18, nb = 4): Mot[][] => {
  const n = mots.length;
  const cout: number[] = [0, ...Array(n).fill(Infinity)];
  const dep: number[] = Array(n + 1).fill(0);
  for (let j = 1; j <= n; j++)
    for (let i = Math.max(0, j - nb); i < j; i++) {
      const long = mots.slice(i, j).map((x) => x.mot).join(' ').length;
      if (long > max && j - i > 1) continue;
      // un bloc court passe trop vite, un petit mot de liaison ne finit pas un écran
      const c = cout[i] + (vise - long) ** 2 + (j - i === 1 ? 60 : 0) + (j < n && LIAISON.test(mots[j - 1].mot) ? 150 : 0) + 20;
      if (c < cout[j]) [cout[j], dep[j]] = [c, i];
    }
  const sortie: Mot[][] = [];
  for (let j = n; j > 0; j = dep[j]) sortie.unshift(mots.slice(dep[j], j));
  return sortie;
};

const parLaFin = (mots: Mot[], max: number): Mot[][] => {
  let i = mots.length - 1;
  while (i > 0 && mots.slice(i - 1).map((x) => x.mot).join(' ').length <= max) i--;
  return [...(i ? couper(mots.slice(0, i)) : []), mots.slice(i)];
};

const mettreEnLignes = (mots: Mot[], max1 = 168, max2 = 168, seuil = 128, exact = 0) => {
  const large = (s: string) => (exact ? largeurTexte(afficher(s)) : cote(s, 1));
  let mieux = {taille: 0, lignes: [mots], max: Infinity};
  for (let c = 0; c < mots.length; c++) {
    const lignes = c === 0 ? [mots] : [mots.slice(0, c), mots.slice(c)];
    const max = Math.max(...lignes.map((l) => large(l.map((x) => x.mot).join(' '))));
    if (exact && c > 0 && mots[c - 1].mot === 'parce') continue; // « parce que » ne se coupe pas
    const taille = Math.min(c === 0 ? max1 : max2, Math.floor((LARGEUR - 20) / (max + 0.4)));
    if (c === 0 && taille >= seuil) return {taille, lignes}; // une seule ligne dès qu'elle reste géante : elle dégage les visages
    if (taille > mieux.taille || (taille === mieux.taille && max < mieux.max)) mieux = {taille, lignes, max}; // à taille égale, les lignes les mieux équilibrées
  }
  return mieux;
};

export const SousTitres: React.FC<{phrases: Mot[][]; fps: number; decalage: number; haut?: number; etiquette: number; bas?: number}> = ({phrases, fps, decalage, haut = SUR.haut + 20, etiquette, bas}) => {
  const f = useCurrentFrame();
  const im = (s: number) => decalage + Math.round(s * fps);
  const blocs = decouperBlocs(phrases, etiquette, bas ? [140, 134, 128, 1] : []); // calé par le bas : tout tient au-dessus de l'image
  let i = 0;
  blocs.forEach((b, k) => {
    if (f >= im(b.mots[0].debut) - 1) i = k;
  });
  const b = blocs[i];
  const t0 = i === 0 ? -20 : im(b.mots[0].debut) - 1;
  const pop = interpolate(f, [t0, t0 + 3, t0 + 7], [0.94, 1.02, 1], cl);
  const dernier = b.phrase === etiquette && i === blocs.map((x) => x.phrase).lastIndexOf(etiquette);
  return (
    <div style={{position: 'absolute', left: SUR.gauche, ...(bas ? {bottom: 1920 - bas} : {top: haut}), width: LARGEUR, textAlign: 'center', fontFamily: POLICE, fontWeight: 800, fontSize: b.taille, lineHeight: 1.02, letterSpacing: '-0.025em', transform: `scale(${pop})`, transformOrigin: bas ? '50% 100%' : '50% 40%'}}>
      {b.lignes.map((l, j) => {
        const rang = b.lignes.slice(0, j).reduce((t, x) => t + x.length, 0);
        // L'écran s'affiche entier ; seule la chute se découvre mot à mot, jamais avant la voix, et son bandeau grandit avec elle.
        const dits = l.map((m, k) => ({m, n: rang + k})).filter(({m}) => dernier || b.phrase !== etiquette - 1 || f >= im(m.debut) - 1);
        if (!dits.length) return null;
        // Bandeau blanc, texte noir : le seul contraste qui tienne sur un décor violet, et le blanc de la charte.
        const bandeau: React.CSSProperties = dernier
          ? {background: '#6D28D9', color: '#FFFFFF', boxShadow: '0 0 0 10px #FFFFFF, 0 18px 40px rgba(0,0,0,0.5)'}
          : {background: '#FFFFFF', color: '#0D0D0D', boxShadow: '0 14px 34px rgba(0,0,0,0.5)'};
        return (
          <div key={j} style={{marginTop: j ? '-0.05em' : 0}}>
            <div style={{display: 'inline-block', whiteSpace: 'nowrap', padding: bas && b.lignes.length > 1 ? '0.08em 0.2em 0.11em' : '0.14em 0.2em 0.15em', borderRadius: '0.2em', position: 'relative', zIndex: j, ...bandeau}}>
              {dits.map(({m, n}, k) => {
                const d = im(m.debut) - 1;
                const suivant = b.mots[n + 1] ? im(b.mots[n + 1].debut) - 1 : d + 14;
                const actif = !dernier && f >= d && f < suivant;
                return (
                  <React.Fragment key={n}>
                    {k ? ' ' : ''}
                    <span style={{color: actif ? '#6D28D9' : undefined}}>{afficher(m.mot)}</span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
