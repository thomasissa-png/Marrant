import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import * as THREE from 'three';
import {graine, Halo, useHalo} from './noelDecor';

// Table de fête vue de ta place : nappe, bûche, plateau de fromage troué, assiettes, verres, bougies.
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const PLATEAU = 0.35; // hauteur du dessus de table

const Assiette: React.FC<{position: [number, number, number]}> = ({position}) => {
  const geo = useMemo(() => new THREE.LatheGeometry([new THREE.Vector2(0, 0), new THREE.Vector2(0.3, 0.005), new THREE.Vector2(0.36, 0.03), new THREE.Vector2(0.48, 0.06), new THREE.Vector2(0.5, 0.055), new THREE.Vector2(0.38, 0.02), new THREE.Vector2(0, 0.012)], 40), []);
  return (
    <group position={position}>
      <mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial color="#FBF7EF" roughness={0.35} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.41, 0.44, 40]} /><meshStandardMaterial color="#D9A441" metalness={0.5} roughness={0.4} /></mesh>
    </group>
  );
};

const Verre: React.FC<{position: [number, number, number]}> = ({position}) => {
  const geo = useMemo(() => new THREE.LatheGeometry([new THREE.Vector2(0.001, 0), new THREE.Vector2(0.13, 0), new THREE.Vector2(0.13, 0.015), new THREE.Vector2(0.02, 0.03), new THREE.Vector2(0.018, 0.28), new THREE.Vector2(0.1, 0.34), new THREE.Vector2(0.135, 0.46), new THREE.Vector2(0.12, 0.6)], 24), []);
  return (
    <group position={position}>
      <mesh geometry={geo}><meshStandardMaterial color="#F4F0FF" transparent opacity={0.32} roughness={0.05} metalness={0.1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <mesh position={[0, 0.42, 0]}><cylinderGeometry args={[0.122, 0.085, 0.13, 20]} /><meshStandardMaterial color="#8E1230" roughness={0.2} /></mesh>
    </group>
  );
};

const Buche: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position} rotation={[0, 0.12, 0]}>
    <mesh position={[0, 0.03, 0]} scale={[1, 1, 0.5]} castShadow receiveShadow><cylinderGeometry args={[0.72, 0.72, 0.04, 36]} /><meshStandardMaterial color="#F6F1E6" roughness={0.4} /></mesh>
    <mesh position={[0, 0.27, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow><cylinderGeometry args={[0.22, 0.22, 1.0, 28]} /><meshStandardMaterial color="#6E3A22" roughness={0.85} /></mesh>
    {/* stries d'écorce au chocolat */}
    {Array.from({length: 7}, (_, i) => (
      <mesh key={i} position={[-0.42 + i * 0.14, 0.27, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.222, 0.014, 6, 24]} /><meshStandardMaterial color="#47220F" roughness={0.9} /></mesh>
    ))}
    {[-1, 1].map((c) => (
      <group key={c} position={[c * 0.505, 0.27, 0]} rotation={[0, (c * Math.PI) / 2, 0]}>
        <mesh><circleGeometry args={[0.2, 24]} /><meshStandardMaterial color="#F3E3C6" roughness={0.7} /></mesh>
        <mesh position={[0, 0, 0.002]}><ringGeometry args={[0.08, 0.11, 24]} /><meshStandardMaterial color="#6B3A22" /></mesh>
      </group>
    ))}
    {/* houx et sucre glace */}
    <group position={[0.15, 0.5, 0.02]}>
      {[-1, 1].map((c) => (
        <mesh key={c} position={[c * 0.09, 0, 0]} rotation={[0.3, 0, c * 0.5]} scale={[1, 0.42, 0.2]}><sphereGeometry args={[0.11, 12, 10]} /><meshStandardMaterial color="#2F8A4C" roughness={0.6} /></mesh>
      ))}
      {[[0, 0.03], [0.045, 0.0], [-0.04, 0.0]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.04, 0.05 + z]}><sphereGeometry args={[0.035, 12, 10]} /><meshStandardMaterial color="#D7263D" roughness={0.3} /></mesh>
      ))}
    </group>
    {Array.from({length: 18}, (_, i) => (
      <mesh key={i} position={[(graine(i + 3) - 0.5) * 0.9, 0.43 + graine(i + 7) * 0.05, (graine(i + 11) - 0.5) * 0.28]}><sphereGeometry args={[0.018, 6, 6]} /><meshStandardMaterial color="#FFFFFF" roughness={0.8} /></mesh>
    ))}
  </group>
);

