import React from 'react';
import {Composition} from 'remotion';
import './commun/polices';
import {ALEXA} from './commun/types';
import {DUREE_OBJET, Objet} from './objet/Objet';
import {Club, dureeClub, type PropsClub} from './club/Club';
import {dureeHistoire, type PriseTroupe} from './troupe/Histoire';
import {Noel} from './troupe/Noel';
import {Archive} from './archive/Archive';
import {Alexa} from './troupe/Alexa';
import priseAlexa from './prise/alexa.json';
import priseNoel from './prise/noel.json';
import priseDiscours from './prise/discours.json';
import priseVisio from './prise/visio.json';
import priseAppart from './prise/appart.json';
import priseDiscretion from './prise/discretion.json';
import priseRobert from './prise/robert.json';
import priseNote from './prise/note.json';
import priseVaisselle from './prise/vaisselle.json';
import priseCourse from './prise/course.json';
import priseWifi from './prise/wifi.json';
import {DUREE_SCENE, Scene} from './scene/Scene';

// Lot S02 (1er au 7 janvier) : [nom, prise, bruit de la situation]. Le zoom lent couvre le silence d'avant la chute.
const LOT: [string, unknown, string][] = [
  ['Discours', priseDiscours, 'micro'],
  ['Visio', priseVisio, 'cloison'],
  ['Appart', priseAppart, 'stylo'],
  ['Discretion', priseDiscretion, 'fontaine'],
  ['Robert', priseRobert, 'tampon'],
  ['Note', priseNote, 'rature'],
  ['Vaisselle', priseVaisselle, 'assiette'],
  ['Course', priseCourse, 'plots'],
  ['Wifi', priseWifi, 'couvert'],
];
const pousse = (p: PriseTroupe): [number, number] => {
  const n = p.phrases.length;
  return [p.phrases[n - 4].slice(-1)[0].fin, p.phrases[n - 3][0].debut - 0.05];
};

const format = {fps: 30, width: 1080, height: 1920} as const;

export const Root: React.FC = () => (
  <>
    <Composition
      id="Scene"
      component={Scene}
      durationInFrames={DUREE_SCENE(ALEXA)}
      calculateMetadata={({props}) => ({durationInFrames: DUREE_SCENE(props)})}
      defaultProps={ALEXA}
      {...format}
    />
    <Composition id="Objet" component={Objet} durationInFrames={DUREE_OBJET} defaultProps={ALEXA} {...format} />
    <Composition
      id="Club"
      component={Club}
      durationInFrames={300}
      calculateMetadata={({props}) => ({durationInFrames: dureeClub(props)})}
      defaultProps={{bruitage: 'horloge', prise: {id: 'essai', blocs: [{texte: ALEXA.installation, debut: 0}], finChute: 2, technique: 3, explication: 4, fin: 6}, technique: ALEXA.technique, explication: ALEXA.explication} as PropsClub}
      {...format}
    />
    <Composition id="Noel" component={Noel} durationInFrames={dureeHistoire(priseNoel as PriseTroupe)} defaultProps={{prise: priseNoel as PriseTroupe}} {...format} />
    <Composition id="Alexa" component={Alexa} durationInFrames={dureeHistoire(priseAlexa as PriseTroupe)} defaultProps={{prise: priseAlexa as PriseTroupe}} {...format} />
    <Composition id="ArchiveNoel" component={Archive} durationInFrames={dureeHistoire(priseNoel as PriseTroupe)} defaultProps={{prise: priseNoel as PriseTroupe, bruitage: 'horloge', pousse: [8.2, 9.16] as [number, number]}} {...format} />
    <Composition id="ArchiveAlexa" component={Archive} durationInFrames={dureeHistoire(priseAlexa as PriseTroupe)} defaultProps={{prise: priseAlexa as PriseTroupe, bruitage: 'enceinte', pousse: [5.62, 6.7] as [number, number]}} {...format} />
    {LOT.map(([nom, x, bruitage]) => {
      const prise = x as PriseTroupe;
      return <Composition key={nom} id={`Archive${nom}`} component={Archive} durationInFrames={dureeHistoire(prise)} defaultProps={{prise, bruitage, pousse: pousse(prise)}} {...format} />;
    })}
  </>
);
