import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo} from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {Salon, Horloge} from './decors/noelDecor';
import {Table} from './decors/noelTable';
import {Histoire, im, type PriseTroupe} from './Histoire';
import {cligner, Perso, respirer, suivre} from './Perso';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Caméra : avance très lente et légère dérive, aucune coupe.
const Camera: React.FC<{f: number; total: number}> = ({f, total}) => {
  const {camera} = useThree();
  useLayoutEffect(() => {
    const t = f / total;
    camera.position.set(0.13 + 0.06 * Math.sin(f / 95), 2.55 + 0.03 * Math.sin(f / 70), interpolate(t, [0, 1], [9.7, 9.4]));
    camera.lookAt(0.13 + 0.03 * Math.sin(f / 120), 1.3, 0);
    camera.updateProjectionMatrix();
  }, [camera, f, total]);
  return null;
};

// Couronne en papier doré : un ruban en zigzag.
const Couronne: React.FC<{r: number; h: number; pointes?: number}> = ({r, h, pointes = 7}) => {
  const geo = useMemo(() => {
    const n = pointes * 2;
    const pos: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const haut = i % 2 === 0 ? h : h * 0.45;
      const rh = r * 1.08;
      pos.push(Math.sin(a) * r, 0, Math.cos(a) * r, Math.sin(a) * rh, haut, Math.cos(a) * rh);
      if (i < n) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, [r, h, pointes]);
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial color="#F2C14E" metalness={0.35} roughness={0.45} side={THREE.DoubleSide} />
    </mesh>
  );
};

