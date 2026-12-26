import React from 'react';
import {Img} from 'remotion';
import {SOL} from './Micro';
import {NEZ} from './Rampe';
import {FUMEE} from './textures';

// Salle : fond de scène, contre-jour violet, rideaux, plancher jusqu'au nez de scène, fosse noire,
// faisceau du projecteur dans la fumée. `cle` = projecteur, `violet` = contre-jour, `chaud` = salle calmée.
type Props = {cle: number; ouverture: number; frame: number; chaud: number; violet: number};

const SOURCE = {x: 840, y: -160};
const FOND = 1186; // jonction plancher / fond de scène

const faisceau = (o: number) => {
  const rx = 300 * o;
  const haut = 24 + 26 * o;
  return `${SOURCE.x - haut},${SOURCE.y} ${SOURCE.x + haut},${SOURCE.y} ${SOL.x + rx},${SOL.y} ${SOL.x - rx},${SOL.y}`;
};

export const Decor: React.FC<Props> = ({cle, ouverture, frame, chaud, violet}) => {
  const c = Math.max(0, cle);
  const h = Math.min(1.2, c);
  const lumiere = `rgb(255, ${Math.round(226 - 14 * chaud)}, ${Math.round(186 - 40 * chaud)})`;
  const couches = [1.22, 1.14, 1.07, 1.0, 0.93, 0.85, 0.76, 0.66, 0.54];
  const derive = frame * 0.35;
  const masque = `radial-gradient(ellipse ${360 * ouverture}px 1250px at ${SOL.x + 30}px ${SOL.y}px, black 0%, rgba(0,0,0,0.55) 50%, transparent 100%)`;
  const rideau = (cote: 'left' | 'right') => {
    const m = `linear-gradient(${cote === 'left' ? 90 : 270}deg, black 0%, black 35%, transparent 100%)`;
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          height: NEZ,
          [cote]: 0,
          width: 170,
          background:
            'repeating-linear-gradient(90deg, rgba(60,26,120,0.05) 0px, rgba(109,40,217,0.5) 20px, rgba(14,6,28,0.95) 38px, rgba(70,30,140,0.25) 56px)',
          WebkitMaskImage: m,
          maskImage: m,
          opacity: 0.16 + 0.4 * violet,
        }}
      />
    );
  };
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: '#0D0D0D'}} />
      {/* contre-jour violet sur le fond, derrière le micro */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 430px 560px at 470px 980px, rgba(109,40,217,${0.34 * violet}), rgba(76,29,149,${0.12 * violet}) 45%, rgba(13,13,13,0) 75%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 520px 520px at ${SOL.x}px 1120px, rgba(70,52,40,${0.38 * Math.min(1, c)}), rgba(13,13,13,0) 70%)`,
        }}
      />
      {rideau('left')}
      {rideau('right')}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="dPlancher" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b0a09" />
            <stop offset="1" stopColor="#1a1511" />
          </linearGradient>
          <linearGradient id="dFosse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#060606" />
            <stop offset="1" stopColor="#020202" />
          </linearGradient>
          <radialGradient id="dFlaque" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={lumiere} stopOpacity={0.5 * h} />
            <stop offset="0.55" stopColor={lumiere} stopOpacity={0.18 * h} />
            <stop offset="1" stopColor={lumiere} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="dRayon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={lumiere} stopOpacity={0.08} />
            <stop offset="0.3" stopColor={lumiere} stopOpacity={0.02} />
            <stop offset="0.65" stopColor={lumiere} stopOpacity={0.3} />
            <stop offset="1" stopColor={lumiere} stopOpacity={0.42} />
          </linearGradient>
          <clipPath id="dClipSol">
            <rect x={0} y={FOND} width={1080} height={NEZ - FOND} />
          </clipPath>
        </defs>
        <rect x={0} y={FOND} width={1080} height={NEZ - FOND} fill="url(#dPlancher)" />
        <g clipPath="url(#dClipSol)" stroke="#000" strokeOpacity={0.6} strokeWidth={1.6}>
          {Array.from({length: 25}, (_, i) => {
            const xb = -1500 + i * 170;
            return <line key={i} x1={540 + (xb - 540) * 0.45} y1={FOND} x2={xb} y2={NEZ} />;
          })}
        </g>
        <rect x={0} y={FOND - 2} width={1080} height={3} fill="#000" opacity={0.7} />
        <ellipse cx={SOL.x} cy={SOL.y} rx={330 * ouverture} ry={64 * ouverture} fill="url(#dFlaque)" />
        {/* nez de scène puis fosse */}
        <rect x={0} y={NEZ} width={1080} height={1920 - NEZ} fill="url(#dFosse)" />
        <rect x={0} y={NEZ} width={1080} height={3} fill="#5a4b3d" opacity={0.5} />
        {couches.map((k) => (
          <polygon key={k} points={faisceau(ouverture * k)} fill="url(#dRayon)" opacity={0.032 * c} />
        ))}
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 0.2 * Math.min(1.3, c), mixBlendMode: 'screen', WebkitMaskImage: masque, maskImage: masque}}>
        <Img src={FUMEE} style={{position: 'absolute', left: -200 + derive, top: -100, width: 1500, height: 2200, opacity: 0.9}} />
        <Img
          src={FUMEE}
          style={{position: 'absolute', left: -300 - derive * 0.6, top: -300 + derive * 0.2, width: 1700, height: 2500, opacity: 0.6, transform: 'scaleX(-1)'}}
        />
      </div>
    </>
  );
};
