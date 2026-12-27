import React from 'react';
import {Composition} from 'remotion';
import './commun/polices';
import {ALEXA} from './commun/types';
import {DUREE_OBJET, Objet} from './objet/Objet';
import {Club, dureeClub, type PropsClub} from './club/Club';
import {DUREE_SCENE, Scene} from './scene/Scene';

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
  </>
);
