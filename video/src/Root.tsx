import React from 'react';
import {Composition} from 'remotion';
import './commun/polices';
import {ALEXA} from './commun/types';
import {DUREE_OBJET, Objet} from './objet/Objet';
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
  </>
);
