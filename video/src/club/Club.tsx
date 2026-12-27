import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {POLICE} from '../commun/polices';
import {Decor} from '../scene/Decor';
import {Micro} from '../scene/Micro';
import {ajuster, typo} from '../scene/Texte';
import {GRAIN} from '../scene/textures';

// « Au micro » : une vanne racontée d'un trait, plan unique, comme filmée depuis la salle.
// Rien n'annonce la chute : même lumière, mêmes sous-titres, même rythme. Un temps avant, un bruit de la situation après : jamais de rires (Thomas, 26/12).
export type Prise = {id: string; blocs: {texte: string; debut: number}[]; finChute: number; technique: number; explication: number; fin: number};
export type PropsClub = {bruitage: string; prise: Prise; technique: string; explication: string};

const FPS = 30;
const DEBUT = 5;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const im = (s: number) => DEBUT + Math.round(s * FPS);
const SORTIE = 54;
export const dureeClub = (p: PropsClub) => im(p.prise.fin) + SORTIE;

export const Club: React.FC<PropsClub> = ({prise, technique, explication, bruitage}) => {
  const f = useCurrentFrame();
  const fin = im(prise.fin);
  const duree = fin + SORTIE;
  const bruit = im(prise.finChute) + 7;
  const carte = im(prise.technique);
  const suite = im(prise.explication);

  // Caméra tenue à la main : dérive lente, jamais calée sur le texte.
  const s = (a: number, b: number) => Math.sin(f / a + b);
  const x = 7 * s(47, 0.4) + 3 * s(19, 2.1);
  const y = 5 * s(61, 1.7) + 2.5 * s(23, 0.3);
  const r = 0.22 * s(71, 0.9) + 0.08 * s(29, 2.6);
  const zoom = interpolate(f, [0, duree], [1.16, 1.22]);
  const vie = 0.02 * Math.sin(f * 0.21) + 0.012 * Math.sin(f * 0.53 + 1.3);

  let courant = 0;
  prise.blocs.forEach((b, i) => {
    if (f >= im(b.debut) - 2) courant = i;
  });
  const bloc = ajuster(typo(prise.blocs[courant].texte), 880, 330, 66, 86, 1.12, 3);
  const c = interpolate(f, [carte - 2, carte + 6], [0, 1], cl);
  const d = interpolate(f, [suite - 2, suite + 6], [0, 1], cl);

  return (
    <AbsoluteFill style={{backgroundColor: '#0D0D0D', overflow: 'hidden', fontFamily: POLICE}}>
      <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${zoom})`, transformOrigin: '620px 1050px'}}>
        <Decor cle={1.12 + vie} ouverture={1.12} frame={f} chaud={0.35} violet={1.15} />
        <Micro cle={1.12 + vie} face={0.7} violet={1.15} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 820px 1200px at 560px 980px, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)'}} />

      <div style={{position: 'absolute', left: 100, top: 330, width: 880, fontWeight: 800, fontSize: bloc.taille, lineHeight: 1.12, letterSpacing: '-0.02em', color: '#FFFFFF', textShadow: '0 3px 18px rgba(0,0,0,0.75)'}}>
        {bloc.lignes.map((l, i) => (
          <div key={i} style={{whiteSpace: 'nowrap'}}>{l.join(' ')}</div>
        ))}
      </div>

      <div style={{position: 'absolute', left: 100, top: 1450, width: 840, opacity: c, textShadow: '0 2px 14px rgba(0,0,0,0.9)'}}>
        <div style={{fontSize: 64, fontWeight: 800, color: '#B79CFF', letterSpacing: '-0.01em'}}>{typo(technique)}</div>
        <div style={{fontSize: 50, lineHeight: 1.18, opacity: d, fontWeight: 600, color: '#FFF9F0', marginTop: 8}}>{typo(explication)}</div>
      </div>

      <AbsoluteFill style={{backgroundImage: `url(${GRAIN})`, backgroundPosition: `${(f * 97) % 256}px ${(f * 61) % 256}px`, opacity: 0.07}} />

      {/* à peine audible : plus forte, elle bouche le silence d'avant la chute */}
      <Audio src={staticFile('son/scene-salle.wav')} loop volume={0.06} />
      <Sequence from={DEBUT} layout="none">
        <Audio src={staticFile(`son/prise/${prise.id}.wav`)} />
      </Sequence>
      <Sequence from={bruit} layout="none">
        <Audio src={staticFile(`son/bruitages/${bruitage}.wav`)} volume={0.6} />
      </Sequence>
      <Sequence from={fin + 2} layout="none">
        <Audio src={staticFile('son/musique-reprise.wav')} volume={(i) => 0.35 * interpolate(i, [SORTIE - 24, SORTIE - 4], [1, 0], cl)} />
      </Sequence>
    </AbsoluteFill>
  );
};