export const Noel: React.FC<{prise: PriseTroupe}> = ({prise}) => {
  const f = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const mots = prise.phrases;
  const parents = im(mots[1][0].debut); // « mes parents »
  const ahOuais = im(mots[3][2].debut); // « Ah ouais ? »
  const ils = im(mots[4][0].debut); // « Ils ont cherché »
  const finMoment = im(mots[4][4].fin);
  const puis = im(mots[5][0].debut);
  const rien = im(mots[5][1].fin);
  const explication = im(prise.technique);
  const fin = im(prise.fin);
  const tEteinte = im(prise.finChute) + 14; // juste après le premier coup d'horloge

  // Regards (x vers la droite de l'écran, y vers le haut). « Toi » = la caméra, légèrement vers le centre.
  const pose = (sens: 1 | -1) => {
    const toi = 0.13 * sens;
    const rx = suivre(f, [
      [0, toi],
      [parents + 1, 0.92 * sens, 5], // se regardent, complices
      [parents + 31, toi, 4],
      [ils - 4, sens > 0 ? 0.62 : -0.62, 4], // cherchent en haut, chacun de son côté
      [ils + 20 + (sens > 0 ? 0 : 3), sens > 0 ? -0.25 : 0.3, 4], // puis en bas
      [finMoment + 3, 0.95 * sens, 10], // lentement l'un vers l'autre
      [puis - 9, toi, 4],
      [tEteinte + 10, 0.05 * sens, 5], // leurs assiettes
      [fin - 18, toi, 4], // dernier coup d'œil
    ]);
    const ry = suivre(f, [
      [0, 0.12],
      [parents + 1, 0.05, 5],
      [parents + 31, 0.12, 4],
      [ils - 4, sens > 0 ? 0.78 : 0.7, 4],
      [ils + 20 + (sens > 0 ? 0 : 3), -0.55, 4],
      [finMoment + 3, 0.02, 10],
      [puis - 9, 0.12, 4],
      [tEteinte + 10, -0.95, 5],
      [fin - 18, 0.12, 4],
    ]);
    return [rx, ry] as [number, number];
  };

  const fige = interpolate(f, [ahOuais - 2, ahOuais + 1, ils - 6, ils - 2], [0, 1, 1, 0], cl);
  const paupiere = (cles: number[], decal: number) => {
    const repos = suivre(f, [[0, 0.3], [parents - 3, 0.18, 5], [ahOuais - 2, 0, 3], [ils - 6, 0.14, 4], [tEteinte + 10, 0.42, 6], [fin - 18, 0.2, 4]]);
    return cligner(f, cles.map((c) => c + decal), repos);
  };
  const pupille = suivre(f, [[0, 1.15], [parents - 3, 1, 5], [ahOuais - 2, 0.7, 3], [ils - 6, 0.95, 4]]);
  const penche = suivre(f, [[0, 0.09], [parents - 3, 0, 7]]);
  const sursaut = suivre(f, [[0, 0], [parents - 3, 0.03, 7], [ahOuais - 2, 0.07, 3], [ils - 6, 0.03, 6], [tEteinte + 10, -0.02, 10]]);
  const tourne = (sens: 1 | -1) =>
    sens * suivre(f, [[0, 0], [parents + 1, 0.16, 6], [parents + 31, 0, 6], [finMoment + 3, 0.1, 12], [puis - 9, 0, 5]]);
  const souffle = (phase: number) => respirer(f, phase) * (1 - fige);
  const eteinte = interpolate(f, [tEteinte, tEteinte + 5], [0, 1], cl);

  // Clignements naturels, décalés ; aucun pendant qu'ils sont figés ; un seul ensemble sur « rien ».
  const cliPere = [38, 126, ils - 6, rien - 3, explication + 2, explication + 50, fin + 14];
  const cliMere = [47, 131, ils - 3, rien - 3, explication + 20, explication + 70, fin + 22];

  const regardPere = pose(1);
  const regardMere = pose(-1);
  return (
    <Histoire prise={prise} bruitage="horloge">
      <ThreeCanvas width={width} height={height} shadows camera={{position: [0, 2.55, 11.6], fov: 36}} gl={{toneMapping: THREE.ACESFilmicToneMapping}}>
        <Camera f={f} total={durationInFrames} />
        <color attach="background" args={['#5A2050']} />
        <hemisphereLight args={['#FFD9B0', '#6A2450', 1.5]} />
        {/* éclaire le mur du fond : sans elle, le haut de l'image est noir */}
        <pointLight position={[0, 4.2, -2]} intensity={30} distance={11} color="#B98CFF" />
        <spotLight position={[-3.5, 7.5, 7]} intensity={260} angle={0.42} penumbra={0.85} decay={2} castShadow color="#FFD7A3" shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} target-position={[0, 1, 0.5]} />
        <spotLight position={[4, 5, -2.5]} intensity={70} angle={0.6} penumbra={1} decay={2} color="#B58CFF" />
        <pointLight position={[0, 3.2, 4]} intensity={6} distance={12} color="#FFB877" />
        <Salon f={f} />
        <Horloge f={f} position={[0, 2.02, -3.85]} r={0.38} />
        <Table f={f} eteinte={eteinte} tEteinte={tEteinte} />
        <Perso couleur="#2E8C7E" position={[-0.76, -0.05, 0]} taille={1.06} jeu={{regard: regardPere, paupiere: paupiere(cliPere, 0), pupille, hauteur: souffle(0) + sursaut, penche: -penche, tourne: tourne(1)}}>
          <group position={[0, 1.83, 0]} rotation={[0.05, 0, 0.1]}><Couronne r={0.53} h={0.36} /></group>
        </Perso>
        <Perso couleur="#F07D62" position={[0.76, -0.12, 0.02]} taille={0.97} jeu={{regard: regardMere, paupiere: paupiere(cliMere, 0), pupille, hauteur: souffle(2) + sursaut * 0.9, penche: penche * 1.1, tourne: tourne(-1)}}>
          <group position={[0, 1.83, 0]} rotation={[0.05, 0, -0.14]}><Couronne r={0.53} h={0.3} pointes={6} /></group>
        </Perso>
      </ThreeCanvas>
    </Histoire>
  );
};
