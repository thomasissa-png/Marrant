import React from 'react';
import {melange} from './Texte';

// Les trois coups : trois lampes de rampe au bord de la scène (verre, capot, halo, reflet au plancher).
// `niveaux[k]` : 0 = éteinte (verre visible), 1 = allumée, > 1 = claquement.
export const NEZ = 1452; // nez de scène (monde)
export const LAMPES = [330, 540, 750];

export const Rampe: React.FC<{niveaux: number[]}> = ({niveaux}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <defs>
      <linearGradient id="rCapot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3b3632" />
        <stop offset="0.35" stopColor="#141312" />
        <stop offset="1" stopColor="#050505" />
      </linearGradient>
      {niveaux.map((n, k) => {
        const a = Math.min(1, n);
        return (
          <React.Fragment key={k}>
            <radialGradient id={`rVerre${k}`} cx="0.42" cy="0.38" r="0.62">
              <stop offset="0" stopColor={melange('#4a3a2a', '#fffaf0', a)} />
              <stop offset="0.55" stopColor={melange('#2a1f16', '#ffd58f', a)} />
              <stop offset="1" stopColor={melange('#120d09', '#e88d2c', a)} />
            </radialGradient>
            <radialGradient id={`rHalo${k}`} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffe2b0" stopOpacity={0.9 * Math.min(1.6, n)} />
              <stop offset="0.3" stopColor="#ffb866" stopOpacity={0.32 * Math.min(1.6, n)} />
              <stop offset="1" stopColor="#ff9a40" stopOpacity={0} />
            </radialGradient>
          </React.Fragment>
        );
      })}
    </defs>
    {LAMPES.map((x, k) => {
      const n = niveaux[k];
      const r = 95 + 70 * Math.max(0, n - 1);
      return (
        <g key={k}>
          {/* reflet chaud sur le plancher, derrière la lampe */}
          <ellipse cx={x} cy={NEZ - 34} rx={120} ry={26} fill={`url(#rHalo${k})`} opacity={0.8} />
          {/* capot métallique */}
          <path d={`M${x - 46} ${NEZ + 10} Q${x - 46} ${NEZ - 34} ${x} ${NEZ - 36} Q${x + 46} ${NEZ - 34} ${x + 46} ${NEZ + 10} Z`} fill="url(#rCapot)" />
          <path d={`M${x - 40} ${NEZ - 18} Q${x} ${NEZ - 38} ${x + 40} ${NEZ - 18}`} stroke="#fff0dc" strokeOpacity={0.18 + 0.2 * Math.min(1, n)} strokeWidth={2} fill="none" />
          {/* ampoule */}
          <circle cx={x} cy={NEZ - 6} r={24} fill={`url(#rVerre${k})`} />
          <circle cx={x} cy={NEZ - 6} r={24} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={1.5} />
          <ellipse cx={x - 8} cy={NEZ - 16} rx={7} ry={4.5} fill="#fff" opacity={0.55 - 0.3 * Math.min(1, n)} transform={`rotate(-30 ${x - 8} ${NEZ - 16})`} />
          {/* lèvre avant du capot */}
          <rect x={x - 50} y={NEZ + 8} width={100} height={10} rx={3} fill="#0a0a0a" />
          <rect x={x - 70} y={NEZ + 18} width={140} height={3} fill="#ffcf8a" opacity={0.35 * Math.min(1, n)} />
          {/* halo */}
          <circle cx={x} cy={NEZ - 6} r={r} fill={`url(#rHalo${k})`} />
        </g>
      );
    })}
  </svg>
);
