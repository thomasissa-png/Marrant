"""Vrais rires de petite salle (USC / Sunset Editorial, CC0, archive.org/details/SSE_Library_CROWDS).
Usage : rires.py <Polite crowd laughter.wav>. Écrit public/son/rires.wav : 5 s, le rire part vite et retombe."""
import sys

import numpy as np
from preparer_prise import lire
from son_scene import SR, ecrire, filtre, reverb

x = lire(sys.argv[1])[int(0.55 * SR): int(5.55 * SR)]
t = np.arange(len(x)) / SR
x = filtre(x, bas=130, haut=7500) * np.minimum(1, (t + 0.02) / 0.12) * np.interp(t, [0, 2.2, 5], [1, 0.8, 0])
ecrire('rires.wav', reverb(x, 0.6, 0.2)[: len(x)], -7)
