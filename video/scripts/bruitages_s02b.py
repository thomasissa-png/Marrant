"""Bruitages du lot S02, seconde série (27/12), fabriqués par nous : un seul bruit par vanne, tiré de la chute.

- assiette.wav : vaisselle, une assiette posée sur la pile et un frottement de torchon ;
- plots.wav    : course, trois plots en plastique qu'on empile ;
- couvert.wav  : wifi, une cuillère posée sur une soucoupe ;
- rature.wav   : note, deux traits de stylo sur une feuille.
Usage : bruitages_s02b.py
"""
import numpy as np
from son_scene import DOSSIER, SR, ecrire, filtre, reverb

rng = np.random.default_rng(11)
(DOSSIER / 'bruitages').mkdir(exist_ok=True)
vide = lambda d: np.zeros(int(d * SR))


def poser(y, x, a):
    i = int(a * SR)
    n = min(len(x), len(y) - i)
    y[i:i + n] += x[:n]


def tinte(freqs, declin, d=0.9):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * declin * (1 + 0.5 * k)) / (k + 1) for k, f in enumerate(freqs))
    return (x + 0.25 * rng.standard_normal(len(t)) * np.exp(-t * 260)) * (1 - np.exp(-t * 4000))


def frottement(d, bas, haut):
    n = int(d * SR)
    return filtre(rng.standard_normal(n), bas=bas, haut=haut) * np.sin(np.pi * np.arange(n) / n) ** 1.3


y = vide(1.4)
poser(y, tinte((1320, 2890, 4470), 9), 0.05)
poser(y, 0.5 * tinte((1290, 2830, 4390), 12), 0.13)
for a, v in ((0.5, 1), (0.74, 0.8)):
    poser(y, 0.45 * v * frottement(0.2, 900, 5200), a)
ecrire('bruitages/assiette.wav', reverb(y, 0.4, 0.25), -11)

y = vide(1.4)
for a, f, v in ((0.05, 205, 1), (0.36, 235, 0.9), (0.67, 270, 0.85)):
    t = np.arange(int(0.22 * SR)) / SR
    x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t * 34) + 0.35 * rng.standard_normal(len(t)) * np.exp(-t * 150)
    poser(y, v * x, a)
    poser(y, 0.12 * v * frottement(0.1, 500, 3000), a - 0.04 if a > 0.05 else 0)
ecrire('bruitages/plots.wav', filtre(reverb(y, 0.35, 0.2), haut=4200), -10)

y = vide(1.4)
poser(y, tinte((2150, 4680, 7020), 7), 0.05)
poser(y, 0.4 * tinte((2150, 4680, 7020), 14), 0.16)
ecrire('bruitages/couvert.wav', reverb(y, 0.5, 0.3), -13)

y = vide(1.3)
for a, d in ((0.05, 0.26), (0.45, 0.36)):
    n = int(d * SR)
    grain = 1 + 0.6 * np.sin(2 * np.pi * 42 * np.arange(n) / SR)
    poser(y, frottement(d, 1400, 6500) * grain, a)
    poser(y, 0.5 * tinte((380, 700), 70, 0.1), a + d)
ecrire('bruitages/rature.wav', reverb(y, 0.3, 0.2), -12)