const TROUS: [number, number, number][] = [[0.12, 0.08, 0.045], [0.3, 0.15, 0.03], [0.22, 0.04, 0.025], [0.42, 0.09, 0.035], [0.08, 0.18, 0.02]];
const Fromage: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 0.03, 0]} castShadow receiveShadow><cylinderGeometry args={[0.55, 0.55, 0.06, 36]} /><meshStandardMaterial color="#B97A45" roughness={0.75} /></mesh>
    {/* part de fromage : un quartier, trous sur la face avant */}
    <group position={[-0.05, 0.06, -0.25]} rotation={[0, 1.05, 0]}>
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow><cylinderGeometry args={[0.5, 0.5, 0.32, 24, 1, false, 0, Math.PI / 3]} /><meshStandardMaterial color="#F7C948" roughness={0.6} /></mesh>
      {TROUS.map(([x, y, r], i) => (
        <mesh key={i} position={[-0.003, y + 0.03, x]} rotation={[0, -Math.PI / 2, 0]}><circleGeometry args={[r * 1.3, 14]} /><meshStandardMaterial color="#B9801C" roughness={0.8} side={THREE.DoubleSide} /></mesh>
      ))}
    </group>
    {/* dés de fromage et raisin */}
    {[[0.3, 0.22], [0.36, -0.1], [-0.3, 0.3]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.12, z]} rotation={[0, i, 0]} castShadow><boxGeometry args={[0.11, 0.11, 0.11]} /><meshStandardMaterial color={i === 1 ? '#FFF1C9' : '#F2B84B'} roughness={0.6} /></mesh>
    ))}
    {Array.from({length: 7}, (_, i) => (
      <mesh key={i} position={[0.02 + (i % 3) * 0.09, 0.11 + Math.floor(i / 3) * 0.06, 0.32 + (i % 2) * 0.05]} castShadow><sphereGeometry args={[0.055, 12, 10]} /><meshStandardMaterial color="#7B3A8E" roughness={0.25} /></mesh>
    ))}
  </group>
);

/** Bougie : flamme qui vacille (bruit déterministe) ; `eteinte` de 0 à 1 l'éteint, avec un filet de fumée. */
const Bougie: React.FC<{f: number; position: [number, number, number]; h: number; couleur: string; phase: number; eteinte?: number; tEteinte?: number; tex: THREE.Texture}> = ({f, position, h, couleur, phase, eteinte = 0, tEteinte = 0, tex}) => {
  const v = 1 + 0.08 * Math.sin(f * 0.9 + phase) + 0.05 * Math.sin(f * 2.3 + phase * 2) + 0.04 * Math.sin(f * 5.1 + phase);
  const allume = 1 - eteinte;
  const sway = 0.02 * Math.sin(f * 0.7 + phase);
  return (
    <group position={position}>
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow><cylinderGeometry args={[0.13, 0.15, 0.04, 20]} /><meshStandardMaterial color="#D9A441" metalness={0.6} roughness={0.35} /></mesh>
      <mesh position={[0, h / 2 + 0.04, 0]} castShadow receiveShadow><cylinderGeometry args={[0.065, 0.07, h, 20]} /><meshStandardMaterial color={couleur} roughness={0.55} /></mesh>
      <mesh position={[0, h + 0.07, 0]}><cylinderGeometry args={[0.006, 0.006, 0.05, 6]} /><meshStandardMaterial color="#2A1A12" /></mesh>
      {allume > 0.01 && (
        <group position={[sway, h + 0.15, 0]} scale={[allume * (0.9 + 0.1 * v), allume * v, allume]}>
          <mesh scale={[0.5, 1.25, 0.5]}><sphereGeometry args={[0.07, 14, 12]} /><meshBasicMaterial color="#FFD27A" toneMapped={false} /></mesh>
          <mesh position={[0, -0.03, 0]} scale={[0.32, 0.6, 0.32]}><sphereGeometry args={[0.07, 10, 8]} /><meshBasicMaterial color="#FFF6DA" toneMapped={false} /></mesh>
        </group>
      )}
      <Halo tex={tex} position={[0, h + 0.15, 0.05]} taille={0.75 * v} couleur="#FFB347" opacite={0.75 * allume} />
      <pointLight position={[0, h + 0.3, 0.1]} intensity={1.6 * v * allume} distance={4} decay={1.6} color="#FFB45A" />
      {eteinte > 0 &&
        Array.from({length: 6}, (_, i) => {
          const t = f - tEteinte - i * 4;
          if (t < 0) return null;
          const montee = t * 0.018;
          const op = interpolate(t, [0, 6, 50], [0, 0.4, 0], cl);
          return (
            <mesh key={i} position={[0.03 * Math.sin(t * 0.18 + i), h + 0.12 + montee, 0]} scale={0.05 + t * 0.003}>
              <sphereGeometry args={[1, 10, 8]} />
              <meshStandardMaterial color="#CFC6D8" transparent opacity={op} depthWrite={false} roughness={1} />
            </mesh>
          );
        })}
    </group>
  );
};

