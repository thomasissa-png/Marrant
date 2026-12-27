import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {Cuisine} from './decors/alexaCuisine';
import {Enceinte, Comptoir} from './decors/alexaObjets';
import {Histoire, im, type PriseTroupe} from './Histoire';
import {cligner, Perso, respirer, suivre} from './Perso';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Caméra : avance très lente et légère dérive, aucune coupe.
const Camera: React.FC<{f: number; total: number}> = ({f, total}) => {
  const camera = useThree((s) => s.camera);
  const t = f / total;
  camera.position.set(0.05 + 0.05 * Math.sin(f / 80), 1.4 + 0.02 * Math.sin(f / 110), 4.7 - 0.4 * t);
  camera.lookAt(-0.1, 0.58, -0.6);
  return null;
};

/** Anneau de l'enceinte : 0 éteint, 1 plein ; « tourne » fait courir la lumière. */
const anneau = (f: number, p: PriseTroupe) => {
  const alexa = im(p.phrases[0][5].debut);
  const ecoute = interpolate(f, [alexa, alexa + 4, im(p.phrases[1][4].fin) + 2, im(p.phrases[2][0].debut)], [0, 1, 1, 0], cl);
  const mots = p.phrases[4].map((m) => {
    const d = im(m.debut);
    const fi = Math.max(im(m.fin), d + 3);
    return interpolate(f, [d - 1, d + 1, fi], [0, 1, 0.35], cl) * (f < fi + 2 ? 1 : interpolate(f, [fi + 2, fi + 6], [1, 0], cl));
  });
  const lit = Math.max(...mots);
  const fin = im(p.phrases[4][6].fin);
  const reste = f >= im(p.phrases[4][0].debut) ? interpolate(f, [fin, fin + 30], [0.5, 0.18], cl) : 0;
  return {niveau: Math.max(0.12, ecoute, lit, reste), tourne: ecoute > 0.01 ? 1 : 0, lit: lit};
};

export const Alexa: React.FC<{prise: PriseTroupe}> = ({prise}) => {
  const f = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const P = prise.phrases;
  const jeDis = im(P[0][2].debut);
  const parce = im(P[2][0].debut);
  const cEst = im(P[2][3].debut);
  const question = im(P[3][0].debut);
  const chute = im(prise.blocs[4].debut);
  const lit = im(P[4][2].debut);
  const histo = im(P[4][4].debut);
  const recherches = im(P[4][6].debut);
  const finChute = im(P[4][6].fin);
  const expl = im(P[6][0].debut);
  const fin = im(prise.fin);

  // regard : x vers l'enceinte (droite), y vers le bas de l'enceinte
  const rx = suivre(f, [[0, 0], [jeDis, 0.78, 5], [parce, 0, 4], [lit, 0.78, 4], [recherches, 0, 4], [expl + 4, 0.78, 4], [expl + 20, 0, 4]]);
  const ry = suivre(f, [[0, 0], [jeDis, -0.38, 5], [parce, 0, 4], [lit, -0.38, 4], [recherches, 0.05, 4], [finChute + 10, 0.22, 30], [expl + 4, -0.2, 4], [expl + 20, 0.22, 4]]);
  // paupière de repos : dépité, las, puis réveillé, écarquillé
  const repos = suivre(f, [[0, 0.45], [parce, 0.5, 6], [question, 0.12, 4], [histo, 0, 3], [finChute + 40, 0.1, 20]]);
  const longClin = interpolate(f, [cEst, cEst + 4, cEst + 12, cEst + 19], [0, 1, 1, 0], cl);
  const paupiere = Math.max(longClin, cligner(f, [62, question + 36, fin + 20], repos));
  const pupille = suivre(f, [[0, 1], [histo, 0.6, 3], [expl, 0.8, 8]]);
  const penche = suivre(f, [[0, 0], [question, 1, 5], [finChute + 2, 0, 40]]);
  const descend = suivre(f, [[0, 0], [finChute + 2, 1, 44]]);
  const a = anneau(f, prise);

  return (
    <Histoire prise={prise} bruitage="enceinte">
      <ThreeCanvas width={width} height={height} shadows camera={{position: [0, 1.4, 4.7], fov: 40}} gl={{toneMapping: THREE.NeutralToneMapping}}>
        <Camera f={f} total={durationInFrames} />
        <color attach="background" args={['#0D0D0D']} />
        <hemisphereLight args={['#FFFFFF', '#A78BFA', 0.95]} />
        <ambientLight intensity={0.35} color="#EDE9FE" />
        <spotLight position={[-2.6, 2.4, 2.2]} intensity={70} angle={0.55} penumbra={0.8} color="#FFFFFF" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} target-position={[-0.3, 0.3, -0.7]} />
        <directionalLight position={[0.5, 1.5, 5]} intensity={0.9} color="#FFFFFF" />
        <directionalLight position={[-1, 3, -4]} intensity={2.2} color="#A78BFA" />
        <pointLight position={[0.2, 1.6, -2.1]} intensity={6} distance={5} color="#8B5CF6" />
        <pointLight position={[-1.9, 0.6, -1.1]} intensity={4} distance={3.5} color="#EDE9FE" />
        <Cuisine frigo={1} />
        <Comptoir />
        <Enceinte position={[0.42, 0, 0.18]} niveau={a.niveau} tourne={a.tourne} f={f} />
        <pointLight position={[0.42, 0.62, 0.1]} intensity={0.4 + 1.8 * a.niveau} distance={2.4} color={new THREE.Color('#FFFFFF').lerp(new THREE.Color('#8B5CF6'), 0.5 + 0.5 * Math.sin(f / 9))} />
        <group position={[-0.32, -0.74 - 0.4 * descend, -0.78 + 0.1 * penche]} rotation={[0.1 * penche, 0, 0]}>
          <Perso couleur="#8B5CF6" jeu={{regard: [rx, ry], paupiere, pupille, hauteur: respirer(f)}}>
            <Pyjama />
          </Perso>
        </group>
      </ThreeCanvas>
    </Histoire>
  );
};

