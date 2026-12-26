import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {backOut, clamp, easeInOut, hash, lin, type Jeu} from './minutage';

// La liste des recherches : des lignes illisibles qui montent de la lumière de l'anneau, trop vite,
// atteignent le plafond fixé par le cadre (jamais sur le texte) et débordent en gerbe de chaque côté.
// Dessinée derrière l'enceinte : le capot masque la sortie, les lignes tombent derrière elle.
const PAS = 44;
const VMAX = 26;
const LARGEUR_HAUT = 720;

// Défilement cumulé, image par image (accélère, puis freine à la carte technique).
const courbe = (kMax: number, kFin: number) => {
  const offs = [0];
  let v = 0;
  for (let i = 0; i < kMax; i++) {
    v = i < kFin ? Math.min(VMAX, 6 + 1.6 * i) : v * 0.78;
    offs.push(offs[i] + v);
  }
  return {offs, v};
};

const Rangee: React.FC<{n: number; w: number; s: number; flou?: number}> = ({n, w, s, flou = 0}) => {
  const x0 = -w / 2 + 34 * s;
  const l1 = (w - 200) * (0.35 + 0.6 * hash(n)) * 1;
  const l2 = (w - 260) * (0.2 + 0.5 * hash(n + 0.37));
  return (
    <>
      <circle cx={x0} cy={0} r={10 * s} fill="none" stroke="#C4B5FD" strokeWidth={3.5 * s} />
      <rect x={x0 + 28 * s} y={-11 * s} width={l1} height={18 * s} rx={9 * s} fill="#EDE9FE" opacity={0.95} />
      <rect x={x0 + 28 * s} y={13 * s} width={l2} height={9 * s} rx={4.5 * s} fill="#A78BFA" opacity={0.6} />
      <rect x={w / 2 - 78 * s} y={-6 * s} width={44 * s} height={10 * s} rx={5 * s} fill="#A78BFA" opacity={0.5} />
      {flou > 0.2 && <rect x={x0 + 28 * s} y={-11 * s} width={l1} height={18 * s + flou * 22} rx={9 * s} fill="#EDE9FE" opacity={0.16 * flou} />}
    </>
  );
};

export const Liste: React.FC<{jeu: Jeu; source: {x: number; y: number; largeur: number}; plafond: number}> = ({jeu, source, plafond}) => {
  const f = useCurrentFrame();
  const k = f - jeu.chute;
  if (k < 0) return null;
  const kFin = jeu.technique - jeu.chute;
  const {offs, v} = courbe(k, kFin);
  const off = offs[k];
  const depli = backOut(lin(k, 0, 9));
  const repli = easeInOut(lin(k, kFin + 4, kFin + 18));
  const bas = source.y;
  const course = bas - plafond;
  const hautPanneau = bas - course * depli * (1 - repli);
  const largeurBas = source.largeur * 0.8;
  const largeurA = (y: number) => largeurBas + (LARGEUR_HAUT - largeurBas) * clamp((bas - y) / course);
  const flou = Math.min(1, v / VMAX);

  // Colonne : lignes entre la sortie et le plafond.
  const colonne: React.ReactNode[] = [];
  for (let n = Math.max(0, Math.ceil((off - course) / PAS)); n <= Math.floor(off / PAS); n++) {
    const y = bas - (off - n * PAS);
    if (y < hautPanneau - 1) continue;
    const s = 0.7 + 0.3 * clamp((bas - y) / 220);
    colonne.push(
      <g key={n} transform={`translate(${source.x} ${y})`} opacity={clamp((y - hautPanneau + 30) / 60)}>
        <Rangee n={n} w={largeurA(y)} s={s} flou={flou} />
      </g>,
    );
  }

  // Gerbe : chaque ligne qui touche le plafond est éjectée d'un côté et tombe.
  const gerbe: React.ReactNode[] = [];
  let ke = 0;
  for (let n = 0; n * PAS + course <= off; n++) {
    while (offs[ke] < n * PAS + course) ke++;
    const tau = k - ke + (offs[ke] - (n * PAS + course)) / Math.max(1, offs[ke] - (offs[ke - 1] ?? 0));
    if (tau > 62) continue;
    const cote = n % 2 === 0 ? 1 : -1;
    const vx = cote * (5 + 7 * hash(n + 0.23));
    const vy = -(1.5 + 2.5 * hash(n + 0.71));
    const x = source.x + cote * (LARGEUR_HAUT / 2 - 150) + vx * tau;
    const y = plafond + 12 + vy * tau + 0.55 * tau * tau;
    const rot = cote * Math.min(16, 0.035 * tau * tau * (0.6 + hash(n + 0.5)));
    const s = 0.6 - 0.1 * Math.min(1, tau / 30);
    const a = 0.85 * clamp((1920 - y) / 200) * clamp((tau + 1) / 3) * (1 - lin(k, kFin + 14, kFin + 30));
    gerbe.push(
      <g key={`g${n}`} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={a}>
        <Rangee n={n} w={LARGEUR_HAUT * 0.9} s={1} />
      </g>,
    );
  }

  const pouce = Math.max(7, 240 / (1 + 0.18 * k));
  const rail = {x: source.x + LARGEUR_HAUT / 2 + 22, y: hautPanneau + 24, h: Math.max(0, bas - 90 - hautPanneau - 24)};

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="faisceau" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={bas} y2={hautPanneau - 20}>
            <stop offset="0" stopColor="#A78BFA" stopOpacity={0.45} />
            <stop offset="0.6" stopColor="#8B5CF6" stopOpacity={0.12} />
            <stop offset="1" stopColor="#6D28D9" stopOpacity={0} />
          </linearGradient>
        </defs>
        {hautPanneau < bas - 2 && (
          <path
            d={`M${source.x - largeurBas / 2},${bas} L${source.x + largeurBas / 2},${bas} L${source.x + largeurA(hautPanneau) / 2 + 50},${hautPanneau - 20} L${source.x - largeurA(hautPanneau) / 2 - 50},${hautPanneau - 20} Z`}
            fill="url(#faisceau)"
            style={{mixBlendMode: 'screen'}}
          />
        )}
        {gerbe}
        {colonne}
        {rail.h > 40 && (
          <g opacity={depli * (1 - repli)}>
            <rect x={rail.x} y={rail.y} width={7} height={rail.h} rx={3.5} fill="#A78BFA" opacity={0.2} />
            <rect x={rail.x} y={rail.y + 4 + 14 * lin(k, 0, 30)} width={7} height={Math.min(pouce, rail.h - 20)} rx={3.5} fill="#EDE9FE" opacity={0.85} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
