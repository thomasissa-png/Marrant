import React, {useMemo} from 'react';
import * as THREE from 'three';

// Décor fixe de la scène « Noël » : salon aubergine, fenêtre de nuit, sapin, guirlande floue, horloge.
// Tout est déterministe (aucun hasard sans graine).

export const graine = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Disque lumineux doux (fausse lumière floue, façon bokeh). */
export const useHalo = () =>
  useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!;
    const d = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    d.addColorStop(0, 'rgba(255,255,255,1)');
    d.addColorStop(0.35, 'rgba(255,255,255,0.85)');
    d.addColorStop(0.7, 'rgba(255,255,255,0.25)');
    d.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = d;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

export const Halo: React.FC<{tex: THREE.Texture; position: [number, number, number]; taille: number; couleur: string; opacite?: number}> = ({tex, position, taille, couleur, opacite = 1}) => (
  <sprite position={position} scale={[taille, taille, 1]}>
    <spriteMaterial map={tex} color={couleur} transparent opacity={opacite} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
  </sprite>
);

const AMPOULES = ['#FFFFFF', '#A78BFA', '#8B5CF6', '#EDE9FE', '#A78BFA', '#FFFFFF', '#C4B5FD'];

const Guirlande: React.FC<{tex: THREE.Texture; f: number}> = ({tex, f}) => {
  // Deux festons accrochés au mur, au-dessus des têtes (derrière le texte, volontairement doux).
  const points: {p: [number, number, number]; c: string; k: number}[] = [];
  let k = 0;
  for (const [x0, x1, y, creux] of [[-3.4, 0, 4.6, 0.55], [0, 3.4, 4.6, 0.55], [-3.2, 3.2, 3.55, 0.35]] as const) {
    const n = 11;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      points.push({p: [x0 + (x1 - x0) * t, y - creux * 4 * t * (1 - t), -3.85], c: AMPOULES[k % AMPOULES.length], k});
      k++;
    }
  }
  return (
    <group>
      {points.map(({p, c, k: n}) => {
        const scint = 0.75 + 0.25 * Math.sin(f / 11 + n * 1.7);
        return (
          <group key={n}>
            <mesh position={p}><sphereGeometry args={[0.055, 10, 10]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>
            <Halo tex={tex} position={[p[0], p[1], p[2] + 0.05]} taille={0.55 + 0.15 * graine(n)} couleur={c} opacite={0.55 * scint} />
          </group>
        );
      })}
    </group>
  );
};

