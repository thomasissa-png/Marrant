import React from 'react';
import {AbsoluteFill, interpolate, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {Histoire, im, type PriseTroupe} from '../troupe/Histoire';

// Archive détournée : un vrai film ancien, le violet dans les ombres, sous un texte posé sur le noir.
// Repères fixes de la marque : bande noire, bandeau blanc, filet violet, signature, toujours au même endroit.
const HAUT_FILM = 664;

export const Archive: React.FC<{prise: PriseTroupe; bruitage: string; film?: string; pousse?: [number, number]; musique?: string}> = ({prise, bruitage, film = prise.id, pousse, musique = prise.id}) => {
  const f = useCurrentFrame();
  // poussée très lente pendant le silence : l'image reste vivante sans rien annoncer
  const z = pousse && f < im(pousse[1]) ? interpolate(f, [im(pousse[0]), im(pousse[1])], [1, 1.1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  return (
    <Histoire prise={prise} bruitage={bruitage} hautSignature={212} basTexte={HAUT_FILM - 26} musique={`musique/${musique}`}>
      <AbsoluteFill style={{top: HAUT_FILM, height: 1920 - HAUT_FILM, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile(`film/${film}.mp4`)} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1360, transform: `scale(${z})`, transformOrigin: '50% 35%'}} />
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%, rgba(13,13,13,0) 55%, rgba(13,13,13,0.35) 100%)'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: HAUT_FILM - 6, width: 1080, height: 6, background: '#7C3AED'}} />
    </Histoire>
  );
};
