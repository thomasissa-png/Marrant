import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {ALEXA, type Vanne} from '../commun/types';
import {Enceinte} from './Enceinte';
import {easeInOut, easeOut, hash, lin, minutage} from './minutage';
import {Texte} from './Texte';

// Piste B, « L'objet joue la vanne ». Le cadre commun : pièce de nuit, table, lumière de lampe,
// caméra, texte, carte technique, son. L'objet (ici l'enceinte) se branche sur le plateau.
export type Plateau = {x: number; sol: number; horizon: number; plafond: number};
const PLATEAU: Plateau = {x: 540, sol: 1590, horizon: 1435, plafond: 745};

export const DUREE_OBJET = minutage(ALEXA).fin;

const Grain: React.FC<{f: number}> = ({f}) => {
  const url = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 270;
    c.height = 480;
    const ctx = c.getContext('2d');
    if (!ctx) return '';
    const img = ctx.createImageData(c.width, c.height);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.floor(hash(i * 0.731) * 255);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL();
  }, []);
  const dx = Math.floor(hash(f) * 270);
  const dy = Math.floor(hash(f + 0.5) * 480);
  return <AbsoluteFill style={{backgroundImage: `url(${url})`, backgroundSize: '540px 960px', backgroundPosition: `${dx}px ${dy}px`, opacity: 0.07, mixBlendMode: 'overlay', imageRendering: 'pixelated'}} />;
};

const Piece: React.FC<{lampe: number}> = ({lampe}) => {
  const {horizon} = PLATEAU;
  const veines = Array.from({length: 16}, (_, i) => {
    const y = horizon + 18 + Math.pow(i / 15, 1.6) * 470;
    const o = 0.05 + 0.05 * hash(i + 3);
    return <path key={i} d={`M0,${y} C300,${y - 6 + 10 * hash(i)} 700,${y + 8 - 12 * hash(i + 1)} 1080,${y - 4}`} stroke="#000" strokeOpacity={o * 2} strokeWidth={1 + i * 0.25} fill="none" />;
  });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="lampeMur" gradientUnits="userSpaceOnUse" cx={-120} cy={1180} r={1100}>
            <stop offset="0" stopColor="#ff9a4d" stopOpacity={0.42} />
            <stop offset="0.45" stopColor="#c2622a" stopOpacity={0.08} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="bois" x1={0} x2={0} y1={0} y2={1}>
            <stop offset="0" stopColor="#1f1712" />
            <stop offset="0.35" stopColor="#140f0c" />
            <stop offset="1" stopColor="#070605" />
          </linearGradient>
          <radialGradient id="lampeTable" gradientUnits="userSpaceOnUse" cx={60} cy={horizon + 120} r={900} gradientTransform={`translate(60 ${horizon + 120}) scale(1 0.45) translate(-60 ${-(horizon + 120)})`}>
            <stop offset="0" stopColor="#ffb070" stopOpacity={0.22} />
            <stop offset="1" stopColor="#ffb070" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="lune" x1={0} x2={1} y1={0} y2={1}>
            <stop offset="0" stopColor="#7d8cff" stopOpacity={0} />
            <stop offset="0.6" stopColor="#7d8cff" stopOpacity={0.06} />
            <stop offset="1" stopColor="#7d8cff" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="#0D0D0D" />
        <rect width={1080} height={horizon} fill="url(#lampeMur)" opacity={lampe} />
        <path d="M690,120 L1080,60 L1080,980 L760,900 Z" fill="url(#lune)" opacity={0.6 * lampe} />
        <rect y={horizon} width={1080} height={1920 - horizon} fill="url(#bois)" />
        {veines}
        <rect y={horizon} width={1080} height={1920 - horizon} fill="url(#lampeTable)" opacity={lampe} />
        <rect y={horizon - 1} width={1080} height={3} fill="#ffcf9e" opacity={0.1 * lampe} />
        <rect y={horizon + 2} width={1080} height={10} fill="#000" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};

export const Objet: React.FC<Vanne> = (vanne) => {
  const f = useCurrentFrame();
  const jeu = useMemo(() => minutage(vanne), [vanne]);
  // Caméra : approche lente pendant l'écoute, rampe pendant les trois coups, recul sec à la chute.
  const approche = 0.02 * easeInOut(lin(f, 0, jeu.coups[0])) + 0.03 * easeInOut(lin(f, jeu.coups[0], jeu.chute));
  const recul = easeOut(lin(f, jeu.chute, jeu.chute + 8));
  const echelle = 1 + approche * (1 - recul) + 0.012 * easeInOut(lin(f, jeu.technique, jeu.fin));
  const secousse = f >= jeu.chute && f < jeu.chute + 6 ? (hash(f) - 0.5) * 10 * (1 - (f - jeu.chute) / 6) : 0;
  // La lampe baisse pendant les trois coups : le blanc se voit.
  const lampe = 1 - 0.45 * easeInOut(lin(f, jeu.coups[0], jeu.coups[0] + 8)) * (1 - lin(f, jeu.chute, jeu.chute + 4));

  return (
    <AbsoluteFill style={{backgroundColor: '#0D0D0D'}}>
      <AbsoluteFill style={{transform: `translate(${secousse}px, ${secousse * 0.6}px) scale(${echelle})`, transformOrigin: `${PLATEAU.x}px ${PLATEAU.sol - 300}px`}}>
        <Piece lampe={lampe} />
        <Enceinte jeu={jeu} plateau={PLATEAU} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 55%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
      <Texte jeu={jeu} technique={vanne.technique} explication={vanne.explication} />
      <Grain f={f} />
      <Audio src={staticFile('son/objet.wav')} />
    </AbsoluteFill>
  );
};