export const Table: React.FC<{f: number; eteinte: number; tEteinte: number}> = ({f, eteinte, tEteinte}) => {
  const tex = useHalo();
  return (
    <group>
      {/* nappe crème qui tombe vers toi, chemin de table bordeaux */}
      <mesh position={[0, PLATEAU - 0.05, 4.2]} receiveShadow><boxGeometry args={[9, 0.1, 7.8]} /><meshStandardMaterial color="#F1E4CC" roughness={0.9} /></mesh>
      <mesh position={[0, PLATEAU + 0.002, 4.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[1.3, 7.8]} /><meshStandardMaterial color="#8E1B32" roughness={0.85} /></mesh>
      {[-1, 1].map((c) => (
        <mesh key={c} position={[c * 0.65, PLATEAU + 0.003, 4.2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.05, 7.8]} /><meshStandardMaterial color="#D9A441" metalness={0.4} roughness={0.5} /></mesh>
      ))}
      <group position={[0, PLATEAU, 0]}>
        <Assiette position={[-0.98, 0, 1.45]} />
        <Assiette position={[0.98, 0, 1.45]} />
        <Verre position={[-1.5, 0, 1.65]} />
        <Verre position={[1.52, 0, 1.6]} />
        <Bougie f={f} tex={tex} position={[-1.3, 0, 2.95]} h={0.5} couleur="#F6EBD5" phase={0} />
        <Bougie f={f} tex={tex} position={[0.22, 0, 2.75]} h={0.66} couleur="#C21F3A" phase={2.1} eteinte={eteinte} tEteinte={tEteinte} />
        <Bougie f={f} tex={tex} position={[1.38, 0, 3.0]} h={0.38} couleur="#F6EBD5" phase={4.3} />
        <Buche position={[-0.62, 0, 4.05]} />
        <Fromage position={[0.78, 0, 4.0]} />
        {/* clémentines et paillettes dorées sur la nappe, au premier plan */}
        {[[-0.95, 5.05, 0], [-0.62, 5.3, 1], [0.85, 5.2, 2]].map(([x, z, i]) => (
          <group key={i} position={[x, 0.13, z]}>
            <mesh castShadow scale={[1, 0.88, 1]}><sphereGeometry args={[0.15, 20, 16]} /><meshStandardMaterial color="#F28A1E" roughness={0.55} /></mesh>
            <mesh position={[0, 0.13, 0]}><cylinderGeometry args={[0.012, 0.012, 0.04, 6]} /><meshStandardMaterial color="#3D5A1E" /></mesh>
          </group>
        ))}
        {Array.from({length: 26}, (_, i) => (
          <mesh key={i} position={[(graine(i + 31) - 0.5) * 3.2, 0.006, 1.2 + graine(i + 77) * 4.6]} rotation={[-Math.PI / 2, 0, graine(i) * 3]}>
            <circleGeometry args={[0.035, 5]} />
            <meshStandardMaterial color={i % 3 ? '#E8B84A' : '#C4B1FF'} metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
