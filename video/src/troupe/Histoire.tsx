import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useVideoConfig} from 'remotion';
import {POLICE} from '../commun/polices';
import {SousTitres, SUR, type Mot} from './SousTitres';

// Socle commun : le son validé par Thomas (ne pas y toucher), le texte géant, et une scène jouée par la troupe.
export type PriseTroupe = {id: string; blocs: {texte: string; debut: number}[]; finChute: number; technique: number; explication: number; fin: number; phrases: Mot[][]};
export const FPS = 30;
export const DEBUT = 5;
const SORTIE = 54;
const MUSIQUE = 0.18;
export const im = (s: number) => DEBUT + Math.round(s * FPS);
export const dureeHistoire = (p: PriseTroupe) => im(p.fin) + SORTIE;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Histoire: React.FC<{prise: PriseTroupe; bruitage: string; children: React.ReactNode; hautTexte?: number; hautSignature?: number; basTexte?: number; musique?: string}> = ({prise, bruitage, children, hautTexte, hautSignature = SUR.bas - 92, basTexte, musique = 'musique'}) => {
  const {fps} = useVideoConfig();
  // fin de la première des deux petites phrases : là commence le grand silence
  const silence = im(prise.phrases[prise.phrases.length - 4].slice(-1)[0].fin);
  return (
    <AbsoluteFill style={{backgroundColor: '#0D0D0D', overflow: 'hidden'}}>
      {children}
      <SousTitres phrases={prise.phrases} fps={fps} decalage={DEBUT} haut={hautTexte} bas={basTexte} etiquette={prise.phrases.length - 2} />
      {/* signature, la même que sur nos posts : toujours au même endroit, dans la zone sûre */}
      <div style={{position: 'absolute', left: SUR.gauche, top: hautSignature, display: 'flex', alignItems: 'center', gap: 6, padding: '6px 28px 6px 8px', borderRadius: 22, background: '#0D0D0D', fontFamily: POLICE, fontWeight: 700, fontSize: 44, color: '#FFFFFF'}}>
        <Img src={staticFile('logo-d.png')} style={{width: 72, height: 72}} />
        deviens-marrant.fr
      </div>
      <Audio src={staticFile('son/scene-salle.wav')} loop volume={0.06} />
      {/* musique basse, environ 18 dB sous la voix ; elle se tait dans le silence d'avant la chute, revient sous l'explication */}
      <Sequence durationInFrames={silence + 8} layout="none">
        <Audio src={staticFile(`son/${musique}-boucle.wav`)} volume={(i) => MUSIQUE * interpolate(i, [silence, silence + 7], [1, 0], cl)} />
      </Sequence>
      <Sequence from={im(prise.technique) - 4} durationInFrames={im(prise.fin) + 6 - im(prise.technique)} layout="none">
        <Audio src={staticFile(`son/${musique}-boucle.wav`)} volume={(i) => MUSIQUE * interpolate(i, [0, 5], [0, 1], cl)} />
      </Sequence>
      <Sequence from={DEBUT} layout="none"><Audio src={staticFile(`son/prise/${prise.id}.wav`)} /></Sequence>
      <Sequence from={im(prise.finChute) + 7} layout="none"><Audio src={staticFile(`son/bruitages/${bruitage}.wav`)} volume={0.6} /></Sequence>
      <Sequence from={im(prise.fin) + 2} layout="none">
        <Audio src={staticFile(`son/${musique}-reprise.wav`)} volume={(i) => 0.35 * interpolate(i, [SORTIE - 24, SORTIE - 4], [1, 0], cl)} />
      </Sequence>
    </AbsoluteFill>
  );
};
