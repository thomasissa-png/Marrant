"""Bruitages d'après la chute : un seul bruit, tiré de la situation. Jamais de rires.

- horloge.wav  : trois battements d'horloge murale (« Wall clock [loop] », freesound 339069, CC0, via FSD50K) ;
- enceinte.wav : le signal d'une enceinte qui a fini de lire, deux notes à nous (aucun son de marque).
Usage : bruitages.py <horloge.wav mono 16 bits>
"""
import sys

import numpy as np
from preparer_prise import lire
from son_scene import DOSSIER, SR, ecrire, filtre, reverb

(DOSSIER / 'bruitages').mkdir(exist_ok=True)
x = lire(sys.argv[1])
x = x[int(0.04 * SR): int(3.0 * SR)]
ecrire('bruitages/horloge.wav', reverb(filtre(x, bas=120), 0.8, 0.45), -9)

t = np.arange(int(0.9 * SR)) / SR
note = lambda f, d: (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t) * np.exp(-t * 12)) * (1 - np.exp(-t * 250)) * np.exp(-t * d)
y = np.zeros(int(1.4 * SR))
for debut, f in ((0, 698.5), (0.17, 523.3)):
    i = int(debut * SR)
    y[i:i + len(t)] += note(f, 7)[: len(y) - i]
ecrire('bruitages/enceinte.wav', reverb(y, 0.7, 0.25), -13)
