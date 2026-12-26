import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {etatEnceinte, type EtatEnceinte} from './jeuEnceinte';
import {Liste} from './Liste';
import type {Jeu} from './minutage';
import type {Plateau} from './Objet';

// L'objet de la vanne Alexa : une enceinte vocale sans marque, posée sur la table.
// Il reçoit les temps de jeu ; tout le reste (pièce, texte, carte) vient du cadre.
const R = 310; // rayon
const H = 600; // hauteur du corps
const RY = 66; // ellipse vue d'un peu au-dessus
const BANDE = 19; // hauteur de l'anneau lumineux

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const PALETTE = [[60, 20, 130], [109, 40, 217], [139, 92, 246], [196, 181, 253], [248, 245, 255]];
export const couleurAnneau = (i: number, eclat = 0) => {
  const x = Math.min(0.999, Math.max(0, i)) * (PALETTE.length - 1);
  const n = Math.floor(x);
  const c = mix(mix(PALETTE[n], PALETTE[n + 1], x - n), [255, 255, 255], eclat * 0.8);
  return `rgb(${c.join(',')})`;
};

const intensite = (e: EtatEnceinte, deg: number) => {
  let v = e.fond;
  for (const a of [...e.arcs, ...e.points]) {
    const d = ((((deg - a.angle) % 360) + 540) % 360) - 180;
    v += a.force * Math.exp(-((d / a.largeur) ** 2));
  }
  return Math.min(1, v + e.eclat * 0.5);
};

