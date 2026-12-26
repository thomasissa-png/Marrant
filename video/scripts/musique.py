"""Musique « petit club » : contrebasse, balais, claquements de doigts, piano électrique. Fabriquée de zéro (numpy), libre de droits.

- musique-boucle.wav  : 14 s, joue sous l'installation, coupée net au premier coup ;
- musique-reprise.wav : 5 s, la phrase de contrebasse qui répond à la chute, sous la technique.
Usage : python3 scripts/musique.py
"""
import numpy as np
from son_scene import SR, ecrire, filtre, reverb

rng = np.random.default_rng(712)
BPM = 112
T = 60 / BPM
f0 = lambda m: 440 * 2 ** ((m - 69) / 12)


def poser(piste, son, t, g=1.0):
    i = int(t * SR)
    n = min(len(son), len(piste) - i)
    if n > 0:
        piste[i:i + n] += g * son[:n]


def contrebasse(midi, duree, force=1.0):
    """Corde pincée (Karplus-Strong), attaque de doigt, caisse en bois."""
    n = int(duree * SR)
    p = SR / f0(midi)
    N = int(p)
    exc = filtre(rng.standard_normal(N), haut=900 + 500 * force)
    y = np.zeros(n + N)
    y[:N] = exc / np.max(np.abs(exc))
    a = 0.5
    perte = 0.9965
    for i in range(N, n + N, N - 1):
        j = min(i + N - 1, n + N)
        k = np.arange(i, j)
        y[k] = perte * (a * y[k - N] + (1 - a) * y[k - N + 1])
    y = y[:n]
    t = np.arange(n) / SR
    corps = np.sin(2 * np.pi * f0(midi) * t) * np.exp(-t * 3.2) * 0.55
    doigt = filtre(rng.standard_normal(n), bas=300, haut=1800) * np.exp(-t * 90) * 0.10
    env = np.minimum(1, t / 0.004) * np.minimum(1, (duree - t) / 0.05)
    return filtre((0.8 * y + corps + doigt) * env, bas=38, haut=1700) * force


def claquement():
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    x = filtre(rng.standard_normal(n), bas=1300, haut=3800) * (np.exp(-t * 70) + 0.5 * np.exp(-((t - 0.011) / 0.003) ** 2))
    return x / np.max(np.abs(x))


def balai(duree=0.22, accent=1.0):
    n = int(duree * SR)
    t = np.arange(n) / SR
    x = filtre(rng.standard_normal(n), bas=3200, haut=9500) * np.minimum(1, t / 0.02) * np.exp(-t * 14)
    return accent * x / np.max(np.abs(x))


def piano(notes, duree, g=1.0):
    n = int(duree * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for m in notes:
        f = f0(m)
        mod = np.sin(2 * np.pi * f * t) * 1.1 * np.exp(-t * 5)
        s += np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 2.4)
        s += 0.12 * np.sin(2 * np.pi * f * 4.01 * t) * np.exp(-t * 9)
    trem = 1 + 0.12 * np.sin(2 * np.pi * 5.1 * t)
    return g * s * trem * np.minimum(1, t / 0.004) * np.minimum(1, (duree - t) / 0.08) / len(notes)


# ré mineur, marche de basse sur deux mesures ; swing ternaire
LIGNE = [38, 41, 43, 44, 45, 43, 41, 40]
ACCORDS = {1.66: [60, 65, 69], 5.66: [59, 64, 67]}


def orchestre(duree):
    basse, doux, sec = (np.zeros(int(duree * SR)) for _ in range(3))
    temps = int(duree / T) + 1
    for b in range(temps):
        poser(basse, contrebasse(LIGNE[b % 8], T * 1.02, 1.0 if b % 2 == 0 else 0.88), b * T)
        if b % 8 == 7:
            poser(basse, contrebasse(37, T * 0.36, 0.6), (b + 2 / 3) * T)
        if b % 2 == 1:
            poser(sec, claquement(), b * T, 0.50)
        poser(doux, balai(), b * T, 0.13 if b % 2 == 0 else 0.20)
        poser(doux, balai(0.12), (b + 2 / 3) * T, 0.11)
        for d, notes in ACCORDS.items():
            if b % 8 == int(d):
                poser(doux, piano(notes, 0.9 * T if d < 2 else 1.3 * T), (b + 2 / 3) * T, 0.30)
    n = len(basse)
    return basse + reverb(sec, 0.7, 0.35)[:n] + reverb(doux, 0.9, 0.25)[:n]


def reprise(duree=5.0):
    x = np.zeros(int(duree * SR))
    for t, m, g in [(0, 45, 0.9), (2 / 3, 44, 0.75), (1, 43, 0.9), (5 / 3, 41, 0.8), (2, 38, 1.15)]:
        poser(x, contrebasse(m, T * (3.5 if m == 38 else 0.95), g), t * T)
    for b in (1, 3, 5):
        poser(x, claquement(), b * T, 0.35)
    poser(x, piano([57, 60, 64, 65], 4.5 * T), 2 * T, 0.34)
    return reverb(x, 1.0, 0.18)[: len(x)] * np.minimum(1, (duree - np.arange(len(x)) / SR) / 1.2)


if __name__ == '__main__':
    ecrire('musique-boucle.wav', orchestre(14.0), -8.0)
    ecrire('musique-reprise.wav', reprise(), -8.0)
