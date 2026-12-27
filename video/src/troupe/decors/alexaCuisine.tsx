import React, {useMemo} from 'react';
import * as THREE from 'three';

// Cuisine la nuit, façon figurine en pâte à modeler : mur bleu nuit et violet, fenêtre sur la ville,
// étagère, frigo entrouvert, plan de travail en bois clair. Tout est déterministe (aléa à graine).
export const alea = (graine: number) => () => {
  graine |= 0;
  graine = (graine + 0x6d2b79f5) | 0;
  let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const toile = (l: number, h: number, dessin: (c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement('canvas');
  cv.width = l;
  cv.height = h;
  dessin(cv.getContext('2d') as CanvasRenderingContext2D);
  const tx = new THREE.CanvasTexture(cv);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
};

const ciel = () =>
  toile(512, 512, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#0D0D0D');
    g.addColorStop(0.6, '#2E1065');
    g.addColorStop(1, '#6D28D9');
    c.fillStyle = g;
    c.fillRect(0, 0, 512, 512);
    const r = alea(7);
    c.filter = 'blur(1px)';
    for (let i = 0; i < 40; i++) {
      c.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.5})`;
      c.fillRect(r() * 512, r() * 260, 2, 2);
    }
    // lune et halo
    c.filter = 'blur(24px)';
    c.fillStyle = 'rgba(167,139,250,0.7)';
    c.beginPath();
    c.arc(370, 130, 80, 0, Math.PI * 2);
    c.fill();
    c.filter = 'none';
    c.fillStyle = '#FFFFFF';
    c.beginPath();
    c.arc(370, 130, 46, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#DDD6FE';
    [[355, 118, 9], [385, 145, 7], [362, 150, 5]].forEach(([x, y, a]) => {
      c.beginPath();
      c.arc(x, y, a, 0, Math.PI * 2);
      c.fill();
    });
    // immeubles flous et fenêtres allumées
    c.filter = 'blur(5px)';
    for (let i = 0; i < 11; i++) {
      const x = i * 50 - 20 + r() * 20;
      const h = 120 + r() * 170;
      c.fillStyle = '#1A1A1A';
      c.fillRect(x, 512 - h, 44 + r() * 20, h);
      for (let k = 0; k < 6; k++) {
        c.fillStyle = r() > 0.4 ? '#EDE9FE' : '#A78BFA';
        c.globalAlpha = 0.5 + r() * 0.5;
        c.fillRect(x + 6 + r() * 30, 512 - h + 12 + r() * (h - 20), 8, 8);
      }
      c.globalAlpha = 1;
    }
    c.filter = 'blur(10px)';
    for (let i = 0; i < 14; i++) {
      c.fillStyle = ['#EDE9FE', '#A78BFA', '#8B5CF6'][i % 3];
      c.globalAlpha = 0.45;
      c.beginPath();
      c.arc(r() * 512, 380 + r() * 130, 8 + r() * 12, 0, Math.PI * 2);
      c.fill();
    }
  });

const bois = () =>
  toile(512, 128, (c) => {
    c.fillStyle = '#DDD6FE';
    c.fillRect(0, 0, 512, 128);
    const r = alea(3);
    for (let i = 0; i < 26; i++) {
      c.strokeStyle = r() > 0.5 ? 'rgba(139,92,246,0.28)' : 'rgba(255,255,255,0.45)';
      c.lineWidth = 1 + r() * 3;
      const y = r() * 128;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(170, y + r() * 10 - 5, 340, y + r() * 10 - 5, 512, y + r() * 8 - 4);
      c.stroke();
    }
  });

const Mat: React.FC<{c: string; r?: number; e?: string; ei?: number}> = ({c, r = 0.8, e, ei = 0}) => (
  <meshStandardMaterial color={c} roughness={r} emissive={e ?? '#0D0D0D'} emissiveIntensity={ei} />
);

/** Bloc arrondi « pâte à modeler » : une boîte aux arêtes adoucies par une capsule couchée n'existe pas, on triche avec un léger biseau. */
const Bloc: React.FC<{p: [number, number, number]; t: [number, number, number]; c: string; r?: number; ombre?: boolean}> = ({p, t, c, r, ombre = true}) => (
  <mesh position={p} castShadow={ombre} receiveShadow>
    <boxGeometry args={t} />
    <Mat c={c} r={r} />
  </mesh>
);

export const Cuisine: React.FC<{frigo: number}> = ({frigo}) => {
  const texCiel = useMemo(ciel, []);
  const texBois = useMemo(bois, []);
  return (
    <group>
      {/* mur du fond et sol */}
      <mesh position={[0, 1.5, -2.6]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <Mat c="#1F1F1F" r={0.95} />
      </mesh>
      <mesh position={[0, -1.2, -1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 6]} />
        <Mat c="#0D0D0D" />
      </mesh>
      {/* fenêtre : ciel de nuit, lune, ville floue */}
      <group position={[-0.55, 1.85, -2.55]}>
        <mesh>
          <planeGeometry args={[1.7, 1.55]} />
          <meshBasicMaterial map={texCiel} toneMapped={false} />
        </mesh>
        {[[0, 0.82, 1.9, 0.12], [0, -0.82, 1.9, 0.12], [-0.9, 0, 0.12, 1.75], [0.9, 0, 0.12, 1.75], [0, 0, 0.06, 1.6], [0, 0.1, 1.7, 0.06]].map(([x, y, l, h], i) => (
          <Bloc key={i} p={[x, y, 0.05]} t={[l, h, 0.1]} c="#6D28D9" r={0.7} ombre={false} />
        ))}
        <Bloc p={[0, -0.92, 0.12]} t={[2.0, 0.08, 0.26]} c="#7C3AED" />
      </group>
      {/* étagère à droite : pots et tasses */}
      <group position={[1.75, 1.35, -2.4]}>
        <Bloc p={[0, 0, 0]} t={[1.9, 0.07, 0.36]} c="#6D28D9" />
        <Bloc p={[0, 0.72, 0]} t={[1.9, 0.07, 0.36]} c="#6D28D9" />
        {[[-0.75, '#8B5CF6', 0.3], [-0.45, '#FFFFFF', 0.22], [-0.15, '#A78BFA', 0.36], [0.2, '#EDE9FE', 0.26], [0.52, '#8B5CF6', 0.3]].map(([x, c, h], i) => (
          <group key={i} position={[x as number, 0.035 + (h as number) / 2, 0]}>
            <mesh castShadow><cylinderGeometry args={[0.11, 0.11, h as number, 20]} /><Mat c={c as string} r={0.6} /></mesh>
            <mesh position={[0, (h as number) / 2 + 0.02, 0]}><cylinderGeometry args={[0.115, 0.115, 0.05, 20]} /><Mat c="#1A1A1A" /></mesh>
          </group>
        ))}
        {[[-0.6, '#FFFFFF'], [-0.25, '#A78BFA'], [0.1, '#DDD6FE']].map(([x, c], i) => (
          <group key={i} position={[x as number, 0.84, 0]}>
            <mesh castShadow><cylinderGeometry args={[0.1, 0.085, 0.18, 20]} /><Mat c={c as string} r={0.55} /></mesh>
            <mesh position={[0.11, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.05, 0.018, 8, 16]} /><Mat c={c as string} r={0.55} /></mesh>
          </group>
        ))}
        <mesh position={[0.55, 0.9, 0]} castShadow><sphereGeometry args={[0.16, 20, 16]} /><Mat c="#4C1D95" /></mesh>
        <mesh position={[0.55, 0.78, 0]}><cylinderGeometry args={[0.12, 0.09, 0.16, 16]} /><Mat c="#FFFFFF" /></mesh>
      </group>
      {/* frigo entrouvert à gauche : sa lumière chaude éclaire le perso */}
      <group position={[-1.75, -1.2, -1.9]}>
        <Bloc p={[0, 1.6, 0]} t={[1.1, 3.2, 0.9]} c="#2A2A2A" r={0.5} />
        <mesh position={[0.02, 1.6, 0.455]}>
          <planeGeometry args={[0.95, 3.0]} />
          <meshBasicMaterial color="#EDE9FE" toneMapped={false} transparent opacity={0.35 + 0.65 * frigo} />
        </mesh>
        <group position={[-0.55, 0, 0.45]} rotation={[0, -1.1, 0]}>
          <Bloc p={[0.55, 1.6, 0.06]} t={[1.1, 3.2, 0.12]} c="#2A2A2A" r={0.5} />
        </group>
      </group>
      {/* plan de travail : dessus bois clair, façade (cachée par la légende) */}
      <mesh position={[0, -0.06, 0.15]} castShadow receiveShadow>
        <boxGeometry args={[7, 0.12, 1.5]} />
        <meshStandardMaterial map={texBois} roughness={0.65} />
      </mesh>
      <Bloc p={[0, -0.8, 0.12]} t={[6.8, 1.4, 1.4]} c="#4C1D95" r={0.85} />
      {[-1.6, 0, 1.6].map((x) => (
        <group key={x}>
          <Bloc p={[x, -0.8, 0.83]} t={[1.45, 1.2, 0.04]} c="#6D28D9" ombre={false} />
          <mesh position={[x, -0.32, 0.87]}><boxGeometry args={[0.6, 0.06, 0.05]} /><Mat c="#FFFFFF" r={0.4} /></mesh>
        </group>
      ))}
    </group>
  );
};
