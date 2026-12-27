"""Bruitages du lot S02, tous fabriqués par nous (aucun son de marque, aucun droit) : un seul bruit par vanne, tiré de la situation.

- micro.wav    : discours, deux tapes sur un micro et un léger sifflement ;
- cloison.wav  : visio, deux coups contre un mur ;
- stylo.wav    : appart, un stylo qu'on clique et qu'on déclique ;
- fontaine.wav : discrétion, la fontaine à eau qui fait une bulle ;
- tampon.wav   : robert, un coup de tampon sur un dossier.
Usage : bruitages_s02.py
"""
import numpy as np
from son_scene import DOSSIER, SR, ecrire, filtre, reverb

rng = np.random.default_rng(7)
(DOSSIER / 'bruitages').mkdir(exist_ok=True)


def vide(d):
    return np.zeros(int(d * SR))


def poser(y, x, a):
    i = int(a * SR)
    n = min(len(x), len(y) - i)
    y[i:i + n] += x[:n]


def coup(freqs, declin, d=0.35, bruit=0.3):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * t * (1 - 0.12 * t)) / (k + 1) for k, f in enumerate(freqs)) * np.exp(-t * declin)
    return (x + bruit * rng.standard_normal(len(t)) * np.exp(-t * declin * 5)) * (1 - np.exp(-t * 2500))


y = vide(1.5)
for a in (0.05, 0.27):
    poser(y, coup((95, 180, 410), 32), a)
t = np.arange(int(0.75 * SR)) / SR
poser(y, 0.16 * np.sin(2 * np.pi * (1480 * t + 25 * t ** 2)) * np.sin(np.pi * t / 0.75) ** 2, 0.42)
ecrire('bruitages/micro.wav', reverb(y, 1.0, 0.45), -12)

y = vide(1.4)
for a, v in ((0.05, 1), (0.31, 0.85)):
    poser(y, v * coup((140, 225, 330), 26, bruit=0.2), a)
ecrire('bruitages/cloison.wav', filtre(reverb(y, 0.5, 0.35), haut=1800), -10)

y = vide(1.2)
for a, f, v in ((0.05, 2600, 1), (0.085, 3400, 0.6), (0.48, 2300, 0.9), (0.51, 3100, 0.5)):
    poser(y, v * coup((f, f * 1.7), 170, d=0.08, bruit=0.8), a)
ecrire('bruitages/stylo.wav', reverb(y, 0.35, 0.2), -12)

y = vide(1.5)
for a, f0, v in ((0.05, 190, 1), (0.2, 260, 0.8), (0.31, 330, 0.55), (0.62, 230, 0.6)):
    t = np.arange(int(0.13 * SR)) / SR
    poser(y, v * np.sin(2 * np.pi * (f0 * t + f0 * 3.2 * t ** 2)) * np.sin(np.pi * t / 0.13) ** 0.7 * np.exp(-t * 6), a)
ecrire('bruitages/fontaine.wav', reverb(y, 0.6, 0.35), -11)

y = vide(1.2)
poser(y, 0.35 * coup((900, 1500), 90, d=0.1, bruit=0.9), 0.05)
poser(y, coup((82, 150, 260), 24, bruit=0.5), 0.12)
ecrire('bruitages/tampon.wav', reverb(y, 0.5, 0.3), -9)
