import React from 'react';
import {OffthreadVideo, staticFile} from 'remotion';
import {Histoire, type PriseTroupe} from '../troupe/Histoire';

// Archive détournée : un vrai film du domaine public aux couleurs de la marque, sous un texte posé sur le noir.
export const Archive: React.FC<{prise: PriseTroupe; bruitage: string}> = ({prise, bruitage}) => (
  <Histoire prise={prise} bruitage={bruitage} hautSignature={212} hautTexte={320}>
    <OffthreadVideo src={staticFile(`film/${prise.id}.mp4`)} muted style={{position: 'absolute', left: 0, top: 640, width: 1080, height: 1360}} />
  </Histoire>
);
