import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import type {Vanne} from '../commun/types';
import {POLICE} from '../commun/polices';
import {Decor} from './Decor';
import {Micro} from './Micro';
import {Rampe} from './Rampe';
import {calculerTemps} from './temps';
import {ajuster, Phrase, typo} from './Texte';
import {GRAIN} from './textures';

// Piste A, « La scène » : l'installation dite, LES TROIS COUPS (trois lampes de rampe, la salle baisse
// d'un cran à chaque coup), la chute d'un bloc avec la lumière, puis la technique, salle calmée.
export const DUREE_SCENE = (v: Vanne) => calculerTemps(v).fin;

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const marche = (f: number, t: number, d = 4) => interpolate(f, [t, t + d], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
const TEXTE = {x: 90, y: 236, l: 860, h: 560};

export const Scene: React.FC<Vanne> = (v) => {
  const f = useCurrentFrame();
  const T = calculerTemps(v);
  const apresChute = f >= T.chute;
  const enTechnique = f >= T.technique;

  // Les trois coups : chaque lampe claque puis reste allumée, la salle descend d'un cran.
  const crans = T.coups.reduce((s, t) => s + marche(f, t), 0);
  const choc = T.coups.reduce((s, t) => s + interpolate(f, [t, t + 1, t + 8], [0, 1, 0], cl), 0);
  const niveaux = T.coups.map((t) => {
    const allume = interpolate(f, [t, t + 1, t + 7], [0, 1.8, 1], cl);
    if (!apresChute) return allume;
    return interpolate(f, [T.chute, T.chute + 20, T.technique, T.technique + 15], [1.15, 0.8, 0.8, 0.6], cl);
  });

  // Projecteur et contre-jour.
  const vie = 0.025 * Math.sin(f * 0.21) + 0.015 * Math.sin(f * 0.53 + 1.3) + 0.01 * Math.sin(f * 1.7);
  const coup = interpolate(f, [T.chute, T.chute + 2, T.chute + 24], [0, 1, 0], cl);
  const calme = marche(f, T.technique, 18);
  let cle = 0.92 - 0.26 * crans + vie;
  let ouverture = 1 - 0.15 * crans;
  let violet = 1 - 0.2 * crans;
  if (apresChute) {
    cle = 1.05 + 0.35 * coup + vie - 0.3 * calme;
    ouverture = 1.1 + 0.1 * coup - 0.08 * calme;
    violet = 1 + 0.3 * coup + 0.1 * calme;
  }

  // Caméra : poussée très lente, secousse sourde à chaque coup, saut d'échelle à la chute.
  const pousse = interpolate(f, [0, T.fin], [1, 1.05]);
  const saut = apresChute ? 0.05 + 0.04 * coup - 0.03 * calme : 0;
  const camera = `translate(${5 * Math.sin(f / 70)}px, ${4 * choc}px) scale(${pousse + saut})`;

  // Textes : taille adaptée au texte, lignes calculées.
  const inst = ajuster(typo(v.installation), TEXTE.l, TEXTE.h, 64, 96, 1.1);
  const ch = ajuster(typo(v.chute), TEXTE.l, TEXTE.h + 40, Math.max(84, inst.taille), 150, 1.0, 4);
  const entree = interpolate(f, [T.chute, T.chute + 6], [0, 1], {...cl, easing: Easing.out(Easing.back(2.4))});
  const sortie = interpolate(f, [T.technique - 2, T.technique + 6], [1, 0], cl);
  const entreeTech = interpolate(f, [T.technique + 4, T.technique + 16], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});

  return (
    <AbsoluteFill style={{backgroundColor: '#0D0D0D', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: camera, transformOrigin: '540px 1000px'}}>
        <Decor cle={cle} ouverture={ouverture} frame={f} chaud={calme} violet={violet} />
        <Micro cle={cle} face={1 - crans / 3} violet={violet} />
        <Rampe niveaux={niveaux} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 780px 1150px at 540px 1000px, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)'}} />
      <AbsoluteFill style={{background: '#ffd9a8', opacity: 0.05 * interpolate(f, [T.chute, T.chute + 1, T.chute + 6], [0, 1, 0], cl), mixBlendMode: 'screen'}} />

      {!apresChute && (
        <div style={{position: 'absolute', left: TEXTE.x, top: TEXTE.y, width: TEXTE.l}}>
          <Phrase lignes={inst.lignes} departs={T.departs} frame={f} taille={inst.taille} attenuation={1 - 0.17 * crans} />
        </div>
      )}

      {apresChute && !enTechnique && (
        <div
          style={{
            position: 'absolute',
            left: TEXTE.x,
            top: TEXTE.y,
            width: TEXTE.l,
            opacity: sortie,
            fontFamily: POLICE,
            fontWeight: 800,
            fontSize: ch.taille,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            color: '#FFFFFF',
            transform: `scale(${interpolate(entree, [0, 1], [1.1, 1])})`,
            transformOrigin: '0 0',
            textShadow: `0 0 ${30 + 40 * coup}px rgba(255, 210, 150, ${0.22 + 0.4 * coup})`,
          }}
        >
          {ch.lignes.map((l, i) => (
            <div key={i} style={{whiteSpace: 'nowrap'}}>
              {l.map((m, j) => {
                // avec une voix, chaque mot de la chute apparaît quand il est dit : on ne la lit pas avant de l'entendre
                const k = ch.lignes.slice(0, i).reduce((s, x) => s + x.length, 0) + j;
                const vu = !T.voix || f >= (T.voix.motsChute[k] ?? 0) - 1;
                return <React.Fragment key={j}>{j ? ' ' : ''}<span style={{opacity: vu ? 1 : 0}}>{m}</span></React.Fragment>;
              })}
            </div>
          ))}
        </div>
      )}

      {enTechnique && (
        <div style={{position: 'absolute', left: TEXTE.x, top: 300, width: TEXTE.l, fontFamily: POLICE, fontWeight: 800, opacity: entreeTech, transform: `translateY(${(1 - entreeTech) * 24}px)`}}>
          <div style={{display: 'flex', gap: 18, marginBottom: 44}}>
            {[0, 1, 2].map((k) => (
              <div key={k} style={{width: 18, height: 18, borderRadius: 9, background: '#FFC873', boxShadow: '0 0 18px rgba(255,190,100,0.8)', opacity: interpolate(f, [T.technique + 6 + k * 4, T.technique + 9 + k * 4], [0, 1], cl)}} />
            ))}
          </div>
          <div style={{fontSize: 100, lineHeight: 1.05, color: '#A78BFA', letterSpacing: '-0.02em'}}>{typo(v.technique)}</div>
          <div style={{marginTop: 28, fontSize: 60, lineHeight: 1.18, color: '#FFF9F0', fontWeight: 700}}>{typo(v.explication)}</div>
        </div>
      )}

      <AbsoluteFill style={{backgroundImage: `url(${GRAIN})`, backgroundPosition: `${(f * 97) % 256}px ${(f * 61) % 256}px`, opacity: 0.055}} />

      {/* son : salle (baisse à chaque coup), trois coups, chute, note de la technique */}
      <Audio src={staticFile('son/scene-salle.wav')} volume={(i) => (i < T.chute ? 1 - 0.3 * T.coups.filter((t) => i >= t).length : interpolate(i, [T.chute, T.technique, T.fin], [1.1, 0.85, 0.6], cl))} />
      {T.coups.map((t) => (
        <Sequence key={t} from={t} layout="none">
          <Audio src={staticFile('son/scene-coup.wav')} />
        </Sequence>
      ))}
      <Sequence from={T.chute} layout="none">
        <Audio src={staticFile('son/scene-chute.wav')} volume={T.voix ? 0.45 : 1} />
      </Sequence>
      {T.voix && v.voix ? (
        <>
          <Sequence from={T.voix.installation} layout="none">
            <Audio src={staticFile(`son/voix/${v.voix.id}-installation.wav`)} />
          </Sequence>
          <Sequence from={T.voix.chute} layout="none">
            <Audio src={staticFile(`son/voix/${v.voix.id}-chute.wav`)} />
          </Sequence>
          {/* la musique s'arrête net au premier coup et ne revient qu'après la chute */}
          <Audio src={staticFile('son/musique-boucle.wav')} volume={(i) => interpolate(i, [T.coups[0] - 2, T.coups[0]], [0.42, 0], cl)} />
          <Sequence from={T.voix.fin + 5} layout="none">
            <Audio src={staticFile('son/musique-reprise.wav')} volume={0.75} />
          </Sequence>
        </>
      ) : (
        <Sequence from={T.technique + 4} layout="none">
          <Audio src={staticFile('son/scene-note.wav')} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
