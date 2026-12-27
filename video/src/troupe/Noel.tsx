import {ThreeCanvas} from '@remotion/three';
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Histoire, im, type PriseTroupe} from './Histoire';
import {cligner, Perso, respirer, suivre} from './Perso';

export const Noel: React.FC<{prise: PriseTroupe}> = ({prise}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const chute = im(prise.blocs[4].debut);
  const x = suivre(f, [[0, 0], [chute + 6, 0.7]]);
  return (
    <Histoire prise={prise} bruitage="horloge">
      <ThreeCanvas width={width} height={height} shadows camera={{position: [0, 2.0, 7.2], fov: 40}}>
        <ambientLight intensity={0.7} />
        <spotLight position={[3, 7, 6]} intensity={160} angle={0.6} penumbra={0.9} castShadow color="#ffdcae" />
        <Perso couleur="#5FA8A0" position={[-0.95, 0, 0]} jeu={{regard: [x, 0], paupiere: cligner(f, [40, 130]), hauteur: respirer(f)}} />
        <Perso couleur="#F08A6C" position={[0.95, -0.15, 0]} jeu={{regard: [-x, 0], paupiere: cligner(f, [44, 133]), hauteur: respirer(f, 2)}} />
      </ThreeCanvas>
    </Histoire>
  );
};
