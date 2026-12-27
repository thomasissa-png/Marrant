"""Prépare une prise entière, racontée d'un trait : traitement léger, sous-titres calés sur la voix, vrais rires.

Usage : preparer_prise.py <id> <prise.wav> <mots.json> "<texte dit>" [pause]
Dans le texte dit, « | » sépare les sous-titres ; le dernier bloc est la chute.
pause : silence voulu avant la chute, en secondes. Il doit dépasser les autres silences de la prise, sinon la chute
ne s'entend pas comme une chute (Thomas, 26/12). On n'ajoute que du silence dans le silence : la voix n'est pas touchée.
mots.json : [[mot, début, fin, ...], ...]. La prise peut (et devrait) être une voix humaine.
Écrit public/son/prise/<id>.wav et src/prise/<id>.json.
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

RACINE = Path(__file__).resolve().parent.parent
SR = 48000


def lire(p):
    with wave.open(str(p)) as w:
        x = np.frombuffer(w.readframes(-1), '<i2').astype(float) / 32768
        x = x.reshape(-1, w.getnchannels()).mean(1)
        n = int(len(x) * SR / w.getframerate())
        X, Y = np.fft.rfft(x), np.zeros(n // 2 + 1, complex)
        k = min(len(X), len(Y))
        Y[:k] = X[:k]
        return np.fft.irfft(Y, n) * n / len(x)


def sono(x, rng=np.random.default_rng(3)):
    """Micro de scène dans une petite salle : proximité, compression douce, salle courte."""
    f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9
    g = 1 / (1 + (80 / f) ** 4)
    g *= 1 + 0.25 * np.exp(-(np.log2(f / 160) / 0.7) ** 2) + 0.2 * np.exp(-(np.log2(f / 3000) / 0.9) ** 2)
    x = np.fft.irfft(np.fft.rfft(x) * g, len(x))
    env = np.sqrt(np.convolve(x ** 2, np.ones(1400) / 1400, 'same')) + 1e-6
    x = x * np.minimum(1, (0.4 * np.percentile(env, 95) / env) ** 0.3)
    n = int(0.6 * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 11)
    ir[: int(0.009 * SR)] = 0
    F = np.fft.rfftfreq(n, 1 / SR)
    ir = np.fft.irfft(np.fft.rfft(ir) / (1 + (F / 4200) ** 2), n)
    ir /= np.sqrt(np.sum(ir ** 2))
    L = len(x) + n
    return np.r_[x, np.zeros(n)] + 0.16 * np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L)


def regrouper(liste):
    r = []
    for m, a, b, *_ in liste:
        if r and (m.startswith(("'", '’', '-')) or r[-1][0].endswith(("'", '’'))):
            r[-1] = [r[-1][0] + m, r[-1][1], b]
        else:
            r.append([m, a, b])
    return r


if __name__ == '__main__':
    ident, prise, mots, texte = sys.argv[1:5]
    pause = float(sys.argv[5]) if len(sys.argv) > 5 else 0
    W = regrouper(json.load(open(mots)))
    groupes = [g.split() for g in texte.split('|')]
    # la ponctuation isolée (« ? ») se rattache au mot précédent
    compte = [sum(any(c.isalnum() for c in m) for m in g) for g in groupes]
    W = [w for w in W if any(c.isalnum() for c in w[0])]
    if len(W) != sum(compte):
        sys.exit(f'{len(W)} mots entendus pour {sum(compte)} attendus : ' + ' '.join(w[0] for w in W))
    x = lire(prise)
    pas = SR // 100
    e = np.array([np.sqrt(np.mean(x[i:i + pas] ** 2)) for i in range(0, len(x) - pas, pas)])
    vif = np.flatnonzero(e > 0.04 * e.max())
    deb, fin = max(0, vif[0] - 4) / 100, (vif[-1] + 1) / 100
    blocs, i = [], 0
    for g, n in zip(groupes, compte):
        # la transcription date souvent un mot dès le silence qui le précède : on attend que la voix reparte,
        # sinon le sous-titre dévoile la chute avant qu'elle soit dite
        k, muet = int(W[i][1] * 100), e < 0.03 * e.max()
        j = max(0, k - 5)
        while i and j <= int(W[i][2] * 100):
            f = j
            while f < len(e) and muet[f]:
                f += 1
            if f - j >= 8 and f > k:
                k = f
                break
            j = max(f, j + 1)
        blocs.append({'texte': ' '.join(g), 'debut': round(max(0, k / 100 - deb), 2)})
        i += n
    k = int(round((blocs[-1]['debut'] + deb) * 100))
    j = k - 3
    while e[j] < 0.03 * e.max():
        j -= 1
    naturelle, ajout = (k - j) / 100, 0.0
    if pause > naturelle:
        ajout = round(pause - naturelle, 2)
        milieu = (j + k) // 2 * pas
        x = np.r_[x[:milieu], np.zeros(int(ajout * SR)), x[milieu:]]
        blocs[-1]['debut'] = round(blocs[-1]['debut'] + ajout, 2)
        fin += ajout
    print(f'pause avant la chute : {naturelle:.2f} s dans la prise, {naturelle + ajout:.2f} s au final')
    y = sono(x[int(deb * SR): int((fin + 0.12) * SR)])
    y *= min(10 ** (-16 / 20) / np.sqrt(np.mean(y[np.abs(y) > 0.01] ** 2)), 0.8 / np.abs(y).max())
    y[:480] *= np.linspace(0, 1, 480)
    dossier = RACINE / 'public' / 'son' / 'prise'
    dossier.mkdir(parents=True, exist_ok=True)
    with wave.open(str(dossier / f'{ident}.wav'), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((y * 32767).astype('<i2').tobytes())
    s = {'id': ident, 'blocs': blocs, 'fin': round(fin - deb, 2)}
    (RACINE / 'src' / 'prise').mkdir(exist_ok=True)
    (RACINE / 'src' / 'prise' / f'{ident}.json').write_text(json.dumps(s, indent=1, ensure_ascii=False) + '\n')
    print(json.dumps(s, ensure_ascii=False))
