import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig} from 'remotion';
import {SousTitres, type Mot} from './SousTitres';

// Socle commun : le son validé par Thomas (ne pas y toucher), le texte géant, et une scène jouée par la troupe.
export type PriseTroupe = {id: string; blocs: {texte: string; debut: number}[]; finChute: number; technique: number; explication: number; fin: number; phrases: Mot[][]};
export const FPS = 30;
export const DEBUT = 5;
const SORTIE = 54;
export const im = (s: number) => DEBUT + Math.round(s * FPS);
export const dureeHistoire = (p: PriseTroupe) => im(p.fin) + SORTIE;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Histoire: React.FC<{prise: PriseTroupe; bruitage: string; children: React.ReactNode; hautTexte?: number}> = ({prise, bruitage, children, hautTexte}) => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: '#150A26', overflow: 'hidden'}}>
      {children}
      <SousTitres phrases={prise.phrases} fps={fps} decalage={DEBUT} haut={hautTexte} etiquette={prise.phrases.length - 2} />
      <Audio src={staticFile('son/scene-salle.wav')} loop volume={0.06} />
      <Sequence from={DEBUT} layout="none"><Audio src={staticFile(`son/prise/${prise.id}.wav`)} /></Sequence>
      <Sequence from={im(prise.finChute) + 7} layout="none"><Audio src={staticFile(`son/bruitages/${bruitage}.wav`)} volume={0.6} /></Sequence>
      <Sequence from={im(prise.fin) + 2} layout="none">
        <Audio src={staticFile('son/musique-reprise.wav')} volume={(i) => 0.35 * interpolate(i, [SORTIE - 24, SORTIE - 4], [1, 0], cl)} />
      </Sequence>
    </AbsoluteFill>
  );
};