const Fenetre: React.FC<{tex: THREE.Texture}> = ({tex}) => (
  <group position={[-2.45, 1.7, -3.9]}>
    <mesh position={[0, 0, -0.02]}><planeGeometry args={[1.7, 2.6]} /><meshBasicMaterial color="#2E1065" /></mesh>
    <Halo tex={tex} position={[0.2, 0.7, 0.01]} taille={1.6} couleur="#8B5CF6" opacite={0.5} />
    {Array.from({length: 22}, (_, i) => (
      <mesh key={i} position={[(graine(i) - 0.5) * 1.5, (graine(i + 50) - 0.5) * 2.4, 0]}>
        <circleGeometry args={[0.018 + 0.02 * graine(i + 9), 8]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    ))}
    {/* montants et croisillons en bois crème */}
    {[[0, 1.33, 1.86, 0.14], [0, -1.33, 1.86, 0.14], [-0.88, 0, 0.14, 2.8], [0.88, 0, 0.14, 2.8], [0, 0, 0.07, 2.6], [0, 0.2, 1.7, 0.07]].map(([x, y, w, h], i) => (
      <mesh key={i} position={[x, y, 0.04]} castShadow receiveShadow><boxGeometry args={[w, h, 0.12]} /><meshStandardMaterial color="#6D28D9" roughness={0.8} /></mesh>
    ))}
  </group>
);

const Sapin: React.FC<{tex: THREE.Texture; f: number}> = ({tex, f}) => {
  const etages: [number, number, number][] = [[1.15, 1.2, 0.2], [0.92, 1.05, 0.95], [0.66, 0.9, 1.6], [0.4, 0.7, 2.15]];
  return (
    <group position={[2.55, 0, -3.1]}>
      {etages.map(([r, h, y], i) => (
        <mesh key={i} position={[0, y + h / 2, 0]} castShadow receiveShadow>
          <coneGeometry args={[r, h, 9]} />
          <meshStandardMaterial color={i % 2 ? '#6D28D9' : '#4C1D95'} roughness={0.85} flatShading />
        </mesh>
      ))}
      <mesh position={[0, 2.98, 0]} rotation={[0, 0, Math.PI / 10]}><octahedronGeometry args={[0.18, 0]} /><meshStandardMaterial color="#FFFFFF" emissive="#C4B5FD" emissiveIntensity={0.9} roughness={0.4} /></mesh>
      <Halo tex={tex} position={[0, 2.98, 0.2]} taille={0.9} couleur="#C4B5FD" opacite={0.6} />
      {Array.from({length: 14}, (_, i) => {
        const y = 0.4 + (i / 14) * 2.3;
        const r = 1.05 - (y / 2.9) * 0.85;
        const a = i * 2.4;
        const c = AMPOULES[(i + 2) % AMPOULES.length];
        const p: [number, number, number] = [Math.sin(a) * r * 0.85, y, Math.abs(Math.cos(a)) * r * 0.85 + 0.12];
        return <Halo key={i} tex={tex} position={p} taille={0.32} couleur={c} opacite={0.6 + 0.3 * Math.sin(f / 9 + i)} />;
      })}
    </group>
  );
};

/** Horloge ronde : la trotteuse saute d'un cran à chaque seconde (30 images). */
export const Horloge: React.FC<{f: number; position: [number, number, number]; r: number}> = ({f, position, r}) => {
  const s = Math.floor(f / 30) + 37;
  const saut = Math.min(1, (f % 30) / 3); // petit coup sec
  const angle = -((s - 1 + saut) / 60) * Math.PI * 2;
  return (
    <group position={position}>
      <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r, r, 0.08, 40]} /><meshStandardMaterial color="#FFFFFF" roughness={0.6} /></mesh>
      <mesh position={[0, 0, 0.03]}><torusGeometry args={[r, 0.06, 12, 40]} /><meshStandardMaterial color="#8B5CF6" metalness={0.5} roughness={0.35} /></mesh>
      {Array.from({length: 12}, (_, i) => (
        <mesh key={i} position={[Math.sin((i / 12) * Math.PI * 2) * r * 0.8, Math.cos((i / 12) * Math.PI * 2) * r * 0.8, 0.05]} rotation={[0, 0, -(i / 12) * Math.PI * 2]}>
          <boxGeometry args={[0.025, i % 3 ? 0.05 : 0.1, 0.02]} /><meshStandardMaterial color="#0D0D0D" />
        </mesh>
      ))}
      <group rotation={[0, 0, -2.1]}><mesh position={[0, r * 0.25, 0.06]}><boxGeometry args={[0.045, r * 0.5, 0.02]} /><meshStandardMaterial color="#0D0D0D" /></mesh></group>
      <group rotation={[0, 0, 0.5]}><mesh position={[0, r * 0.36, 0.07]}><boxGeometry args={[0.032, r * 0.72, 0.02]} /><meshStandardMaterial color="#0D0D0D" /></mesh></group>
      <group rotation={[0, 0, angle]}><mesh position={[0, r * 0.3, 0.09]}><boxGeometry args={[0.016, r * 0.85, 0.015]} /><meshStandardMaterial color="#8B5CF6" /></mesh></group>
      <mesh position={[0, 0, 0.1]}><sphereGeometry args={[0.03, 10, 10]} /><meshStandardMaterial color="#8B5CF6" /></mesh>
    </group>
  );
};

export const Salon: React.FC<{f: number}> = ({f}) => {
  const tex = useHalo();
  return (
    <group>
      <mesh position={[0, 1, -4]} receiveShadow><planeGeometry args={[14, 12]} /><meshStandardMaterial color="#1F1F1F" roughness={0.95} /></mesh>
      {/* lambris bas, plus sombre */}
      <mesh position={[0, -0.6, -3.95]} receiveShadow><planeGeometry args={[14, 3]} /><meshStandardMaterial color="#1A1A1A" roughness={0.9} /></mesh>
      <mesh position={[0, 0.92, -3.92]}><boxGeometry args={[14, 0.08, 0.08]} /><meshStandardMaterial color="#6D28D9" metalness={0.3} roughness={0.5} /></mesh>
      <Fenetre tex={tex} />
      <Sapin tex={tex} f={f} />
      <Guirlande tex={tex} f={f} />
    </group>
  );
};
