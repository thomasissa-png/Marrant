"""Prépare une prise de voix pour la scène : coupe à la chute, traite le son, relève l'instant de chaque mot.

Usage : preparer_voix.py <id> <prise.wav> <mots.json> "<installation>" "<chute>"
mots.json : [[mot, début, fin, confiance], ...] (transcription horodatée). La prise peut être une voix humaine.
Écrit public/son/voix/<id>-installation.wav, <id>-chute.wav et src/voix/<id>.json.
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

RACINE = Path(__file__).resolve().parent.parent
ident, prise, mots, installation, chute = sys.argv[1:6]
SR = 48000


def lire(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(-1), '<i2').astype(float) / 32768
        x = x.reshape(-1, w.getnchannels()).mean(1)
        n = int(len(x) * SR / w.getframerate())
        X = np.fft.rfft(x)
        Y = np.zeros(n // 2 + 1, complex)
        k = min(len(X), len(Y))
        Y[:k] = X[:k]
        return np.fft.irfft(Y, n) * n / len(x)


def traiter(x, rng=np.random.default_rng(3)):
    f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9
    g = 1 / (1 + (75 / f) ** 4)
    g *= 1 + 0.35 * np.exp(-(np.log2(f / 3200) / 0.9) ** 2) + 0.15 * np.exp(-(np.log2(f / 140) / 0.6) ** 2)
    x = np.fft.irfft(np.fft.rfft(x) * g, len(x))
    env = np.sqrt(np.convolve(x ** 2, np.ones(1200) / 1200, 'same')) + 1e-6
    seuil = 0.35 * np.percentile(env, 95)
    x = x * np.minimum(1, (seuil / env) ** 0.35)
    # une petite salle : premières réflexions et queue courte
    n = int(0.45 * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 13)
    ir[: int(0.012 * SR)] = 0
    ir /= np.sqrt(np.sum(ir ** 2))
    L = len(x) + n
    return np.r_[x, np.zeros(n)] + 0.10 * np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L)


def regrouper(liste):
    r = []
    for m, a, b, *_ in liste:
        if r and (m.startswith(("'", '’', '-')) or r[-1][0].endswith(("'", '’'))):
            r[-1] = [r[-1][0] + m, r[-1][1], b]
        else:
            r.append([m, a, b])
    return r


W = regrouper(json.load(open(mots)))
ni, nc = len(installation.split()), len(chute.split())
if len(W) != ni + nc:
    sys.exit(f'{len(W)} mots entendus pour {ni + nc} attendus : ' + ' '.join(w[0] for w in W))
x = lire(prise)
pas = int(0.01 * SR)
e = np.array([np.sqrt(np.mean(x[i:i + pas] ** 2)) for i in range(0, len(x) - pas, pas)])
bruit = 0.03 * e.max()
trou = int((W[ni - 1][2] + W[ni][1]) / 2 / 0.01)
# bornes réelles de la parole, sur l'énergie et non sur la transcription
while e[trou] > bruit:
    trou += 1
fin1 = trou
while e[fin1] <= bruit:
    fin1 -= 1
deb2 = trou
while e[deb2] <= bruit:
    deb2 += 1
deb1 = int(np.argmax(e > bruit))
fin2 = len(e) - int(np.argmax(e[::-1] > bruit))
coupe = lambda a, b: x[max(0, a - 3) * pas:(b + 8) * pas].copy()
A, B = traiter(coupe(deb1, fin1)), traiter(coupe(deb2, fin2))
ref = np.sqrt(np.mean(np.r_[A, B][np.abs(np.r_[A, B]) > 0.01] ** 2))
dossier = RACINE / 'public' / 'son' / 'voix'
dossier.mkdir(parents=True, exist_ok=True)
gain = min(10 ** (-15.5 / 20) / ref, 0.79 / max(np.abs(A).max(), np.abs(B).max()))
for nom, s in (('installation', A), ('chute', B)):
    s = s * gain
    s[:240] *= np.linspace(0, 1, 240)
    with wave.open(str(dossier / f'{ident}-{nom}.wav'), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((s * 32767).astype('<i2').tobytes())
o1, o2 = max(0, deb1 - 3) * 0.01, max(0, deb2 - 3) * 0.01
sortie = {
    'id': ident,
    'installation': [round(max(0, w[1] - o1), 2) for w in W[:ni]],
    'finInstallation': round(fin1 * 0.01 - o1, 2),
    'chute': [round(max(0, w[1] - o2), 2) for w in W[ni:]],
    'finChute': round(fin2 * 0.01 - o2, 2),
}
(RACINE / 'src' / 'voix').mkdir(exist_ok=True)
(RACINE / 'src' / 'voix' / f'{ident}.json').write_text(json.dumps(sortie, indent=1) + '\n')
print(json.dumps(sortie), 'gain dB', round(20 * np.log10(gain), 1))
