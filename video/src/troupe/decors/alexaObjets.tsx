import React from 'react';
import * as THREE from 'three';
import {alea} from './alexaCuisine';

// Objets posés sur le plan de travail (dessus à y = 0) : l'enceinte, la tasse, le bol de céréales, la pizza.
const CYAN = new THREE.Color('#47e0ff');
const VIOLET = new THREE.Color('#a66bff');
const SEG = 18;

/** Enceinte sans marque : cylindre en tissu arrondi, anneau lumineux sur le dessus. */
export const Enceinte: React.FC<{position: [number, number, number]; niveau: number; tourne: number; f: number}> = ({position, niveau, tourne, f}) => {
  const tete = (f * 0.32) % (Math.PI * 2);
  return (
    <group position={position}>
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.21, 0.22, 0.44, 40]} />
        <meshStandardMaterial color="#56608f" roughness={1} emissive="#3fc8ff" emissiveIntensity={0.12 * niveau} />
      </mesh>
      <mesh position={[0, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.185, 0.03, 12, 40]} />
        <meshStandardMaterial color="#56608f" roughness={1} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.02, 10, 40]} />
        <meshStandardMaterial color="#2c3050" roughness={1} />
      </mesh>
      <mesh position={[0, 0.475, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.19, 40]} />
        <meshStandardMaterial color="#1c1d33" roughness={0.5} />
      </mesh>
      {Array.from({length: SEG}, (_, i) => {
        const ang = (i / SEG) * Math.PI * 2;
        const ecart = Math.abs(((ang - tete + Math.PI * 3) % (Math.PI * 2)) - Math.PI) / Math.PI; // 1 sur la tête lumineuse
        const force = niveau * (tourne ? 0.35 + 0.65 * ecart ** 3 : 1);
        const c = CYAN.clone().lerp(VIOLET, 0.5 + 0.5 * Math.sin(ang * 2)).multiplyScalar(0.15 + 1.6 * force);
        return (
          <mesh key={i} position={[0, 0.49, 0]} rotation={[Math.PI / 2, 0, ang]}>
            <torusGeometry args={[0.16, 0.016, 6, 4, (Math.PI * 2) / SEG * 0.8]} />
            <meshBasicMaterial color={c} toneMapped={false} />
          </mesh>
        );
      })}
      {/* halo doux sur le dessus */}
      <mesh position={[0, 0.49, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.08, 0.2 + 0.08 * niveau, 40]} />
        <meshBasicMaterial color="#7fd8ff" transparent opacity={0.4 * niveau} toneMapped={false} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
};

const Std: React.FC<{c: string; r?: number}> = ({c, r = 0.7}) => <meshStandardMaterial color={c} roughness={r} />;

const cereales = (() => {
  const r = alea(11);
  return Array.from({length: 16}, () => [(r() - 0.5) * 0.26, (r() - 0.5) * 0.26, r() * Math.PI, r()]);
})();

export const Comptoir: React.FC = () => (
  <group>
    {/* tasse */}
    <group position={[1.0, 0, 0.45]}>
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow><cylinderGeometry args={[0.1, 0.09, 0.22, 28]} /><Std c="#ff8c6b" r={0.5} /></mesh>
      <mesh position={[0, 0.215, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.088, 24]} /><Std c="#4a2a1a" r={0.3} /></mesh>
      <mesh position={[-0.11, 0.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><torusGeometry args={[0.055, 0.02, 10, 20]} /><Std c="#ff8c6b" r={0.5} /></mesh>
    </group>
    {/* bol de céréales */}
    <group position={[-0.82, 0, 0.74]}>
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI, 0, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.19, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#7fc8f0" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.13, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.18, 28]} /><Std c="#fff6e6" r={0.4} /></mesh>
      {cereales.map(([x, z, rot, c], i) => (
        <mesh key={i} position={[x, 0.145, z]} rotation={[Math.PI / 2 + 0.3, rot, 0]}>
          <torusGeometry args={[0.025, 0.012, 6, 10]} />
          <Std c={c > 0.5 ? '#f0a83c' : '#e86f5a'} />
        </mesh>
      ))}
    </group>
    {/* boîte de pizza ouverte, à gauche */}
    <group position={[-1.45, 0, 0.25]} rotation={[0, 0.45, 0]}>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[0.9, 0.06, 0.9]} /><Std c="#d7a86e" r={0.9} /></mesh>
      <mesh position={[0, 0.07, 0]} castShadow><cylinderGeometry args={[0.38, 0.38, 0.03, 40, 1, false, 0, Math.PI * 1.5]} /><Std c="#f2b24f" r={0.75} /></mesh>
      {[[0.15, 0.12], [-0.12, 0.2], [0.05, -0.18], [-0.2, -0.05], [0.24, -0.08]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.088, z]}><cylinderGeometry args={[0.045, 0.045, 0.012, 16]} /><Std c="#c8402e" /></mesh>
      ))}
      <mesh position={[0, 0.06 + 0.45 * Math.sin(0.9), -0.45 - 0.45 * Math.cos(0.9)]} rotation={[-0.9 + Math.PI / 2 - Math.PI / 2, 0, 0]} castShadow receiveShadow><boxGeometry args={[0.9, 0.03, 0.9]} /><Std c="#d7a86e" r={0.9} /></mesh>
    </group>
  </group>
);
