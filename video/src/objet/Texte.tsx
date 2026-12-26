import React from 'react';
import {useCurrentFrame} from 'remotion';
import {POLICE} from '../commun/polices';
import {backOut, easeInOut, easeOut, lin, typo, type Jeu, type Mot} from './minutage';

// Le texte de la vanne : installation présente dès l'image 0, atténuée (lisible), qui s'allume au débit
// d'une voix ; elle s'efface un peu pendant les trois coups ; la chute la remplace d'un bloc ; puis la technique.
export const ZONE = {x: 96, y: 300, largeur: 860};
const ETEINT = [169, 169, 178]; // lisible dès la couverture
const ALLUME = [255, 255, 255];

const rgb = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
const ombre = '0 2px 28px rgba(0,0,0,0.75)';

const Ligne: React.FC<{mots: Mot[]; f: number; taille: number; bloc?: boolean}> = ({mots, f, taille, bloc}) => (
  <div style={{fontFamily: POLICE, fontWeight: 800, fontSize: taille, lineHeight: 1.1, letterSpacing: '-0.015em', textShadow: ombre}}>
    {mots.map((m, i) => {
      const t = bloc ? 1 : easeOut(lin(f, m.debut, m.debut + 5));
      return (
        <span key={i} style={{color: rgb(ETEINT, ALLUME, t), display: 'inline-block', transform: `translateY(${(1 - t) * 5}px)`, marginRight: '0.24em'}}>
          {m.texte}
        </span>
      );
    })}
  </div>
);

export const Texte: React.FC<{jeu: Jeu; technique: string; explication: string}> = ({jeu, technique, explication}) => {
  const f = useCurrentFrame();
  const {installation, chute: motsChute} = jeu.mots;
  const efface = easeInOut(lin(f, jeu.coups[0], jeu.coups[2] + 6));
  const chute = lin(f, jeu.chute, jeu.chute + 6);
  const tombe = backOut(chute);
  const sortie2 = easeInOut(lin(f, jeu.technique, jeu.technique + 9));
  const tech = easeOut(lin(f, jeu.technique + 6, jeu.technique + 18));
  const expl = easeOut(lin(f, jeu.technique + 12, jeu.technique + 24));
  const bloc: React.CSSProperties = {position: 'absolute', left: ZONE.x, top: ZONE.y, width: ZONE.largeur};

  return (
    <>
      {f < jeu.chute && (
        <div style={{...bloc, opacity: 1 - 0.42 * efface}}>
          <Ligne mots={installation} f={f} taille={92} />
        </div>
      )}
      {f >= jeu.chute && sortie2 < 1 && (
        <div style={{...bloc, opacity: 1 - sortie2, transform: `translateY(${-14 * (1 - tombe) - 50 * sortie2}px) scale(${1.1 - 0.1 * tombe})`, transformOrigin: '0% 0%'}}>
          <Ligne mots={motsChute} f={f} taille={100} bloc />
        </div>
      )}
      {tech > 0 && (
        <div style={{...bloc, opacity: tech, transform: `translateY(${24 * (1 - tech)}px)`}}>
          <div style={{fontFamily: POLICE, fontWeight: 800, fontSize: 96, lineHeight: 1.08, color: '#fff', letterSpacing: '-0.02em', textShadow: ombre}}>{typo(technique)}</div>
          <div style={{height: 8, width: 150 * easeOut(lin(f, jeu.technique + 10, jeu.technique + 26)), background: '#8B5CF6', borderRadius: 4, margin: '30px 0 30px'}} />
          <div style={{fontFamily: POLICE, fontWeight: 700, fontSize: 58, lineHeight: 1.2, color: '#DCDCE2', opacity: expl, textShadow: ombre}}>{typo(explication)}</div>
        </div>
      )}
    </>
  );
};
