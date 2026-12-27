import React from 'react';
import {interpolate} from 'remotion';
import * as THREE from 'three';

// Un membre de la troupe : un galet et deux yeux énormes. Ni bouche ni nez, tout se joue au regard.
export type Jeu = {
  regard: [number, number]; // -1 à 1 : x (vers la droite de l'écran), y (vers le haut)
  paupiere: number; // 0 ouvert, 1 fermé
  pupille?: number; // 1 normal, 0.6 saisi, 1.3 attendri
  hauteur?: number; // décalage vertical du corps
  penche?: number; // radians
  tasse?: number; // 0 normal, 1 écrasé
  tourne?: number; // rotation du corps vers un voisin, radians
};
type Props = {jeu: Jeu; couleur: string; position?: [number, number, number]; taille?: number; ronde?: number; children?: React.ReactNode};

const OEIL = 0.27;
export const Perso: React.FC<Props> = ({jeu, couleur, position = [0, 0, 0], taille = 1, ronde = 1, children}) => {
  const {regard, paupiere, pupille = 1, hauteur = 0, penche = 0, tasse = 0, tourne = 0} = jeu;
  const rp = 0.135 * pupille; // la pupille reste collée à la surface de l'œil quand elle rétrécit
  const sombre = new THREE.Color(couleur).multiplyScalar(0.82);
  return (
    <group position={[position[0], position[1] + hauteur, position[2]]} rotation={[0, tourne, penche]} scale={[taille * ronde * (1 + 0.12 * tasse), taille * (1 - 0.14 * tasse), taille * ronde * (1 + 0.12 * tasse)]}>
      <mesh castShadow receiveShadow position={[0, 0.95, 0]}>
        <capsuleGeometry args={[0.72, 0.85, 24, 64]} />
        <meshStandardMaterial color={couleur} roughness={0.72} />
      </mesh>
      {[-1, 1].map((c) => (
        <group key={c} position={[c * 0.27, 1.36, 0.56]} rotation={[-0.08, c * 0.2, 0]}>
          <mesh castShadow><sphereGeometry args={[OEIL, 40, 40]} /><meshStandardMaterial color="#FFFFFF" roughness={0.35} /></mesh>
          <group rotation={[-regard[1] * 0.62, regard[0] * 0.72 - c * 0.12, 0]}>
            <mesh position={[0, 0, Math.sqrt(OEIL * OEIL - rp * rp * 0.6) - 0.004]} scale={[1, 1, 0.3]}><sphereGeometry args={[rp, 32, 32]} /><meshStandardMaterial color="#0D0D0D" roughness={0.12} /></mesh>
            <mesh position={[0.045 * pupille, 0.055 * pupille, OEIL * 1.02]}><sphereGeometry args={[0.03, 16, 16]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
          </group>
          {/* paupière : une calotte qui descend sur l'œil */}
          <mesh rotation={[interpolate(paupiere, [0, 1], [-1.25, 0.42]), 0, 0]} castShadow>
            <sphereGeometry args={[OEIL * 1.08, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2 + 0.1]} />
            <meshStandardMaterial color={sombre} roughness={0.72} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      {children}
    </group>
  );
};

const bezier = (t: number) => t * t * (3 - 2 * t);
/** Passe d'une pose à l'autre : [[image, valeur, durée du passage], ...]. Un regard met 3 à 5 images, jamais plus. */
export const suivre = (f: number, cles: [number, number, number?][]) => {
  let v = cles[0][1];
  for (let i = 1; i < cles.length; i++) {
    const [t, cible, d = 4] = cles[i];
    if (f < t) break;
    v = v + (cible - v) * bezier(Math.min(1, (f - t) / d));
  }
  return v;
};
/** Clignements : images où l'œil se ferme (5 images aller-retour), plus une paupière de repos. */
export const cligner = (f: number, images: number[], repos = 0.12) =>
  Math.max(repos, ...images.map((t) => interpolate(f, [t, t + 2, t + 3, t + 6], [repos, 1, 1, repos], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
export const respirer = (f: number, phase = 0) => 0.012 * Math.sin(f / 14 + phase);
