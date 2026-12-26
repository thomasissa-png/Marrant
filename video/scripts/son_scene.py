"""Sons de la piste A « La scène », fabriqués de zéro (numpy seul, libre de droits).

Quatre éléments, placés image par image dans Remotion (src/scene/Scene.tsx) d'après les textes :
- scene-salle.wav : la salle qui respire (souffle grave + rumeur lointaine), 11 s ;
- scene-coup.wav  : un des trois coups (bâton sur le plancher + claquement de la lampe) ;
- scene-chute.wav : coup sourd du projecteur, claquement, bouffée chaude ;
- scene-note.wav  : note douce de la carte technique.
Usage : python3 scripts/son_scene.py
"""
import wave
from pathlib import Path

import numpy as np

SR = 48000
rng = np.random.default_rng(2612)
DOSSIER = Path(__file__).resolve().parent.parent / 'public' / 'son'


def filtre(x, bas=None, haut=None, pente=2.0):
    """Filtrage doux dans le domaine fréquentiel (passe-haut `bas`, passe-bas `haut`)."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9
    g = np.ones_like(f)
    if bas:
        g *= 1 / (1 + (bas / f) ** (2 * pente))
    if haut:
        g *= 1 / (1 + (f / haut) ** (2 * pente))
    return np.fft.irfft(X * g, len(x))


def db(x):
    return 10 ** (x / 20)


def reverb(x, duree=1.2, humide=0.3):
    n = int(duree * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.5 / duree)
    ir = filtre(ir, bas=180, haut=4500)
    ir /= np.sqrt(np.sum(ir ** 2))
    L = len(x) + n
    w = np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L)
    sec = np.zeros(L)
    sec[: len(x)] = x
    return sec + humide * w


def ecrire(nom, x, crete_db):
    x = filtre(x, bas=25)
    x = x * db(crete_db) / np.max(np.abs(x))
    fondu = int(0.01 * SR)
    x[-fondu:] *= np.linspace(1, 0, fondu)
    st = np.stack([x, x], axis=1)
    with wave.open(str(DOSSIER / nom), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((st * 32767).astype('<i2').tobytes())
    rms = 20 * np.log10(np.sqrt(np.mean(x ** 2)))
    print(f'{nom} : {len(x) / SR:.2f} s, crête {crete_db} dBFS, moyenne {rms:.1f} dBFS')


def temps(d):
    return np.arange(int(d * SR)) / SR


# Salle : souffle grave + rumeur lointaine modulée lentement, entrée en fondu
N = int(11 * SR)
souffle = filtre(rng.standard_normal(N), bas=40, haut=380)
rumeur = filtre(rng.standard_normal(N), bas=250, haut=1300, pente=3)
mod = filtre(rng.standard_normal(N), haut=1.2)
mod = 0.6 + 0.4 * mod / np.max(np.abs(mod))
salle = souffle / np.std(souffle) + 0.5 * mod * rumeur / np.std(rumeur)
salle *= np.minimum(1, np.arange(N) / (0.3 * SR))
ecrire('scene-salle.wav', salle, -13)

# Un coup : bâton de bois sur le plancher (grave qui chute, « toc » boisé) + claquement de lampe
k = temps(0.35)
grave = np.sin(2 * np.pi * (70 + 70 * np.exp(-k * 40)) * k) * np.exp(-k * 18)
toc = filtre(rng.standard_normal(len(k)), bas=300, haut=1100, pente=3) * np.exp(-k * 70)
lampe = filtre(rng.standard_normal(len(k)), bas=2500, haut=8000) * np.exp(-k * 160)
coup = grave + 0.5 * toc / np.max(np.abs(toc)) + 0.12 * lampe / np.max(np.abs(lampe))
ecrire('scene-coup.wav', reverb(coup, 0.9, 0.35), -4.5)

# Chute : coup sourd du projecteur + claquement + bouffée chaude (accord grave qui s'ouvre)
k = temps(2.2)
sourd = np.sin(2 * np.pi * (48 + 40 * np.exp(-k * 18)) * k) * np.exp(-k * 5.5)
clic = filtre(rng.standard_normal(len(k)), bas=900, haut=9000) * np.exp(-k * 60)
accord = sum(a * np.sin(2 * np.pi * fr * k + p) for fr, a, p in
             [(110, 1.0, 0), (164.8, 0.7, 1), (220, 0.55, 2), (277.2, 0.35, 0.5), (329.6, 0.3, 1.7)])
accord *= (1 - np.exp(-k * 25)) * np.exp(-k * 1.4)
chute = sourd + 0.3 * clic / np.max(np.abs(clic)) + 0.3 * accord / np.max(np.abs(accord))
ecrire('scene-chute.wav', reverb(chute, 1.8, 0.35), -5)

# Technique : note douce, deux partiels, attaque feutrée
k = temps(1.6)
note = (np.sin(2 * np.pi * 659.3 * k) + 0.3 * np.sin(2 * np.pi * 1318.5 * k)) * (1 - np.exp(-k * 60)) * np.exp(-k * 2.8)
ecrire('scene-note.wav', reverb(note, 1.2, 0.4), -14)
