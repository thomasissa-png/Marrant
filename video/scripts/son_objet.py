"""Son de la piste B (« L'objet joue la vanne ») : fabriqué ici, numpy seul, libre de droits.

Usage : python3 scripts/son_objet.py '<json du minutage>' public/son/objet.wav
Le JSON vient de src/objet/minutage.ts (ecoute, coups, chute, technique, fin, en images à 30 i/s),
pour que le son ne dérive jamais de l'image.
"""
import json
import sys
import wave

import numpy as np

SR = 48000
FPS = 30
rng = np.random.default_rng(7)  # hasard fixé : même fichier à chaque exécution


def t_(frame):
    return frame / FPS


def env(n, attaque, chute):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(attaque, 1e-4)) * np.exp(-t / chute)


def passe_bas(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def ajoute(piste, debut_s, son, gain=1.0, pan=0.0):
    i = int(debut_s * SR)
    n = min(len(son), piste.shape[0] - i)
    if n <= 0:
        return
    g = np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * np.sqrt(2)
    piste[i:i + n] += son[:n, None] * g[None, :] * gain


def tonalite(freqs, duree, attaque, chute):
    n = int(duree * SR)
    t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t) / (k + 1) for k, f in enumerate(freqs))
    return s * env(n, attaque, chute)


def coup_sourd(lourd):
    """Coup sourd (bois feutré) : sinus qui plonge + claquement étouffé."""
    n = int(0.6 * SR)
    t = np.arange(n) / SR
    f = 52 + 70 * np.exp(-t / 0.035)
    corps = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (0.16 + 0.06 * lourd))
    bois = passe_bas(rng.standard_normal(n), 900) * np.exp(-t / 0.018) * 2.2
    return corps + bois


def tic(clair):
    n = int(0.02 * SR)
    t = np.arange(n) / SR
    b = rng.standard_normal(n)
    b = b - passe_bas(b, 2500)  # garde l'aigu
    return b * np.exp(-t / (0.003 + 0.002 * clair))


def main():
    j = json.loads(sys.argv[1])
    sortie = sys.argv[2]
    duree = t_(j["fin"])
    n = int(duree * SR)
    piste = np.zeros((n, 2))

    # Fond de pièce, la nuit : souffle grave, très bas, jamais coupé (le silence reste habité).
    fond = passe_bas(rng.standard_normal(n), 260)
    fond = fond / np.abs(fond).max()
    piste += fond[:, None] * 0.05

    # Réveil de l'enceinte (image 0) et accusé de réception à la fin de l'installation.
    ajoute(piste, 0.0, tonalite([660, 990], 0.7, 0.01, 0.18), 0.12, -0.2)
    ajoute(piste, 0.09, tonalite([880, 1320], 0.7, 0.01, 0.2), 0.11, 0.2)
    ajoute(piste, t_(j["ecoute"][1]), tonalite([740, 555], 0.5, 0.01, 0.12), 0.08)

    # Les trois coups.
    for i, c in enumerate(j["coups"]):
        ajoute(piste, t_(c), coup_sourd(i / 2), 0.62 + 0.08 * i, [-0.25, 0, 0.25][i])

    # La chute : impact grave + accord clair, puis la liste qui défile (tics qui accélèrent).
    c = t_(j["chute"])
    ajoute(piste, c, coup_sourd(1.0), 0.55)
    ajoute(piste, c, tonalite([440, 554.4, 659.3, 880, 1318.5], 1.6, 0.004, 0.45), 0.22)
    tf = t_(j["technique"])
    t = c + 0.25
    k = 0
    while t < tf + 0.7:
        vitesse = min(28, 6 + 40 * (t - c)) if t < tf else max(3, 28 * np.exp(-(t - tf) * 4))
        ajoute(piste, t, tic(k % 3 == 0), 0.13, float(np.sin(k * 1.7)) * 0.6)
        t += 1 / vitesse
        k += 1

    # Technique : nappe chaude et calme.
    nn = int((duree - tf) * SR)
    tt = np.arange(nn) / SR
    nappe = sum(np.sin(2 * np.pi * f * tt) for f in (110, 164.8, 220, 277.2)) / 4
    nappe *= np.minimum(1, tt / 0.4) * np.minimum(1, (tt[-1] - tt) / 0.5)
    ajoute(piste, tf, nappe, 0.2)

    # Saturation douce (resserre les coups sans les écraser), puis crête à -4 dB (marge pour l'AAC).
    piste = np.tanh(piste * 1.6) / 1.6
    piste *= 10 ** (-4 / 20) / np.abs(piste).max()
    data = (piste * 32767).astype(np.int16)
    with wave.open(sortie, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())


if __name__ == "__main__":
    main()
