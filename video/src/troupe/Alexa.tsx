import {ThreeCanvas} from '@remotion/three';
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Histoire, type PriseTroupe} from './Histoire';
import {cligner, Perso, respirer} from './Perso';

export const Alexa: React.FC<{prise: PriseTroupe}> = ({prise}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <Histoire prise={prise} bruitage="enceinte">
      <ThreeCanvas width={width} height={height} shadows camera={{position: [0, 2.0, 7.2], fov: 40}}>
        <ambientLight intensity={0.7} />
        <Perso couleur="#E9B44C" position={[0, 0, 0]} jeu={{regard: [0, 0], paupiere: cligner(f, [40, 130], 0.4), hauteur: respirer(f)}} />
      </ThreeCanvas>
    </Histoire>
  );
};