export const Enceinte: React.FC<{jeu: Jeu; plateau: Plateau}> = ({jeu, plateau}) => {
  const f = useCurrentFrame();
  const e = etatEnceinte(f, jeu);
  const x = plateau.x;
  const base = plateau.sol;
  const haut = base - H;
  const lum = Math.min(1, e.fond + 0.25 * e.arcs.reduce((s, a) => s + a.force, 0) + 0.12 * e.points.reduce((s, a) => s + a.force, 0) + e.eclat * 0.6);
  const p = (deg: number, dy = 0): [number, number] => [x + R * Math.cos((deg * Math.PI) / 180), haut + RY * Math.sin((deg * Math.PI) / 180) + dy];

  const corps = `M${x - R},${haut} A${R},${RY} 0 0 0 ${x + R},${haut} L${x + R},${base} A${R},${RY} 0 0 1 ${x - R},${base} Z`;
  const N = 120;
  const segs = Array.from({length: N}, (_, i) => {
    const a = (i / N) * 360;
    const b = ((i + 1) / N) * 360;
    return {a, b, m: (a + b) / 2, i: intensite(e, (a + b) / 2)};
  });
  const avant = segs.filter((s) => s.m > 0 && s.m < 180);
  const arcAvant = `M${x - R},${haut + BANDE / 2} A${R},${RY} 0 0 0 ${x + R},${haut + BANDE / 2}`;
  const tr = `translate(0 ${-e.saut}) rotate(${e.inclinaison} ${x} ${base}) translate(${x} ${base}) scale(1 ${e.etirement}) translate(${-x} ${-base})`;

  const dessinCorps = (reflet: boolean) => (
    <g>
      <path d={corps} fill="#26242b" />
      <path d={corps} fill="url(#maille)" />
      <path d={corps} fill="url(#model)" />
      <path d={corps} fill="url(#lueurHaut)" opacity={Math.min(1, lum * 1.1)} />
      <path d={corps} fill="url(#piedOmbre)" />
      <path d={`M${x - R},${base - 16} A${R},${RY} 0 0 0 ${x + R},${base - 16} L${x + R},${base} A${R},${RY} 0 0 1 ${x - R},${base} Z`} fill="#0e0d11" />
      <path d={`M${x - R + 4},${base - 15} A${R - 4},${RY - 1} 0 0 0 ${x + R - 4},${base - 15}`} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={1.5} />
      {!reflet && <path d={`M${x - R + 1.5},${haut + 20} L${x - R + 1.5},${base - 6}`} stroke="rgba(255,196,140,0.35)" strokeWidth={2} />}
      {!reflet && <path d={`M${x + R - 1.5},${haut + 20} L${x + R - 1.5},${base - 6}`} stroke={couleurAnneau(0.6)} strokeOpacity={0.12 + 0.3 * lum} strokeWidth={2.5} />}
      {/* anneau : bande avant puis liseré complet */}
      <path d={`M${x - R},${haut} A${R},${RY} 0 0 0 ${x + R},${haut} L${x + R},${haut + BANDE} A${R},${RY} 0 0 1 ${x - R},${haut + BANDE} Z`} fill="#0c0b10" />
      {avant.map((s) => {
        const [ax, ay] = p(s.a);
        const [bx, by] = p(s.b);
        return <path key={s.a} d={`M${ax},${ay} L${bx},${by} L${bx},${by + BANDE} L${ax},${ay + BANDE} Z`} fill={couleurAnneau(s.i, e.eclat)} stroke={couleurAnneau(s.i, e.eclat)} strokeWidth={0.6} opacity={0.15 + 0.85 * s.i} />;
      })}
      {avant.map((s) => {
        const [ax, ay] = p(s.a, BANDE * 0.45);
        const [bx, by] = p(s.b, BANDE * 0.45);
        return <path key={`c${s.a}`} d={`M${ax},${ay} L${bx},${by}`} stroke="#fff" strokeWidth={4} opacity={Math.pow(s.i, 2.2) * 0.85} />;
      })}
      <path d={`M${x - R},${haut + BANDE} A${R},${RY} 0 0 0 ${x + R},${haut + BANDE}`} fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth={2} />
      <ellipse cx={x} cy={haut} rx={R} ry={RY} fill="url(#capot)" />
      <ellipse cx={x} cy={haut + 1} rx={R - 20} ry={RY - 5} fill="none" stroke="rgba(0,0,0,0.55)" strokeWidth={3} />
      <ellipse cx={x} cy={haut} rx={R - 20} ry={RY - 5} fill="url(#capotLueur)" opacity={lum} />
      {segs.map((s) => {
        const [ax, ay] = p(s.a);
        const [bx, by] = p(s.b);
        return <path key={`r${s.a}`} d={`M${ax},${ay} L${bx},${by}`} stroke={couleurAnneau(s.i, e.eclat)} strokeWidth={5} strokeLinecap="round" opacity={0.1 + 0.9 * s.i} />;
      })}
      {/* deux boutons discrets, sans pictogramme */}
      {[-70, 70].map((dx) => (
        <ellipse key={dx} cx={x + dx} cy={haut - 6} rx={15} ry={4.2} fill="#121116" stroke="rgba(255,255,255,0.07)" strokeWidth={1.2} />
      ))}
    </g>
  );

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <pattern id="maille" width={9} height={7.8} patternUnits="userSpaceOnUse">
            <rect width={9} height={7.8} fill="#2b2930" />
            <circle cx={2.25} cy={1.95} r={1.55} fill="#141318" />
            <circle cx={6.75} cy={5.85} r={1.55} fill="#141318" />
          </pattern>
          <linearGradient id="model" gradientUnits="userSpaceOnUse" x1={x - R} x2={x + R} y1={0} y2={0}>
            <stop offset="0" stopColor="#000" stopOpacity={0.88} />
            <stop offset="0.1" stopColor="#000" stopOpacity={0.45} />
            <stop offset="0.3" stopColor="#ffb878" stopOpacity={0.1} />
            <stop offset="0.42" stopColor="#000" stopOpacity={0.08} />
            <stop offset="0.78" stopColor="#000" stopOpacity={0.5} />
            <stop offset="1" stopColor="#000" stopOpacity={0.9} />
          </linearGradient>
          <linearGradient id="lueurHaut" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={haut} y2={haut + 230}>
            <stop offset="0" stopColor="#8B5CF6" stopOpacity={0.55} />
            <stop offset="1" stopColor="#8B5CF6" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="piedOmbre" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={base - 90} y2={base + RY}>
            <stop offset="0" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.7} />
          </linearGradient>
          <radialGradient id="capot" gradientUnits="userSpaceOnUse" cx={x - 90} cy={haut - 30} r={R * 1.2}>
            <stop offset="0" stopColor="#3a3742" />
            <stop offset="0.6" stopColor="#1c1b21" />
            <stop offset="1" stopColor="#111014" />
          </radialGradient>
          <radialGradient id="capotLueur" gradientUnits="userSpaceOnUse" cx={x} cy={haut} r={R}>
            <stop offset="0.75" stopColor="#8B5CF6" stopOpacity={0} />
            <stop offset="1" stopColor="#A78BFA" stopOpacity={0.35} />
          </radialGradient>
          <radialGradient id="haloMur" gradientUnits="userSpaceOnUse" cx={x} cy={haut - 20} r={720}>
            <stop offset="0" stopColor="#8B5CF6" stopOpacity={0.5} />
            <stop offset="0.35" stopColor="#6D28D9" stopOpacity={0.18} />
            <stop offset="1" stopColor="#6D28D9" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="haloTable" gradientUnits="userSpaceOnUse" cx={x} cy={base} r={R * 2.3} gradientTransform={`translate(0 ${base}) scale(1 0.28) translate(0 ${-base})`}>
            <stop offset="0.3" stopColor="#8B5CF6" stopOpacity={0.45} />
            <stop offset="1" stopColor="#6D28D9" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="ombre" gradientUnits="userSpaceOnUse" cx={x + 110} cy={base + 10} r={R * 1.5} gradientTransform={`translate(0 ${base + 10}) scale(1 0.3) translate(0 ${-(base + 10)})`}>
            <stop offset="0.45" stopColor="#000" stopOpacity={0.75} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="contact" gradientUnits="userSpaceOnUse" cx={x + 8} cy={base + 8} r={R * 1.12} gradientTransform={`translate(0 ${base + 8}) scale(1 ${(RY * 1.3) / (R * 1.12)}) translate(0 ${-(base + 8)})`}>
            <stop offset="0.8" stopColor="#000" stopOpacity={0.9} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="refletFondu" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={base} y2={base + 300}>
            <stop offset="0" stopColor="#fff" stopOpacity={0.22} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <mask id="masqueReflet">
            <rect x={0} y={base} width={1080} height={400} fill="url(#refletFondu)" />
          </mask>
          <clipPath id="mur">
            <rect x={0} y={0} width={1080} height={plateau.horizon} />
          </clipPath>
          <clipPath id="table">
            <rect x={0} y={plateau.horizon} width={1080} height={1920 - plateau.horizon} />
          </clipPath>
        </defs>

        <rect width={1080} height={plateau.horizon} fill="url(#haloMur)" opacity={0.25 + 0.75 * lum} clipPath="url(#mur)" />
        <rect y={plateau.horizon} width={1080} height={1920} fill="url(#haloTable)" opacity={0.2 + 0.8 * lum} clipPath="url(#table)" />
        <ellipse cx={x + 110} cy={base + 10} rx={R * 1.5} ry={R * 0.45} fill="url(#ombre)" />
        <g mask="url(#masqueReflet)">
          <g transform={`translate(0 ${2 * base}) scale(1 -1)`}>{dessinCorps(true)}</g>
        </g>
        <ellipse cx={x + 8} cy={base + 8} rx={R * 1.12} ry={RY * 1.3} fill="url(#contact)" />
      </svg>
      {/* la liste sort de derrière le capot : l'enceinte la masque à sa base */}
      <Liste jeu={jeu} source={{x, y: haut - e.saut, largeur: R * 2}} plafond={plateau.plafond} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="coup">
            <stop offset="0" stopColor="#F5F0FF" stopOpacity={0.95} />
            <stop offset="0.18" stopColor="#C4B5FD" stopOpacity={0.6} />
            <stop offset="0.5" stopColor="#8B5CF6" stopOpacity={0.16} />
            <stop offset="1" stopColor="#6D28D9" stopOpacity={0} />
          </radialGradient>
        </defs>

        <g transform={tr}>{dessinCorps(false)}</g>

        {/* halo de l'anneau dans l'air */}
        <g transform={tr} style={{mixBlendMode: 'screen'}}>
          {[70, 36, 16].map((w, i) => (
            <path key={w} d={arcAvant} fill="none" stroke={couleurAnneau(0.55 + 0.2 * i, e.eclat)} strokeWidth={w} strokeLinecap="round" opacity={(0.05 + 0.07 * i) * lum} />
          ))}
        </g>
        {/* les trois coups : points nets + halo, lisibles en petit */}
        <g transform={tr}>
          {e.points.map((pt) => {
            const [px, py] = p(pt.angle, BANDE / 2);
            return (
              <g key={pt.angle} style={{mixBlendMode: 'screen'}}>
                <ellipse cx={px} cy={py} rx={95 * pt.force} ry={70 * pt.force} fill="url(#coup)" />
                <ellipse cx={px} cy={py} rx={17} ry={BANDE / 2 + 1} fill="#fff" opacity={pt.force} />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
