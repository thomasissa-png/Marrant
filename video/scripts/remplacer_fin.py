"""Remplace seulement la dernière phrase d'une prise validée ; tout ce qui précède reste identique.
Usage : remplacer_fin.py <id> <nouvelle fin.wav> <mots.json> "<texte>"
"""
import json
import sys
import wave

import numpy as np

from preparer_prise import RACINE, SR, lire, parole, regrouper, sono

ident, wav, mots, texte = sys.argv[1:5]
pj, pw = RACINE / 'src/prise' / f'{ident}.json', RACINE / 'public/son/prise' / f'{ident}.wav'
d, x = json.loads(pj.read_text()), lire(pw)
i = int((d['explication'] - 0.08) * SR)
fond = x[:i].copy()
fond[-960:] *= np.linspace(1, 0, 960)
ancienne = x[i:]
p, retrait = parole(wav)
n = sono(np.r_[np.zeros(int(0.08 * SR)), p])
fort = lambda y: np.sqrt(np.mean(y[np.abs(y) > 0.1 * np.abs(y).max()] ** 2))
n *= fort(ancienne) / fort(n)
y = np.r_[fond, n]
y *= min(1, 0.8 / np.abs(y).max())
with wave.open(str(pw), 'wb') as w:
    w.setnchannels(1), w.setsampwidth(2), w.setframerate(SR)
    w.writeframes((y * 32767).astype('<i2').tobytes())
W = regrouper(json.load(open(mots)))
T = texte.split()
assert len(W) == len(T), (W, T)
t0 = d['explication']
d['phrases'][-1] = [{'mot': m, 'debut': round(max(t0, t0 + a - retrait), 2), 'fin': round(t0 + b - retrait, 2)} for m, (_, a, b) in zip(T, W)]
d['phrases'][-1][0]['debut'] = t0
d['fin'] = round(t0 + len(p) / SR, 2)
pj.write_text(json.dumps(d, indent=1, ensure_ascii=False) + '\n')
print(d['phrases'][-1], d['fin'])
