"""Le ton de la chute : mesurer si la voix descend et se pose, et la redresser si elle remonte.

Une phrase finie descend de 4 demi-tons ou plus entre son sommet et sa fin. Si elle remonte, on attend une suite.
Usage : ton.py <prise.wav>                              (mesure)
        ton.py <prise.wav> <sortie.wav> <Hz départ> <Hz arrivée> <ralenti>
        (redessine la mélodie d'un ou deux mots qui montent à tort, ex. « Puis rien. » : 122 86 1.3 ; jamais une phrase)
Demande numpy, soundfile et pyworld.
"""
import sys

import numpy as np
import pyworld as pw
import soundfile as sf


def analyse(x, sr):
    f0, t = pw.harvest(x, sr, f0_floor=60, f0_ceil=330)
    return pw.stonemask(x, f0, t, sr), t


def mesure(x, sr):
    f0, t = analyse(x, sr)
    n = int(0.01 * sr)
    r = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x) - n, n)])
    vif = np.flatnonzero(r > 0.05 * r.max())
    a, b = vif[0] * 0.01, vif[-1] * 0.01
    ok = (f0 > 0) & (t >= a) & (t <= b)
    st = 12 * np.log2(f0[ok] / np.median(f0[ok]))
    u = (t[ok] - a) / (b - a)
    courbe = [round(float(np.median(st[(u >= k / 8) & (u < (k + 1) / 8)])), 1) if ((u >= k / 8) & (u < (k + 1) / 8)).sum() > 2 else None for k in range(8)]
    fin = float(np.median(st[-10:]))
    sommet = float(np.percentile(st, 92))
    return f'durée {b - a:.2f} s, médiane {np.median(f0[ok]):.0f} Hz, courbe {courbe}, descente finale {sommet - fin:.1f} demi-tons'


if __name__ == '__main__':
    x, sr = sf.read(sys.argv[1])
    x = np.ascontiguousarray(x.mean(1) if x.ndim > 1 else x, dtype=float)
    print(sys.argv[1], mesure(x, sr))
    if len(sys.argv) > 2:
        depart, arrivee, ralenti = map(float, sys.argv[3:6])
        f0, t = analyse(x, sr)
        sp, ap = pw.cheaptrick(x, f0, t, sr), pw.d4c(x, f0, t, sr)
        voise = np.flatnonzero(f0 > 0)
        u = np.clip((np.arange(len(t)) - voise[0]) / (voise[-1] - voise[0]), 0, 1)
        f0 = np.where(f0 > 0, depart * (arrivee / depart) ** (u ** 1.2), 0)
        k = np.clip(np.round(np.arange(0, len(t), 1 / ralenti)).astype(int), 0, len(t) - 1)
        y = pw.synthesize(f0[k].copy(), sp[k].copy(order='C'), ap[k].copy(order='C'), sr)
        sf.write(sys.argv[2], y * np.abs(x).max() / np.abs(y).max(), sr, subtype='PCM_16')
        print(sys.argv[2], mesure(y, sr))