// Haut de pyjama rayé, col, et quatre mèches en bataille.
const Pyjama: React.FC = () => (
  <group>
    {Array.from({length: 7}, (_, i) => (
      <mesh key={i} position={[0, 0.3 + i * 0.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.735, 0.735, 0.1, 48, 1, true]} />
        <meshStandardMaterial color={i % 2 ? '#FFFFFF' : '#4C1D95'} roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
    ))}
    {/* col à deux pointes, ouvert au milieu : sans l'ouverture, il se lit comme une bouche */}
    {[-1, 1].map((c) => (
      <group key={c}>
        <mesh position={[0, 0.98, 0]} rotation={[Math.PI / 2, 0, Math.PI / 2 + (c < 0 ? 0.16 : -0.16 - 2.6)]} castShadow>
          <torusGeometry args={[0.73, 0.035, 10, 48, 2.6]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.85} />
        </mesh>
        <mesh position={[c * 0.2, 0.9, 0.735]} rotation={[-0.12, c * 0.2, c * -0.55]} scale={[1, 1, 0.22]} castShadow>
          <coneGeometry args={[0.15, 0.24, 3]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.85} />
        </mesh>
      </group>
    ))}
    <mesh position={[0, 0.76, 0.745]} castShadow>
      <sphereGeometry args={[0.035, 16, 16]} />
      <meshStandardMaterial color="#0D0D0D" roughness={0.4} />
    </mesh>
    {[[-0.3, 0.9, 0.35, 0.2], [-0.1, 0.3, -0.3, 0.26], [0.1, -0.45, 0.4, 0.22], [0.3, -1.0, -0.1, 0.18]].map(([x, rz, rx, l], i) => (
      <mesh key={i} position={[x, 2.08 - x * x * 1.2, 0.12 - (i % 2) * 0.12]} rotation={[rx, 0, rz]} castShadow>
        <capsuleGeometry args={[0.12, l, 8, 16]} />
        <meshStandardMaterial color="#2A2A2A" roughness={0.8} />
      </mesh>
    ))}
  </group>
);
