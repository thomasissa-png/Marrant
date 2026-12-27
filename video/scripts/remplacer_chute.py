"""Nouvelle chute et nouvelle explication sur un début de prise validé : tout ce qui précède la chute reste identique, mêmes silences.
Usage : remplacer_chute.py <id> <nouvel id> <chute.wav> "<texte>" <explication.wav> "<technique>" "<explication>"   (mots horodatés dans <wav>.json)
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

from preparer_prise import RACINE, SR, lire, parole, regrouper, sono

ident, neuf, cw, ct, ew, tt, et = sys.argv[1:8]
d = json.loads((RACINE / 'src/prise' / f'{ident}.json').read_text())
x = lire(RACINE / 'public/son/prise' / f'{ident}.wav')
fort = lambda y: np.sqrt(np.mean(y[np.abs(y) > 0.1 * np.abs(y).max()] ** 2))
t0, blanc1, blanc2 = d['phrases'][-3][0]['debut'], d['technique'] - d['finChute'], d['explication'] - d['phrases'][-2][-1]['fin']
niv_c, niv_e = fort(x[int(t0 * SR):int(d['finChute'] * SR)]), fort(x[int(d['technique'] * SR):])


def pose(wav, a, niveau, texte, coupe=None):
    """Son traité et mots calés sur l'instant a ; avec coupe, le blanc après ce mot est ramené à blanc2."""
    p, retrait = parole(wav)
    W = [[m, max(0, i - retrait), f - retrait] for m, i, f in regrouper(json.loads(Path(wav).with_suffix('.json').read_text()))]
    T = texte.split(' ')
    assert len(W) == len(T), (W, T)
    if coupe:
        fin, deb = W[coupe - 1][2], W[coupe][1]
        m, plus = int((fin + deb) / 2 * SR), blanc2 - (deb - fin)
        p = np.r_[p[:m], np.zeros(max(0, int(plus * SR))), p[m:]] if plus > 0 else np.r_[p[:m + int(plus / 2 * SR)], p[m - int(plus / 2 * SR):]]
        W = W[:coupe] + [[a_, i + plus, f + plus] for a_, i, f in W[coupe:]]
    y = sono(p)
    return y * niveau / fort(y), [{'mot': t, 'debut': round(a + i, 2), 'fin': round(a + f, 2)} for t, (_, i, f) in zip(T, W)], a + len(p) / SR


yc, mc, fin_c = pose(cw, t0, niv_c, ct)
tech = fin_c + blanc1
n = len(tt.split(' '))
ye, me, fin = pose(ew, tech, niv_e, tt + ' ' + et, n)
out = np.zeros(max(int(t0 * SR) + len(yc), int(tech * SR) + len(ye)) + 1)
i = int((t0 - 0.03) * SR)
out[:i] = x[:i]
out[i - 720:i] *= np.linspace(1, 0, 720)
for y, a in ((yc, t0), (ye, tech)):
    out[int(a * SR):int(a * SR) + len(y)] += y
out *= min(1, 0.8 / np.abs(out).max())
with wave.open(str(RACINE / 'public/son/prise' / f'{neuf}.wav'), 'wb') as w:
    w.setnchannels(1), w.setsampwidth(2), w.setframerate(SR)
    w.writeframes((out * 32767).astype('<i2').tobytes())
d.update(id=neuf, phrases=d['phrases'][:-3] + [mc, me[:n], me[n:]], finChute=round(fin_c, 2), technique=round(tech, 2), explication=me[n]['debut'], fin=round(fin, 2))
d['blocs'][-1] = {'texte': ct, 'debut': t0}
(RACINE / 'src/prise' / f'{neuf}.json').write_text(json.dumps(d, indent=1, ensure_ascii=False) + '\n')
print({k: v for k, v in d.items() if k not in ('phrases', 'blocs')}, mc, me)
