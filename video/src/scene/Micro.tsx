import React from 'react';
import {maille} from './maille';

// Micro de chant classique (boule tissée, bague, corps fin qui s'affine, embout) tenu par une pince
// à rotule sur pied droit à embase ronde. Dessiné à l'échelle 1 puis réduit (ECHELLE) et posé sur la scène.
// Projecteur haut à droite (clé chaude), contre-jour violet à gauche. `cle` 0 à 1,4 ; `face` = salle.
type Props = {cle: number; face: number; violet: number};

export const SOL = {x: 650, y: 1362}; // centre de l'embase, sur le plancher (monde)
const ECHELLE = 0.66;
const ROTULE = {x: 680, y: 1470}; // repère de dessin (avant réduction)
const BASE_Y = 1846;
const ANGLE = -21;
const R = 124;
const GRILLE = maille(R, 0.04);
const CORPS = 'M-74 118 C-73 230 -60 430 -44 536 L44 536 C60 430 73 230 74 118 Z';

export const Micro: React.FC<Props> = ({cle, face, violet}) => {
  const c = Math.max(0, cle);
  const hi = Math.min(1, c);
  const flash = Math.max(0, c - 1);
  const v = violet;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="mChrome" x1="0" x2="1">
          <stop offset="0" stopColor="#7a5cc0" stopOpacity={0.5 * v} />
          <stop offset="0.18" stopColor="#0b0b0c" />
          <stop offset="0.5" stopColor="#36363a" />
          <stop offset="0.64" stopColor="#efe6d8" stopOpacity={0.3 + 0.65 * hi} />
          <stop offset="0.76" stopColor="#2e2e30" />
          <stop offset="1" stopColor="#070707" />
        </linearGradient>
        <linearGradient id="mCorps" x1="0" x2="1">
          <stop offset="0" stopColor="#8B5CF6" stopOpacity={0.55 * v} />
          <stop offset="0.08" stopColor="#0a0a0b" />
          <stop offset="0.45" stopColor="#1e1e20" />
          <stop offset="0.66" stopColor="#5a5652" stopOpacity={0.5 + 0.5 * hi} />
          <stop offset="0.72" stopColor="#c9beb0" stopOpacity={0.15 + 0.6 * hi} />
          <stop offset="0.8" stopColor="#1a1a1b" />
          <stop offset="1" stopColor="#030303" />
        </linearGradient>
        <linearGradient id="mLong" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6c0" stopOpacity={0.14 * hi} />
          <stop offset="0.3" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.55} />
        </linearGradient>
        <linearGradient id="mBague" x1="0" x2="1">
          <stop offset="0" stopColor="#6d4fb0" stopOpacity={0.4 + 0.4 * v} />
          <stop offset="0.12" stopColor="#141414" />
          <stop offset="0.45" stopColor="#625d57" />
          <stop offset="0.66" stopColor="#fbf2e4" stopOpacity={0.5 + 0.5 * hi} />
          <stop offset="0.8" stopColor="#47443f" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
        <radialGradient id="mBoule" cx="0.66" cy="0.2" r="0.92">
          <stop offset="0" stopColor="#fff3df" stopOpacity={0.3 * hi + 0.25 * flash} />
          <stop offset="0.32" stopColor="#000" stopOpacity={0.1} />
          <stop offset="0.74" stopColor="#000" stopOpacity={0.62} />
          <stop offset="1" stopColor="#000" stopOpacity={0.9} />
        </radialGradient>
        <radialGradient id="mFond" cx="0.6" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#3a3734" />
          <stop offset="1" stopColor="#0b0b0b" />
        </radialGradient>
        <radialGradient id="mReflet" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.4" stopColor="#fff2dc" stopOpacity={0.5} />
          <stop offset="1" stopColor="#fff2dc" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="mEmbase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a524a" stopOpacity={0.3 + 0.7 * hi} />
          <stop offset="0.45" stopColor="#1a1918" />
          <stop offset="1" stopColor="#040404" />
        </linearGradient>
        <radialGradient id="mOmbreSol" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity={0.9} />
          <stop offset="0.55" stopColor="#000" stopOpacity={0.5} />
          <stop offset="1" stopColor="#000" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="mOmbrePied" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity={0.75 * hi} />
          <stop offset="1" stopColor="#000" stopOpacity={0} />
        </linearGradient>
        <clipPath id="mClipBoule">
          <ellipse cx={0} cy={0} rx={R} ry={R * 0.97} />
        </clipPath>
      </defs>

      <g transform={`translate(${SOL.x} ${SOL.y}) scale(${ECHELLE}) translate(${-ROTULE.x} ${-BASE_Y})`}>
        {/* ombre portée : projecteur haut à droite, elle file vers l'avant gauche */}
        <polygon points={`${ROTULE.x - 8},${BASE_Y} ${ROTULE.x + 8},${BASE_Y} ${ROTULE.x - 190},2120 ${ROTULE.x - 250},2120`} fill="url(#mOmbrePied)" />
        <ellipse cx={ROTULE.x - 26} cy={BASE_Y + 16} rx={240} ry={48} fill="url(#mOmbreSol)" />
        {/* embase en fonte */}
        <ellipse cx={ROTULE.x} cy={BASE_Y + 8} rx={150} ry={34} fill="#020202" />
        <ellipse cx={ROTULE.x} cy={BASE_Y - 2} rx={150} ry={32} fill="url(#mEmbase)" />
        <ellipse cx={ROTULE.x + 34} cy={BASE_Y - 16} rx={80} ry={9} fill="#fff1dc" opacity={0.14 * hi} />
        <ellipse cx={ROTULE.x} cy={BASE_Y - 10} rx={26} ry={8} fill="#0d0d0d" />
        {/* tube bas, bague de serrage, tube haut, tige filetée de la pince */}
        <rect x={ROTULE.x - 13} y={1660} width={26} height={BASE_Y - 1670} fill="url(#mChrome)" />
        <rect x={ROTULE.x - 24} y={1626} width={48} height={46} rx={6} fill="url(#mCorps)" />
        <rect x={ROTULE.x + 22} y={1638} width={30} height={20} rx={8} fill="url(#mCorps)" />
        <rect x={ROTULE.x - 9} y={ROTULE.y + 20} width={18} height={1630 - ROTULE.y - 20} fill="url(#mChrome)" />

        <g transform={`translate(${ROTULE.x} ${ROTULE.y}) rotate(${ANGLE}) translate(-104 -330)`}>
          {/* corps fin qui s'affine, embout */}
          <path d={CORPS} fill="url(#mCorps)" />
          <path d={CORPS} fill="url(#mLong)" />
          <path d="M-44 536 L44 536 L42 560 L-42 560 Z" fill="url(#mBague)" />
          <ellipse cx={0} cy={560} rx={42} ry={7} fill="#050505" />
          {/* pince : collier qui enserre le corps, charnière et rotule côté pied */}
          <path d="M-72 300 L72 300 L71 352 L-71 352 Z" fill="#0c0c0d" />
          <path d="M-72 300 L72 300 L72 306 L-72 306 Z" fill="#e9ddcc" opacity={0.12 + 0.25 * hi} />
          <path d="M-30 304 L-20 304 L-20 350 L-30 350 Z" fill="#000" opacity={0.6} />
          <rect x={70} y={312} width={28} height={36} rx={4} fill="url(#mCorps)" />
          <circle cx={104} cy={330} r={19} fill="url(#mChrome)" />
          <circle cx={104} cy={330} r={6} fill="#050505" />
          {/* bague sous la grille */}
          <path d="M-104 86 L104 86 L96 122 L-96 122 Z" fill="url(#mBague)" />
          <path d="M-104 86 L104 86 L103 91 L-103 91 Z" fill="#fff6e8" opacity={0.2 + 0.45 * hi} />
          {/* boule : tissage fin sur fond sombre, ombrage sphérique */}
          <g transform="translate(0 -4)">
            <g clipPath="url(#mClipBoule)">
              <rect x={-R} y={-R} width={2 * R} height={2 * R} fill="url(#mFond)" />
              <path d={GRILLE.a} stroke="#c9c2b6" strokeWidth={1.25} fill="none" opacity={0.75} />
              <path d={GRILLE.b} stroke="#c9c2b6" strokeWidth={1.25} fill="none" opacity={0.75} />
              <ellipse cx={0} cy={0} rx={R} ry={R * 0.97} fill="url(#mBoule)" />
              <path d={`M${-R} 44 Q0 70 ${R} 44`} stroke="#e8e0d4" strokeOpacity={0.18 + 0.22 * hi} strokeWidth={5} fill="none" />
            </g>
            <path d={`M-30 ${-R * 0.96} A${R} ${R * 0.97} 0 0 1 ${R * 0.92} -44`} stroke="#ffdcae" strokeOpacity={0.6 * hi + 0.3 * flash} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <path d={`M${-R * 0.7} ${R * 0.66} A${R} ${R * 0.97} 0 0 1 ${-R * 0.86} ${-R * 0.46}`} stroke="#A78BFA" strokeOpacity={0.75 * v} strokeWidth={4} fill="none" strokeLinecap="round" />
            <ellipse cx={46} cy={-74} rx={42} ry={22} fill="url(#mReflet)" opacity={0.5 * hi + 0.45 * flash} transform="rotate(32 46 -74)" />
            <ellipse cx={-40} cy={40} rx={50} ry={60} fill="#ffb877" opacity={0.05 * face} />
          </g>
        </g>
      </g>
    </svg>
  );
};
